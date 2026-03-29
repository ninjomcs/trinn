interface WorkflowTitleFieldProps {
    title: string;
    onTitleChange: (value: string) => void;
}

export const WorkflowTitleField = ({
    title,
    onTitleChange,
}: WorkflowTitleFieldProps) => {
    return (
        <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Workflow title
            </span>
            <input
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-violet-300 transition placeholder:text-slate-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                value={title}
                onChange={(event) => onTitleChange(event.target.value)}
                placeholder="How to onboard a new teammate"
            />
        </label>
    );
};

