import { NextRequest, NextResponse } from "next/server";

// n8n Webhook URL - replace with your actual webhook URL
const N8N_WEBHOOK_URL =
  process.env.N8N_WEBHOOK_URL ||
  "https://your-n8n-instance.com/webhook/generate";

interface GenerateRequest {
  prompt: string;
  messageHistory?: Array<{ role: string; content: string }>;
}

interface GenerateResponse {
  success: boolean;
  content?: string;
  phase?: string;
  error?: string;
}

export async function POST(
  request: NextRequest,
): Promise<NextResponse<GenerateResponse>> {
  try {
    const body: GenerateRequest = await request.json();
    const { prompt, messageHistory } = body;

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required" },
        { status: 400 },
      );
    }

    // Send request to n8n webhook
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        messageHistory,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`n8n webhook responded with status: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      content: data.content || data.output || "",
      phase: data.phase || "complete",
    });
  } catch (error) {
    console.error("Error in /api/generate:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    );
  }
}
