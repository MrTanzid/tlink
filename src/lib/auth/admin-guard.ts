import { getSessionUser } from "./auth-utils";
import { NextResponse } from "next/server";
import { Profile } from "@/types/database";

export type AdminVerificationResult =
  | { authorized: false; response: NextResponse; user?: undefined; profile?: undefined }
  | {
      authorized: true;
      user: { id: string; email?: string };
      profile: Profile | null;
      response?: undefined;
    };

export async function verifyAdminRequest(): Promise<AdminVerificationResult> {
  const session = await getSessionUser({ requireProfile: true });
  if (!session.user) {
    return {
      authorized: false,
      response: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
    };
  }

  if (!session.isAdmin) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Forbidden: Administrator privileges required." },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true,
    user: session.user,
    profile: session.profile,
  };
}

