import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export function verifyPassword(
  plain: string,
  hash: string | null,
): Promise<boolean> {
  if (hash == null || hash.length === 0) return Promise.resolve(false);
  return bcrypt.compare(plain, hash);
}
