import { useFormContext } from "../import";
import type { FormValues } from "../schema";
import sx from "./values.module.css";

export const Values = () => {
  const form = useFormContext<FormValues>();

  return (
    <div class={sx.values}>
      <h2>Values</h2>
      <pre>{JSON.stringify(form.values(), null, 2)}</pre>
    </div>
  );
};
