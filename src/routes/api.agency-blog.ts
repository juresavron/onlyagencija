import { createFileRoute } from "@tanstack/react-router";
import { handlePublicAgencyBlog } from "@/agency/blog/public.server";
export const Route = createFileRoute("/api/agency-blog")({
  server: {
    handlers: {
      GET: ({ request }) => handlePublicAgencyBlog(request),
      HEAD: ({ request }) => handlePublicAgencyBlog(request),
    },
  },
});
