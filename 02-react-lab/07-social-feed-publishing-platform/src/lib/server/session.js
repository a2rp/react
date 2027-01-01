// session.js - Signs and verifies short-lived demo identity cookies.
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { demoUsers } from "@/data/seed.js";

const cookieName = "fieldnote_demo_session";
const cookieSecret = process.env.DEMO_SESSION_SECRET;

const signatureFor = (userId) => createHmac("sha256", cookieSecret).update(userId).digest("base64url");

export const getCurrentUser = async () => {
    const cookieStore = await cookies();
    const value = cookieStore.get(cookieName)?.value;
    if (!value || !cookieSecret) return null;

    const [userId, signature] = value.split(".");
    const user = demoUsers.find((entry) => entry.id === userId);
    if (!user || !signature) return null;

    const expected = Buffer.from(signatureFor(userId));
    const received = Buffer.from(signature);
    return expected.length === received.length && timingSafeEqual(expected, received) ? user : null;
};

export const startDemoSession = async (userId) => {
    if (!cookieSecret) throw new Error("Set DEMO_SESSION_SECRET in .env.local before using demo sessions.");
    const user = demoUsers.find((entry) => entry.id === userId);
    if (!user) throw new Error("Choose one of the listed demo accounts.");

    const cookieStore = await cookies();
    cookieStore.set(cookieName, `${userId}.${signatureFor(userId)}`, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 8,
    });
    return user;
};

export const endDemoSession = async () => {
    const cookieStore = await cookies();
    cookieStore.delete(cookieName);
};
