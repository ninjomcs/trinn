import {
    compressToEncodedURIComponent,
    decompressFromEncodedURIComponent,
} from "lz-string";
import type { WorkflowPayloadV1 } from "./types.ts";

const isWorkflowPayloadV1 = (value: unknown): value is WorkflowPayloadV1 => {
    if (!value || typeof value !== "object") {
        return false;
    }

    const candidate = value as Partial<WorkflowPayloadV1>;

    return (
        candidate.v === 1 &&
        typeof candidate.title === "string" &&
        Array.isArray(candidate.steps)
    );
};

export const encodeWorkflow = (payload: WorkflowPayloadV1) => {
    return compressToEncodedURIComponent(JSON.stringify(payload));
};

export const decodeWorkflow = (code: string) => {
    const decompressed = decompressFromEncodedURIComponent(code);

    if (!decompressed) {
        return null;
    }

    try {
        const parsed = JSON.parse(decompressed) as unknown;
        return isWorkflowPayloadV1(parsed) ? parsed : null;
    } catch {
        return null;
    }
};

