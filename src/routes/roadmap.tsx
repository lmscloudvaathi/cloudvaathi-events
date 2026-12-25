import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/roadmap")({
  beforeLoad: () => {
    throw redirect({ href: "/roadmap.html", reloadDocument: true });
  },
  component: RoadmapRedirect,
});

function RoadmapRedirect() {
  return null;
}
