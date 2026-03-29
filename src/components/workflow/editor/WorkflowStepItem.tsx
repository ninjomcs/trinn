interface WorkflowStepItemProps {
    index: number;
    step: string;
    onUpdateStep: (index: number, value: string) => void;
    onRemoveStep: (index: number) => void;
}

export const WorkflowStepItem = ({
    index,
    step,
    onUpdateStep,
    onRemoveStep,
}: WorkflowStepItemProps) => {
    return (
        <div className="grid gap-2">
            <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                    Step {index + 1}
                </label>
                <button
                    type="button"
                    onClick={() => onRemoveStep(index)}
                    className="text-xs font-medium text-slate-500 transition hover:text-red-500"
                >
                    Remove
                </button>
            </div>
            <textarea
                className="min-h-20 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-violet-300 transition placeholder:text-slate-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                value={step}
                onChange={(event) => onUpdateStep(index, event.target.value)}
            />
        </div>
    );
};

