import { NextResponse } from "next/server";
import { PublicationModel } from "@/lib/models";
import type { PageType } from "@/lib/generated/prisma/client";

// Map form page type strings to database enum values
const PAGE_TYPE_MAP: Record<string, PageType> = {
  Location: "LOCATION",
  Service: "SERVICE",
  Industry: "INDUSTRY",
  "Use Case": "USE_CASE",
  "Product Collection": "PRODUCT_COLLECTION",
  "Comparison Blog": "COMPARISON_BLOG",
  "Blog/Guide": "BLOG_GUIDE",
  "Metrics/Data": "METRICS_DATA",
};

export async function GET() {
  try {
    const publications = await PublicationModel.getMany({
      orderBy: { updatedAt: "desc" },
      includeRelations: true,
    });

    return NextResponse.json(publications);
  } catch (error) {
    console.error("Error fetching publications:", error);
    return NextResponse.json(
      { error: "Failed to fetch publications" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      clientId,
      editorId,
      targetKeyword,
      pageType,
      coreOffer,
      templateUrl,
      specialInstructions,
      generalNotes,
    } = body;

    // Validate required fields
    if (!clientId || !editorId || !targetKeyword || !pageType || !coreOffer) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Map page type to enum
    const mappedPageType = PAGE_TYPE_MAP[pageType];
    if (!mappedPageType) {
      return NextResponse.json({ error: "Invalid page type" }, { status: 400 });
    }

    const publication = await PublicationModel.create({
      clientId,
      editorId,
      targetKeyword,
      pageType: mappedPageType,
      coreOffer,
      templateUrl: templateUrl || null,
      specialInstructions: specialInstructions || null,
      generalNotes: generalNotes || null,
    });

    return NextResponse.json(publication, { status: 201 });
  } catch (error) {
    console.error("Error creating publication:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;
    return NextResponse.json(
      {
        error: "Failed to create publication",
        details: errorMessage,
        stack: process.env.NODE_ENV === "development" ? errorStack : undefined,
      },
      { status: 500 },
    );
  }
}
