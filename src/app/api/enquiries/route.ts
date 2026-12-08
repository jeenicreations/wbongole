import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { SERVICE_DROPDOWN_OPTIONS } from "@/lib/constants";

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .refine((val) => {
      const cleaned = val.replace(/[\s\-().]/g, "");
      return /^\+?[0-9]{10,15}$/.test(cleaned);
    }, "Please enter a valid mobile or phone number (10 to 15 digits)."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  service: z.enum(SERVICE_DROPDOWN_OPTIONS, {
    errorMap: () => ({ message: "Please select a valid service." }),
  }),
  description: z
    .string()
    .trim()
    .min(10, "Please describe your project requirements (at least 10 characters).")
    .max(2500, "Project description must be 2500 characters or fewer."),
  // Spam protection fields
  companyWebsite: z.string().max(0).optional().default(""),
  formOpenedAt: z.number().optional(),
});

// Simple sliding-window rate limiter per IP
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

interface StoredEnquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  service: string;
  description: string;
  sourceIp: string;
  userAgent: string;
  createdAt: string;
}

async function persistToFile(record: StoredEnquiry): Promise<"project-file" | "tmp-file"> {
  const projectDataDir = path.join(process.cwd(), "data");
  const projectFile = path.join(projectDataDir, "enquiries.json");

  try {
    await fs.mkdir(projectDataDir, { recursive: true });
    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(projectFile, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await fs.writeFile(projectFile, JSON.stringify(existing, null, 2), "utf8");
    return "project-file";
  } catch {
    const tmpFile = path.join(os.tmpdir(), "worldbuilding-enquiries.json");
    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(tmpFile, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), "utf8");
    return "tmp-file";
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries sent recently. Please wait a few minutes or contact us directly via WhatsApp at +91 7901394765.",
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Check honeypot before full validation
    if (
      typeof body === "object" &&
      body !== null &&
      "companyWebsite" in body &&
      typeof (body as { companyWebsite?: unknown }).companyWebsite === "string" &&
      (body as { companyWebsite: string }).companyWebsite.trim().length > 0
    ) {
      return NextResponse.json(
        { ok: false, error: "Spam check triggered." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Please check your form entries.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, phone, email, service, description, formOpenedAt } = parsed.data;

    // Timing check to deter instant automated bots
    if (typeof formOpenedAt === "number" && Date.now() - formOpenedAt < 1200) {
      return NextResponse.json(
        {
          ok: false,
          error: "Submission rejected by anti-spam protection. Please try submitting again.",
        },
        { status: 400 }
      );
    }

    const record: StoredEnquiry = {
      id: randomUUID(),
      fullName,
      phone,
      email,
      service,
      description,
      sourceIp: ip,
      userAgent: req.headers.get("user-agent") || "unknown",
      createdAt: new Date().toISOString(),
    };

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { error } = await supabase.from("enquiries").insert({
        id: record.id,
        full_name: record.fullName,
        phone: record.phone,
        email: record.email,
        service: record.service,
        description: record.description,
        source_ip: record.sourceIp,
        user_agent: record.userAgent,
        created_at: record.createdAt,
      });

      if (error) {
        console.error("Supabase insert error:", error);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Unable to save your enquiry to the database right now. Please try again or reach us on WhatsApp (+91 7901394765).",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          id: record.id,
          createdAt: record.createdAt,
          storage: "supabase",
          message:
            "Thank you! Your enquiry has been received by WORLD BUILDING. Our team will respond shortly.",
        },
        { status: 201 }
      );
    }

    // Fallback persistent backend storage (local file / serverless tmp)
    const storageMode = await persistToFile(record);

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        createdAt: record.createdAt,
        storage: storageMode,
        message:
          "Thank you! Your enquiry has been recorded by WORLD BUILDING. Our team will connect with you soon.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry API unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "An unexpected server error occurred while submitting your enquiry. Please try again or contact +91 7901394765.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) {
    return NextResponse.json(
      { ok: false, error: "Admin enquiry feed is disabled (ADMIN_API_KEY not configured)." },
      { status: 403 }
    );
  }
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${adminKey}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseServiceKey) {
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, enquiries: data });
  }

  try {
    const raw = await fs.readFile(path.join(process.cwd(), "data", "enquiries.json"), "utf8");
    return NextResponse.json({ ok: true, enquiries: JSON.parse(raw) });
  } catch {
    return NextResponse.json({ ok: true, enquiries: [] });
  }
}
