import { NextResponse } from "next/server";
import { EditorModel } from "@/lib/models";

export async function GET() {
  try {
    const editors = await EditorModel.getMany({
      orderBy: { fullName: "asc" },
    });

    return NextResponse.json(editors);
  } catch (error) {
    console.error("Error fetching editors:", error);
    return NextResponse.json(
      { error: "Failed to fetch editors" },
      { status: 500 },
    );
  }
}
