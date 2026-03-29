import { createRoute } from "@tanstack/react-router";
import { WorkflowEditorPage } from "../components/workflow/WorkflowEditorPage";
import { rootRoute } from "./root";

export const workflowRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/workflow",
    component: WorkflowEditorPage,
});
