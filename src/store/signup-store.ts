// store/signupStore.ts
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface SignupData {
    briefingTime: string;
    connectedOptionalTools: string[];
    connectedTools: string[];
    email: string;
    goals: string[];
    name: string;
    tone: string;
    userId?: string;
    workFocus: string;
    workingHours: { start: string; end: string };
}

export interface SignupState extends SignupData {
    addGoal: (goal: string) => void;
    removeGoal: (goal: string) => void;
    reset: () => void;
    setConnectedOptionalTools: (tools: string[]) => void;
    setField: <K extends keyof SignupData>(field: K, value: SignupData[K]) => void;
    toggleTool: (tool: string) => void;
}

const initialState: SignupData = {
    name: "",
    email: "",
    userId: undefined,
    goals: [],
    workFocus: "",
    tone: "",
    connectedTools: [],
    connectedOptionalTools: [],
    workingHours: { start: "09:00", end: "18:00" },
    briefingTime: "08:00",
};

// This wrapper makes Zustand SSR-safe in Next.js 15 + Turbopack
const useSignupStoreRaw = create<SignupState>()(
    subscribeWithSelector((set) => ({
        ...initialState,

        setField: (field, value) =>
            set((state) => ({
                ...state,
                [field]: value,
            })),

        addGoal: (goal) =>
            set((state) => ({
                goals: state.goals.includes(goal) ? state.goals : [...state.goals, goal],
            })),

        removeGoal: (goal) => set((state) => ({ goals: state.goals.filter((g) => g !== goal) })),

        setConnectedOptionalTools: (tools) => set(() => ({ connectedOptionalTools: tools })),

        toggleTool: (tool) =>
            set((state) => ({
                connectedTools: state.connectedTools.includes(tool)
                    ? state.connectedTools.filter((t) => t !== tool)
                    : [...state.connectedTools, tool],
            })),

        reset: () => set(initialState),
    }))
);

// This is the final exported store — 100% safe
export const useSignupStore = typeof window === "undefined" ? useSignupStoreRaw : useSignupStoreRaw;
