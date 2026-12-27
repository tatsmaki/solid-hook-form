import { createContext } from "solid-js";
import type { CreateFormReturn } from "./types/form";

// biome-ignore lint/suspicious/noExplicitAny: store a concrete form instance
export const FormContext = createContext<CreateFormReturn<any> | null>(null);
