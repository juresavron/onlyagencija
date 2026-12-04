import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCw } from "lucide-react";

type Props = { label: string; children: ReactNode };
type State = { error: Error | null };

/**
 * Per-card error boundary for the analytics dashboards.
 *
 * - Logs the real (non-minified) error + component stack so we can identify
 *   which card threw in production (browser console + server logs).
 * - Renders a compact inline fallback so a single bad card doesn't take down
 *   the whole route (which is what causes React minified error #419).
 */
export class AnalyticsErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Use the raw Error so the stack survives in logs.
    console.error(
      `[analytics:${this.props.label}]`,
      error,
      info.componentStack,
    );
  }

  reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <section className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 shadow-[var(--shadow-1)] sm:p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold tracking-tight text-foreground">
              This analytics section failed to load
            </h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              <span className="font-mono">{this.props.label}</span> ·{" "}
              {this.state.error.message || "Unknown error"}
            </p>
          </div>
          <button
            onClick={this.reset}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-border bg-background px-2 text-[11px] font-medium text-foreground hover:bg-muted"
          >
            <RotateCw className="h-3 w-3" /> Try again
          </button>
        </div>
      </section>
    );
  }
}
