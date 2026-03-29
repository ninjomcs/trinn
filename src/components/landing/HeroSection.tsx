import { Link } from "@tanstack/react-router";

export const HeroSection = () => {
    return (
        <section
            id="start"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/20"
        >
            <h1 className="mt-3 max-w-2xl text-4xl font-[Playfair_Display] font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-slate-100">
                Create and share step-by-step guides in minutes. No signup
                required.
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg">
                Trinn helps you turn any process into a digestible workflow your
                friends and teammates can follow instantly.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                    to="/workflow"
                    className="inline-flex items-center justify-center rounded-full bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    Create new workflow
                </Link>
            </div>
        </section>
    );
};
