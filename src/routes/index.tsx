import { createFileRoute } from "@tanstack/react-router";
import { IsmsApp } from "@/components/isms/app";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <IsmsApp />;
}
