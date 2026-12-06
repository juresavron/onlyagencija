import { createFileRoute } from "@tanstack/react-router";
import ApplicationWithdrawal from "@/agency/ApplicationWithdrawal";

export const Route = createFileRoute("/application/withdraw")({
  component: ApplicationWithdrawal,
});
