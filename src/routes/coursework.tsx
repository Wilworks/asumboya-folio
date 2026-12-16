import { createFileRoute, redirect } from "@tanstack/react-router";

// Old page: its content now lives on /projects.
export const Route = createFileRoute("/coursework")({
  beforeLoad: () => {
    throw redirect({ to: "/projects", hash: "design" });
  },
});
