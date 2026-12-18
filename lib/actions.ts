"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { limit } from "@/lib/rate-limit";

const clean = (s: string) => s.replace(/[<>]/g, "").trim();
const ip = async () => (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "0";

async function requireAdmin() {
  const s = await auth();
  if (s?.user?.role !== "ADMIN") throw new Error("Forbidden");
  return s;
}

const visitSchema = z.object({
  propertyId: z.string().min(1),
  visitorName: z.string().min(2).max(80).transform(clean),
  mobileNumber: z.string().regex(/^[+]?[0-9]{10,13}$/, "Enter a valid mobile number"),
  email: z.string().email(),
  visitDate: z.coerce.date().refine((d) => d > new Date(), "Pick a future date and time"),
  notes: z.string().max(500).transform(clean).optional(),
});

export async function createSiteVisit(input: unknown) {
  if (!limit("visit:" + (await ip()), 3, 10 * 60_000)) {
    return { ok: false as const, error: "Too many requests. Try again in a few minutes." };
  }
  const p = visitSchema.safeParse(input);
  if (!p.success) return { ok: false as const, error: p.error.issues[0].message };
  const s = await auth();
  const v = await prisma.siteVisit.create({ data: { ...p.data, userId: s?.user?.id } });
  return { ok: true as const, ref: v.id.slice(-8).toUpperCase() };
}

export async function signup(input: unknown) {
  if (!limit("signup:" + (await ip()), 3, 10 * 60_000)) {
    return { ok: false as const, error: "Too many attempts." };
  }
  const p = z
    .object({
      name: z.string().min(2).transform(clean),
      email: z.string().email(),
      phone: z.string().optional(),
      password: z.string().min(8),
    })
    .safeParse(input);
  if (!p.success) return { ok: false as const, error: p.error.issues[0].message };
  const email = p.data.email.toLowerCase();
  if (await prisma.user.findUnique({ where: { email } })) {
    return { ok: false as const, error: "Email already registered" };
  }
  await prisma.user.create({
    data: {
      name: p.data.name,
      email,
      phone: p.data.phone,
      passwordHash: await bcrypt.hash(p.data.password, 12),
    },
  });
  return { ok: true };
}

export async function createTicket(input: unknown) {
  if (!limit("ticket:" + (await ip()), 3, 10 * 60_000)) {
    return { ok: false as const, error: "Too many requests." };
  }
  const p = z
    .object({
      name: z.string().min(2).transform(clean),
      email: z.string().email(),
      subject: z.string().min(3).transform(clean),
      message: z.string().min(10).max(2000).transform(clean),
    })
    .safeParse(input);
  if (!p.success) return { ok: false as const, error: p.error.issues[0].message };
  const t = await prisma.supportTicket.create({ data: p.data });
  return { ok: true as const, ref: "RP-" + t.id.slice(-6).toUpperCase() };
}

const propertySchema = z.object({
  title: z.string().min(3).transform(clean),
  description: z.string().min(20).transform(clean),
  price: z.coerce.number().int().positive(),
  location: z.string().min(1).transform(clean),
  city: z.string().min(1).transform(clean),
  propertyType: z.string().min(1).transform(clean),
  areaSqFt: z.coerce.number().int().positive(),
  carpetAreaSqFt: z.coerce.number().int().positive(),
  propertyAge: z.coerce.number().int(),
  bedrooms: z.coerce.number().int().default(1),
  bathrooms: z.coerce.number().int().default(1),
  furnishing: z.enum(["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"]),
  facing: z.string().min(1).transform(clean),
  reraId: z.string().optional(),
  badge: z.string().optional(),
  floorPlan: z.string().url().optional(),
  status: z.enum(["AVAILABLE", "UNDER_OFFER", "SOLD"]),
  images: z.array(z.string().url()).min(1),
  features: z.array(z.string()),
});

function fail(e: z.ZodError) {
  return { ok: false as const, error: `${e.issues[0].path.join(".") || "form"}: ${e.issues[0].message}` };
}

export async function createProperty(input: unknown) {
  await requireAdmin();
  const p = propertySchema.safeParse(input);
  if (!p.success) return fail(p.error);
  const d = p.data;
  const slug =
    d.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") +
    "-" +
    Math.random().toString(36).slice(2, 6);
  await prisma.property.create({
    data: {
      ...d,
      slug,
      pricePerSqFt: Math.round(d.price / d.areaSqFt),
    },
  });
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
  return { ok: true as const };
}

export async function updateProperty(id: string, input: unknown) {
  await requireAdmin();
  const p = propertySchema.safeParse(input);
  if (!p.success) return fail(p.error);
  const d = p.data;
  await prisma.property.update({
    where: { id },
    data: {
      ...d,
      pricePerSqFt: Math.round(d.price / d.areaSqFt),
    },
  });
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
  return { ok: true as const };
}

export async function deleteProperty(id: string) {
  await requireAdmin();
  await prisma.property.delete({ where: { id } });
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}

export async function setVisitStatus(
  id: string,
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED"
) {
  await requireAdmin();
  await prisma.siteVisit.update({ where: { id }, data: { status } });
  revalidatePath("/admin/dashboard");
}

export async function cancelMyVisit(id: string) {
  const s = await auth();
  const userId = s?.user?.id;
  if (!userId) throw new Error("Unauthorized");
  await prisma.siteVisit.updateMany({
    where: { id, userId },
    data: { status: "CANCELLED" },
  });
  revalidatePath("/dashboard");
}

export async function toggleSaved(propertyId: string) {
  const s = await auth();
  const userId = s?.user?.id;
  if (!userId) throw new Error("Unauthorized");
  const key = { userId_propertyId: { userId, propertyId } };
  const ex = await prisma.savedProperty.findUnique({ where: key });
  if (ex) {
    await prisma.savedProperty.delete({ where: key });
  } else {
    await prisma.savedProperty.create({ data: { userId, propertyId } });
  }
  revalidatePath("/dashboard");
  return { saved: !ex };
}

export async function toggleTicket(id: string) {
  await requireAdmin();
  const t = await prisma.supportTicket.findUnique({ where: { id } });
  if (!t) return;
  await prisma.supportTicket.update({
    where: { id },
    data: { status: t.status === "OPEN" ? "RESOLVED" : "OPEN" },
  });
  revalidatePath("/admin/dashboard");
}