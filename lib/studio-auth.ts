import crypto from "crypto";
import { cookies } from "next/headers";

export const STUDIO_AUTH_COOKIE = "abhi_studio_auth";
const ACCESS_CODE = process.env.STUDIO_ACCESS_CODE?.trim() || "1188";

function getExpectedToken(): string {
  const secret = process.env.BLOB_READ_WRITE_TOKEN || "abhi-creation-studio-secret";
  return crypto
    .createHmac("sha256", secret)
    .update(`studio:${ACCESS_CODE}`)
    .digest("hex");
}

export function verifyAccessCode(code: string): boolean {
  return code.trim() === ACCESS_CODE;
}

export function createAuthToken(): string {
  return getExpectedToken();
}

export async function isStudioAuthorized(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(STUDIO_AUTH_COOKIE)?.value;
    if (!token) return false;
    const expected = getExpectedToken();
    if (token.length !== expected.length) return false;
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}
