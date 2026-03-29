interface WorkflowSharePanelProps {
    shareUrl: string;
    copyStatus: "idle" | "copied" | "error";
    onCopyShareLink: () => Promise<void>;
    onPreviewGuide: () => void;
}

export const WorkflowSharePanel = ({
    shareUrl,
    copyStatus,
    onCopyShareLink,
    onPreviewGuide,
}: WorkflowSharePanelProps) => {
    return (
        <section className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <h2 className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Share
            </h2>
            <p className="text-xs text-slate-500">
                Send link or code so someone else can view this guide.
            </p>
            <input
                readOnly
                value={shareUrl}
                className="my-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <div className="flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => {
                        void onCopyShareLink();
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    Copy share link
                </button>
                <button
                    type="button"
                    onClick={onPreviewGuide}
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200"
                >
                    Preview guide
                </button>
            </div>
            {copyStatus === "copied" && (
                <p className="text-xs text-emerald-600">Copied to clipboard.</p>
            )}
            {copyStatus === "error" && (
                <p className="text-xs text-red-500">
                    Clipboard failed. Copy the link field manually.
                </p>
            )}
        </section>
    );
};

