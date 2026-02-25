import prisma from "@/lib/db";
import type { Editor, Prisma } from "@/lib/generated/prisma/client";

export type CreateEditorInput = {
  firstName: string;
  lastName: string;
  email: string;
  slackUserId?: string | null;
};

export type UpdateEditorInput = Partial<CreateEditorInput>;

export type SearchEditorParams = {
  query?: string;
  skip?: number;
  take?: number;
  orderBy?: Prisma.EditorOrderByWithRelationInput;
};

export const EditorModel = {
  /**
   * Create a new editor (fullName is auto-generated)
   */
  async create(data: CreateEditorInput): Promise<Editor> {
    return prisma.editor.create({
      data: {
        ...data,
        fullName: `${data.firstName} ${data.lastName}`,
      },
    });
  },

  /**
   * Update an existing editor
   */
  async update(id: string, data: UpdateEditorInput): Promise<Editor> {
    // If first or last name is updated, recalculate fullName
    let updateData: Prisma.EditorUpdateInput = { ...data };

    if (data.firstName !== undefined || data.lastName !== undefined) {
      const existing = await prisma.editor.findUnique({ where: { id } });
      if (existing) {
        const firstName = data.firstName ?? existing.firstName;
        const lastName = data.lastName ?? existing.lastName;
        updateData.fullName = `${firstName} ${lastName}`;
      }
    }

    return prisma.editor.update({
      where: { id },
      data: updateData,
    });
  },

  /**
   * Get a single editor by ID
   */
  async get(id: string): Promise<Editor | null> {
    return prisma.editor.findUnique({
      where: { id },
    });
  },

  /**
   * Get a single editor by email
   */
  async getByEmail(email: string): Promise<Editor | null> {
    return prisma.editor.findUnique({
      where: { email },
    });
  },

  /**
   * Get a single editor by ID with publications
   */
  async getWithPublications(id: string) {
    return prisma.editor.findUnique({
      where: { id },
      include: { publications: true },
    });
  },

  /**
   * Get many editors with optional pagination
   */
  async getMany(params?: {
    skip?: number;
    take?: number;
    orderBy?: Prisma.EditorOrderByWithRelationInput;
  }): Promise<Editor[]> {
    return prisma.editor.findMany({
      skip: params?.skip,
      take: params?.take,
      orderBy: params?.orderBy ?? { fullName: "asc" },
    });
  },

  /**
   * Search editors by name or email
   */
  async search(params: SearchEditorParams): Promise<Editor[]> {
    const where: Prisma.EditorWhereInput = {};

    if (params.query) {
      where.OR = [
        { fullName: { contains: params.query, mode: "insensitive" } },
        { email: { contains: params.query, mode: "insensitive" } },
        { firstName: { contains: params.query, mode: "insensitive" } },
        { lastName: { contains: params.query, mode: "insensitive" } },
      ];
    }

    return prisma.editor.findMany({
      where,
      skip: params.skip,
      take: params.take,
      orderBy: params.orderBy ?? { fullName: "asc" },
    });
  },

  /**
   * Delete an editor by ID
   */
  async delete(id: string): Promise<Editor> {
    return prisma.editor.delete({
      where: { id },
    });
  },

  /**
   * Count editors
   */
  async count(): Promise<number> {
    return prisma.editor.count();
  },
};

export default EditorModel;
