import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { decodeWorkflow, encodeWorkflow } from "../../encoding/shareCodec.ts";
import type { WorkflowPayloadV1 } from "../../encoding/types.ts";
import {
    WorkflowEditorHeader,
    WorkflowSharePanel,
    WorkflowStepsSection,
    WorkflowTitleField,
} from "./editor";

const initialSteps = [""];

const getInitialWorkflow = () => {
    if (typeof window === "undefined") {
        return {
            title: "",
            steps: initialSteps,
        };
    }

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (!code) {
        return {
            title: "",
            steps: initialSteps,
        };
    }

    const decoded = decodeWorkflow(code);

    if (!decoded) {
        return {
            title: "",
            steps: initialSteps,
        };
    }

    return {
        title: decoded.title,
        steps: decoded.steps.length > 0 ? decoded.steps : initialSteps,
    };
};

const toPayload = (title: string, steps: string[]): WorkflowPayloadV1 => {
    const normalizedTitle = title.trim() || "Untitled workflow";
    const normalizedSteps = steps
        .map((step) => step.trim())
        .filter((step) => step.length > 0);

    return {
        v: 1,
        title: normalizedTitle,
        steps:
            normalizedSteps.length > 0
                ? normalizedSteps
                : ["Add your first step"],
    };
};

export const WorkflowEditorPage = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState(() => getInitialWorkflow().title);
    const [steps, setSteps] = useState(() => getInitialWorkflow().steps);
    const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
        "idle",
    );

    const payload = useMemo(() => toPayload(title, steps), [title, steps]);
    const shareCode = useMemo(() => encodeWorkflow(payload), [payload]);
    const sharePath = `/workflow/${shareCode}`;
    const shareUrl = `${window.location.origin}${sharePath}`;

    const updateStep = (index: number, value: string) => {
        setSteps((current) =>
            current.map((step, i) => (i === index ? value : step)),
        );
    };

    const addStep = () => {
        setSteps((current) => [...current, ""]);
    };

    const removeStep = (index: number) => {
        setSteps((current) => {
            if (current.length <= 1) {
                return current;
            }

            return current.filter((_, i) => i !== index);
        });
    };

    const copyShareUrl = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopyStatus("copied");
        } catch {
            setCopyStatus("error");
        }
    };

    return (
        <div className="bg-slate-50 text-slate-600 antialiased dark:bg-slate-950 dark:text-slate-300">
            <div className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/80 sm:p-8">
                <WorkflowEditorHeader />

                <div className="mt-6 grid gap-6">
                    <WorkflowTitleField
                        title={title}
                        onTitleChange={setTitle}
                    />

                    <WorkflowStepsSection
                        steps={steps}
                        onUpdateStep={updateStep}
                        onAddStep={addStep}
                        onRemoveStep={removeStep}
                    />

                    <WorkflowSharePanel
                        shareUrl={shareUrl}
                        copyStatus={copyStatus}
                        onCopyShareLink={copyShareUrl}
                        onPreviewGuide={() => {
                            void navigate({
                                to: "/workflow/$code",
                                params: { code: shareCode },
                            });
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

