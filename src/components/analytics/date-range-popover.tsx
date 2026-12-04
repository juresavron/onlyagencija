import * as React from "react";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toYMD } from "@/lib/analytics";

export function DateRangePopover({
  value,
  onApply,
  isCustom,
  trigger,
}: {
  value: { from: Date; to: Date };
  onApply: (r: { from: string; to: string } | null) => void;
  isCustom: boolean;
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<DateRange | undefined>({
    from: value.from,
    to: value.to,
  });

  React.useEffect(() => {
    if (open) setDraft({ from: value.from, to: value.to });
  }, [open, value.from, value.to]);

  const label = isCustom
    ? `${toYMD(value.from)} → ${toYMD(value.to)}`
    : "Custom…";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {trigger ?? (
          <Button
            type="button"
            variant={isCustom ? "default" : "outline"}
            size="sm"
            className="h-8 gap-1.5"
            aria-label="Custom date range"
          >
            <CalendarIcon className="h-3.5 w-3.5" />
            {label}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-0">
        <div className="p-3">
          <Calendar
            mode="range"
            numberOfMonths={2}
            selected={draft}
            onSelect={setDraft}
            disabled={{ after: new Date() }}
            initialFocus
            className={cn("p-0 pointer-events-auto")}
          />
          <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 text-muted-foreground"
              onClick={() => {
                onApply(null);
                setOpen(false);
              }}
            >
              Reset
            </Button>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                className="h-8"
                disabled={!draft?.from || !draft?.to}
                onClick={() => {
                  if (draft?.from && draft?.to) {
                    onApply({ from: toYMD(draft.from), to: toYMD(draft.to) });
                    setOpen(false);
                  }
                }}
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
