/** biome-ignore-all lint/a11y/useAriaPropsSupportedByRole: pre aria-label */

import type { Element } from "solid-js";
import {
  type CreateFormReturn,
  createForm,
  FormProvider,
  type FormValues,
  type SubmitErrorHandler,
  type SubmitHandler
} from "./import";

type FormProps<F extends FormValues> = {
  defaultValues: F;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched";
  shouldFocusError?: boolean;
  render: (form: CreateFormReturn<F>) => Element;
  submitButton?: (form: CreateFormReturn<F>) => Element;
  onSubmit: SubmitHandler<F>;
  onError?: SubmitErrorHandler<F>;
  onReset?(form: CreateFormReturn<F>): void;
};

export const Form = <F extends FormValues>(props: FormProps<F>) => {
  const { mode, defaultValues, shouldFocusError } = props;

  const form = createForm({
    defaultValues,
    mode,
    shouldFocusError
  });
  const { formState, values, handleSubmit } = form;

  return (
    <FormProvider form={form}>
      <div>
        <form
          style={{ display: "flex", "flex-direction": "column", gap: "32px" }}
          onSubmit={handleSubmit(props.onSubmit, props.onError)}
        >
          {props.render(form)}

          {props.submitButton?.(form) ?? <button type="submit">Submit</button>}

          <button type="button" onClick={() => props.onReset?.(form)}>
            Reset
          </button>
        </form>

        <br />
        <br />
        <p>
          isValid <span aria-label="isValid">{formState.isValid() ? "true" : "false"}</span>
        </p>
        <p>values</p>
        <pre aria-label="values">{JSON.stringify(values(), null, 2)}</pre>
        <br />

        <p>
          isDirty <span aria-label="isDirty">{formState.isDirty() ? "true" : "false"}</span>
        </p>
        <p>dirtyFields</p>
        <pre aria-label="dirtyFields">{JSON.stringify(formState.dirtyFields, null, 2)}</pre>
        <br />

        <p>touchedFields</p>
        <pre aria-label="touchedFields">{JSON.stringify(formState.touchedFields, null, 2)}</pre>
      </div>
    </FormProvider>
  );
};
