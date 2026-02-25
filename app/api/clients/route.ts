import { NextResponse } from "next/server";
import { ClientModel } from "@/lib/models";

export async function GET() {
  try {
    const clients = await ClientModel.getMany({
      orderBy: { businessName: "asc" },
    });

    return NextResponse.json(clients);
  } catch (error) {
    console.error("Error fetching clients:", error);
    return NextResponse.json(
      { error: "Failed to fetch clients" },
      { status: 500 },
    );
  }
}
