export { ClientModel } from "./client";
export type {
  CreateClientInput,
  UpdateClientInput,
  SearchClientParams,
} from "./client";

export { EditorModel } from "./editor";
export type {
  CreateEditorInput,
  UpdateEditorInput,
  SearchEditorParams,
} from "./editor";

export { PublicationModel } from "./publication";
export type {
  CreatePublicationInput,
  UpdatePublicationInput,
  SearchPublicationParams,
} from "./publication";

// Re-export Prisma types for convenience
export type {
  Client,
  Editor,
  Publication,
  ClientStatus,
  PageType,
} from "@/lib/generated/prisma/client";
