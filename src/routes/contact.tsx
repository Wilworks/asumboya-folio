import { createFileRoute, redirect } from "@tanstack/react-router";

// Old page: its content now lives on /about.
export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ to: "/about", hash: "contact" });
  },
});
