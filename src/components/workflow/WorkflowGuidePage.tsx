import { Link, useParams } from "@tanstack/react-router";
import { decodeWorkflow } from "../../encoding/shareCodec.ts";

export const WorkflowGuidePage = () => {
    const { code } = useParams({ from: "/workflow/$code" });
    const workflow = decodeWorkflow(code);

    if (!workflow) {
        return (
            <section className="mx-auto w-full max-w-3xl rounded-2xl border border-red-300/80 bg-red-50/90 p-6 text-red-800 shadow-sm shadow-red-200/40 dark:border-red-900/80 dark:bg-red-950/35 dark:text-red-100">
                <h1 className="text-2xl font-semibold">
                    Invalid workflow code
                </h1>
                <p className="mt-2 text-sm text-red-700 dark:text-red-200 sm:text-base">
                    This link cannot be decoded. Ask the sender for a fresh
                    share code.
                </p>
                <Link
                    to="/workflow"
                    className="mt-4 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
                >
                    Create a new workflow
                </Link>
            </section>
        );
    }

    return (
        <div className="bg-slate-50 text-slate-600 antialiased dark:bg-slate-950 dark:text-slate-300">
            <section className="mx-auto w-full max-w-3xl rounded-3xl border border-slate-200/90 bg-slate-50/95 p-6 text-slate-700 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-300 dark:shadow-black/25 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">
                    Shared workflow
                </p>
                <h1 className="mt-2 text-3xl font-semibold font-[Playfair_Display] tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
                    {workflow.title}
                </h1>

                <ol className="mt-6 grid gap-3">
                    {workflow.steps.map((step, index) => (
                        <li
                            key={`${index}-${step.slice(0, 8)}`}
                            className="rounded-xl border border-slate-200/90 bg-white/85 px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm shadow-slate-200/50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:shadow-none"
                        >
                            <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-xs font-semibold text-white dark:bg-violet-500">
                                {index + 1}
                            </span>
                            {step}
                        </li>
                    ))}
                </ol>

                <Link
                    to="/workflow"
                    search={{ code }}
                    className="mt-6 inline-flex rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400"
                >
                    Edit this workflow
                </Link>
            </section>
        </div>
    );
};

