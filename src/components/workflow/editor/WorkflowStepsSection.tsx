import { WorkflowStepItem } from "./WorkflowStepItem";

interface WorkflowStepsSectionProps {
    steps: string[];
    onUpdateStep: (index: number, value: string) => void;
    onAddStep: () => void;
    onRemoveStep: (index: number) => void;
}

export const WorkflowStepsSection = ({
    steps,
    onUpdateStep,
    onAddStep,
    onRemoveStep,
}: WorkflowStepsSectionProps) => {
    return (
        <section className="grid gap-3">
            {steps.map((step, index) => (
                <WorkflowStepItem
                    key={`step-${index}`}
                    index={index}
                    step={step}
                    onUpdateStep={onUpdateStep}
                    onRemoveStep={onRemoveStep}
                />
            ))}

            <div className="flex justify-center pt-1">
                <button
                    type="button"
                    onClick={(event) => {
                        onAddStep();
                        event.currentTarget.blur();
                    }}
                    aria-label="Add step"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-2xl font-semibold leading-none text-white transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 dark:bg-violet-500 dark:hover:bg-violet-400"
                >
                    +
                </button>
            </div>
        </section>
    );
};

