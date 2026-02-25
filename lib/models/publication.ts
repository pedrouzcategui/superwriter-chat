import prisma from "@/lib/db";
import type {
  Publication,
  PageType,
  Prisma,
} from "@/lib/generated/prisma/client";

export type CreatePublicationInput = {
  clientId: string;
  editorId: string;
  targetKeyword: string;
  pageType: PageType;
  coreOffer: string;
  templateUrl?: string | null;
  specialInstructions?: string | null;
  generalNotes?: string | null;
};

export type UpdatePublicationInput = Partial<
  Omit<CreatePublicationInput, "clientId" | "editorId">
> & {
  clientId?: string;
  editorId?: string;
};

export type SearchPublicationParams = {
  query?: string;
  clientId?: string;
  editorId?: string;
  pageType?: PageType;
  skip?: number;
  take?: number;
  orderBy?: Prisma.PublicationOrderByWithRelationInput;
};

export const PublicationModel = {
  /**
   * Create a new publication
   */
  async create(data: CreatePublicationInput): Promise<Publication> {
    return prisma.publication.create({ data });
  },

  /**
   * Update an existing publication
   */
  async update(id: number, data: UpdatePublicationInput): Promise<Publication> {
    return prisma.publication.update({
      where: { id },
      data,
    });
  },

  /**
   * Get a single publication by ID
   */
  async get(id: number): Promise<Publication | null> {
    return prisma.publication.findUnique({
      where: { id },
    });
  },

  /**
   * Get a single publication by ID with client and editor
   */
  async getWithRelations(id: number) {
    return prisma.publication.findUnique({
      where: { id },
      include: {
        client: true,
        editor: true,
      },
    });
  },

  /**
   * Get many publications with optional pagination
   */
  async getMany(params?: {
    skip?: number;
    take?: number;
    orderBy?: Prisma.PublicationOrderByWithRelationInput;
    includeRelations?: boolean;
  }): Promise<Publication[]> {
    return prisma.publication.findMany({
      skip: params?.skip,
      take: params?.take,
      orderBy: params?.orderBy ?? { createdAt: "desc" },
      include: params?.includeRelations
        ? { client: true, editor: true }
        : undefined,
    });
  },

  /**
   * Get publications by client ID
   */
  async getByClient(
    clientId: string,
    params?: { skip?: number; take?: number },
  ): Promise<Publication[]> {
    return prisma.publication.findMany({
      where: { clientId },
      skip: params?.skip,
      take: params?.take,
      orderBy: { createdAt: "desc" },
    });
  },

  /**
   * Get publications by editor ID
   */
  async getByEditor(
    editorId: string,
    params?: { skip?: number; take?: number },
  ): Promise<Publication[]> {
    return prisma.publication.findMany({
      where: { editorId },
      skip: params?.skip,
      take: params?.take,
      orderBy: { createdAt: "desc" },
    });
  },

  /**
   * Search publications by keyword, page type, client, or editor
   */
  async search(params: SearchPublicationParams) {
    const where: Prisma.PublicationWhereInput = {};

    if (params.query) {
      where.OR = [
        { targetKeyword: { contains: params.query, mode: "insensitive" } },
        { coreOffer: { contains: params.query, mode: "insensitive" } },
        {
          specialInstructions: { contains: params.query, mode: "insensitive" },
        },
        { generalNotes: { contains: params.query, mode: "insensitive" } },
      ];
    }

    if (params.clientId) {
      where.clientId = params.clientId;
    }

    if (params.editorId) {
      where.editorId = params.editorId;
    }

    if (params.pageType) {
      where.pageType = params.pageType;
    }

    return prisma.publication.findMany({
      where,
      skip: params.skip,
      take: params.take,
      orderBy: params.orderBy ?? { createdAt: "desc" },
      include: {
        client: true,
        editor: true,
      },
    });
  },

  /**
   * Delete a publication by ID
   */
  async delete(id: number): Promise<Publication> {
    return prisma.publication.delete({
      where: { id },
    });
  },

  /**
   * Count publications with optional filters
   */
  async count(params?: {
    clientId?: string;
    editorId?: string;
    pageType?: PageType;
  }): Promise<number> {
    const where: Prisma.PublicationWhereInput = {};

    if (params?.clientId) where.clientId = params.clientId;
    if (params?.editorId) where.editorId = params.editorId;
    if (params?.pageType) where.pageType = params.pageType;

    return prisma.publication.count({ where });
  },
};

export default PublicationModel;
