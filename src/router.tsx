import { createRouter } from "@tanstack/react-router";
import { homeRoute } from "./routes/home";
import { rootRoute } from "./routes/root";
import { workflowCodeRoute } from "./routes/workflowCode";
import { workflowRoute } from "./routes/workflow";

const routeTree = rootRoute.addChildren([
    homeRoute,
    workflowRoute,
    workflowCodeRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}
