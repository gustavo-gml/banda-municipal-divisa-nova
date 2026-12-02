import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { repositoryName } from "@/prismicio";

type PrismicWebhookPayload = {
	type: "api-update" | "test-trigger";
	secret: string | null;
	domain: string;
};

function isPrismicWebhookPayload(value: unknown): value is PrismicWebhookPayload {
	if (typeof value !== "object" || value === null || Array.isArray(value)) {
		return false;
	}

	const payload = value as Record<string, unknown>;
	return (
		(payload.type === "api-update" || payload.type === "test-trigger") &&
		(payload.secret === null || typeof payload.secret === "string") &&
		typeof payload.domain === "string"
	);
}

function secretsMatch(received: string, expected: string): boolean {
	const receivedBuffer = Buffer.from(received, "utf8");
	const expectedBuffer = Buffer.from(expected, "utf8");

	return (
		receivedBuffer.length === expectedBuffer.length &&
		timingSafeEqual(receivedBuffer, expectedBuffer)
	);
}

export async function POST(request: Request) {
	const expectedSecret = process.env.PRISMIC_WEBHOOK_SECRET;
	if (!expectedSecret) {
		console.error("[Prismic webhook] PRISMIC_WEBHOOK_SECRET is not configured.");
		return NextResponse.json(
			{ error: "Webhook is not configured." },
			{ status: 500 },
		);
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
	}

	if (!isPrismicWebhookPayload(body)) {
		return NextResponse.json({ error: "Invalid webhook payload." }, { status: 400 });
	}

	if (body.secret === null || !secretsMatch(body.secret, expectedSecret)) {
		return NextResponse.json({ error: "Unauthorized webhook." }, { status: 401 });
	}

	if (body.domain !== repositoryName) {
		return NextResponse.json({ error: "Repository does not match." }, { status: 403 });
	}

	if (body.type === "test-trigger") {
		return NextResponse.json({ received: true, revalidated: false });
	}

	revalidateTag("prismic", { expire: 0 });

	return NextResponse.json({ received: true, revalidated: true });
}