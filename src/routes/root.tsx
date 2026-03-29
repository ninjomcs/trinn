import { Outlet, createRootRoute } from "@tanstack/react-router";
import { SiteHeader } from "../components/landing";

export const rootRoute = createRootRoute({
    component: () => (
        <div className="min-h-screen bg-slate-50 text-slate-600 antialiased dark:bg-slate-950 dark:text-slate-300">
            <div className="fixed inset-x-0 top-0 z-40">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                    <SiteHeader />
                </div>
            </div>

            <div className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28 lg:px-8">
                <Outlet />
            </div>
        </div>
    ),
});
