import { Prisma, PrismaClient } from "@prisma/client";

/** SQLite path is resolved relative to `prisma/schema.prisma` (see Prisma docs). */
if (!process.env.DATABASE_URL?.trim()) {
  process.env.DATABASE_URL = "file:./dev.db";
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  /** Bust stale singleton after `prisma generate` without restarting dev. */
  prismaSchemaFingerprint: string | undefined;
};

function createClient() {
  return new PrismaClient({
    log:
      process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

/** Fingerprint of models/fields from the *current* generated client (Prisma.dmmf). */
function prismaSchemaFingerprint(): string {
  return Prisma.dmmf.datamodel.models
    .map((m) => `${m.name}:${m.fields.map((f) => f.name).sort().join(",")}`)
    .sort()
    .join("|");
}

const fingerprint = prismaSchemaFingerprint();

if (process.env.NODE_ENV !== "production" && globalForPrisma.prisma) {
  const staleTaskDelegate =
    typeof (globalForPrisma.prisma as { task?: unknown }).task === "undefined";
  /** `undefined` fingerprint = singleton from before this logic, or after `prisma generate`. */
  const staleGeneratedClient =
    globalForPrisma.prismaSchemaFingerprint !== fingerprint;
  if (staleTaskDelegate || staleGeneratedClient) {
    void globalForPrisma.prisma.$disconnect().catch(() => {});
    globalForPrisma.prisma = undefined;
  }
}

const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaSchemaFingerprint = fingerprint;
}

export default prisma;
