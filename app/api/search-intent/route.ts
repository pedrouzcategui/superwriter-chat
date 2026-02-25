import { NextResponse } from "next/server";

const SEARCH_INTENT_WEBHOOK_URL =
  "https://focusdigital.app.n8n.cloud/webhook-test/7d979657-c0d6-443b-8890-4ecccd3569f1";

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const response = await fetch(SEARCH_INTENT_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Webhook error: ${response.status}`, details: errorText },
        { status: response.status },
      );
    }

    // Stream the response back to the client
    const data = await response.text();

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type":
          response.headers.get("Content-Type") || "application/json",
      },
    });
  } catch (error) {
    console.error("Search intent API error:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Failed to analyze search intent", details: errorMessage },
      { status: 500 },
    );
  }
}
