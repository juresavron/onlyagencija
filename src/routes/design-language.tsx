import { createFileRoute } from "@tanstack/react-router";
import DesignLanguage from "@/design-system/DesignLanguage";

export const Route = createFileRoute("/design-language")({
  component: DesignLanguage,
});
