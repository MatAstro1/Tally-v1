import { createFileRoute } from "@tanstack/react-router";
import { TallyApp } from "@/budget-app";

export const Route = createFileRoute("/")({ component: TallyApp });
