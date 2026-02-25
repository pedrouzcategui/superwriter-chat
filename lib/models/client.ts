import prisma from "@/lib/db";
import type {
  Client,
  ClientStatus,
  Prisma,
} from "@/lib/generated/prisma/client";

export type CreateClientInput = {
  businessName: string;
  status?: ClientStatus;
  websiteUrl?: string | null;
  googleDriveFolderUrl?: string | null;
  writer411DocumentUrl?: string | null;
  discoveryPacketDocumentUrl?: string | null;
};

export type UpdateClientInput = Partial<CreateClientInput>;

export type SearchClientParams = {
  query?: string;
  status?: ClientStatus;
  skip?: number;
  take?: number;
  orderBy?: Prisma.ClientOrderByWithRelationInput;
};

export const ClientModel = {
  /**
   * Create a new client
   */
  async create(data: CreateClientInput): Promise<Client> {
    return prisma.client.create({ data });
  },

  /**
   * Update an existing client
   */
  async update(id: string, data: UpdateClientInput): Promise<Client> {
    return prisma.client.update({
      where: { id },
      data,
    });
  },

  /**
   * Get a single client by ID
   */
  async get(id: string): Promise<Client | null> {
    return prisma.client.findUnique({
      where: { id },
    });
  },

  /**
   * Get a single client by ID with publications
   */
  async getWithPublications(id: string) {
    return prisma.client.findUnique({
      where: { id },
      include: { publications: true },
    });
  },

  /**
   * Get many clients with optional pagination
   */
  async getMany(params?: {
    skip?: number;
    take?: number;
    orderBy?: Prisma.ClientOrderByWithRelationInput;
  }): Promise<Client[]> {
    return prisma.client.findMany({
      skip: params?.skip,
      take: params?.take,
      orderBy: params?.orderBy ?? { createdAt: "desc" },
    });
  },

  /**
   * Search clients by business name and optional status filter
   */
  async search(params: SearchClientParams): Promise<Client[]> {
    const where: Prisma.ClientWhereInput = {};

    if (params.query) {
      where.businessName = {
        contains: params.query,
        mode: "insensitive",
      };
    }

    if (params.status) {
      where.status = params.status;
    }

    return prisma.client.findMany({
      where,
      skip: params.skip,
      take: params.take,
      orderBy: params.orderBy ?? { createdAt: "desc" },
    });
  },

  /**
   * Delete a client by ID
   */
  async delete(id: string): Promise<Client> {
    return prisma.client.delete({
      where: { id },
    });
  },

  /**
   * Count clients with optional filter
   */
  async count(params?: { status?: ClientStatus }): Promise<number> {
    return prisma.client.count({
      where: params?.status ? { status: params.status } : undefined,
    });
  },
};

export default ClientModel;
