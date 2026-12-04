import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";
import type { Candidate } from "./import-rules";

/**
 * Data layer for the import queue: queries, mutations and their invalidations,
 * kept out of the route so the page file is layout. The rules themselves live
 * in ./import-rules (no Supabase import, so they are testable in node).
 */

export * from "./import-rules";

export type ImportSource = Tables<"import_sources">;

export function useCandidates(enabled: boolean) {
  return useQuery({
    queryKey: ["import-candidates"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("import_candidates_review")
        .select("*")
        .eq("status", "pending")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as Candidate[];
    },
  });
}

export function useImportSources(enabled: boolean) {
  return useQuery({
    queryKey: ["import-sources"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("import_sources")
        .select("*")
        .order("site_id");
      if (error) throw error;
      return (data ?? []) as ImportSource[];
    },
  });
}

/**
 * Field-level edit on a saved source, written on change. No Save button: every
 * control here is a single discrete value, and a form that needs saving is a
 * form that can be left half-applied when the schedule fires.
 */
export function useUpdateSource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      patch,
    }: {
      id: string;
      patch: Partial<ImportSource>;
    }) => {
      const { error } = await supabase
        .from("import_sources")
        .update(patch as never)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["import-sources"] }),
    onError: (e: Error) => toast.error(e.message),
  });
}

/**
 * Reject candidates by id. Reversible: this sets a status, so the row and its
 * untouched `raw` payload stay put and a threshold change can bring them back.
 */
export function useRejectCandidates() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (ids: string[]) => {
      if (!ids.length) return 0;
      const { error } = await supabase
        .from("import_candidates")
        .update({ status: "rejected" })
        .in("id", ids);
      if (error) throw error;
      return ids.length;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["import-candidates"] }),
    onError: (e: Error) => toast.error(e.message),
  });
}
