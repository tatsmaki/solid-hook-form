import { useContext } from "solid-js";
import { FormContext } from "./form_context";
import type { CreateFormReturn, FormValues } from "./types/form";

export const useFormContext = <T extends FormValues>(): CreateFormReturn<T> => {
  const form = useContext(FormContext);

  return form;
};
