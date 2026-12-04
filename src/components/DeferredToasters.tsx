import { Toaster } from "@/components/ui/sonner";
import { LiveActivityToaster } from "@/components/LiveActivityToaster";

export default function DeferredToasters() {
  return (
    <>
      <Toaster />
      <LiveActivityToaster />
    </>
  );
}
