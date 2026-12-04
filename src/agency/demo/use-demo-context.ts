import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { inferDemoContext, type DemoContext } from "./demo-context";

/** The server and initial browser render agree on explicit query context.
 * Host/referrer inference runs after hydration and never reads form fields. */
export function useDemoContext(): DemoContext {
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const [resolved, setResolved] = useState<{
    search: string;
    context: DemoContext;
  }>();
  useEffect(() => {
    setResolved({
      search,
      context: inferDemoContext(
        search,
        window.location.hostname,
        document.referrer,
      ),
    });
  }, [search]);
  return resolved?.search === search
    ? resolved.context
    : inferDemoContext(search, "");
}
