import { createRoute } from "@tanstack/react-router";
import { WorkflowGuidePage } from "../components/workflow/WorkflowGuidePage";
import { rootRoute } from "./root";

export const workflowCodeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/workflow/$code",
    component: WorkflowGuidePage,
});
