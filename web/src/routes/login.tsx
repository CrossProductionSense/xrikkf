// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";
import { getToken } from "@/lib/api/client";

export const Route = createFileRoute("/login")({
  beforeLoad: () => {
    if (getToken()) {
      throw redirect({ to: "/home" });
    }
  },
  component: () => null,
});
