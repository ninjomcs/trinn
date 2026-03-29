import { createRoute } from "@tanstack/react-router";
import App from "../App";
import { rootRoute } from "./root";

export const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: App,
});
