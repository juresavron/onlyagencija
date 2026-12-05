import type { ApplicationPhotoMetadata } from "../applications.schema";

export const AGENCY_ADMIN_API = "/api/agency-admin";
export const APPLICATION_STATUSES = [
  "new",
  "reviewing",
  "contacted",
  "closed",
] as const;
export type AdminApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export type AgencyAdminUser = { id: string; email: string | null };
export type AgencyAdminSession = { user: AgencyAdminUser };

export type AdminApplicationSummary = {
  id: string;
  reference: string;
  createdAt: string;
  status: AdminApplicationStatus;
  name: string;
  email: string;
  market: string;
  photoCount: number;
};

/** Private storage paths and access tokens are never part of a browser result. */
export type AdminApplicationPhoto = Pick<
  ApplicationPhotoMetadata,
  "id" | "originalName" | "contentType" | "size"
>;

export type AdminApplicationDetail = AdminApplicationSummary & {
  profileUrl: string | null;
  message: string | null;
  consent: boolean;
  photos: AdminApplicationPhoto[];
  updatedAt: string | null;
  revision: number | null;
  canUpdateStatus: boolean;
};

export type AdminApplicationList = {
  items: AdminApplicationSummary[];
  total: number;
  page: number;
  pageSize: number;
};

export type AdminStatusUpdate = {
  status: AdminApplicationStatus;
  expectedStatus: AdminApplicationStatus;
  expectedRevision: number;
};

export type AgencyAdminApiError = {
  error: string;
  code:
    | "unauthorized"
    | "forbidden"
    | "invalid_request"
    | "not_found"
    | "conflict"
    | "unavailable"
    | "rate_limited"
    | "invalid_invite";
};

export const adminPhotoUrl = (applicationId: string, photoId: string) =>
  `${AGENCY_ADMIN_API}/applications/${encodeURIComponent(applicationId)}/photos/${encodeURIComponent(photoId)}`;
