// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy alias — the page moved to /home; keep old bookmarks working.
export const Route = createFileRoute("/dashboard")({
  beforeLoad: () => {
    throw redirect({ to: "/home", replace: true });
  },
});
