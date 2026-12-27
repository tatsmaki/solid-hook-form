import { createStore, reconcile } from "solid-js";
import type { ClearErrors, FieldError, FieldErrorsStore } from "../types/errors";
import type { FormValues } from "../types/form";
import type { Path } from "../types/path";
import { settle } from "../utils/settle";

export const createErrors = <F extends FormValues>() => {
  const [errors, setErrors] = createStore<FieldErrorsStore>({});

  const getError = (name: Path<F>) => {
    return errors[name];
  };

  const appendError = async (name: Path<F>, error: FieldError) => {
    setErrors((draft) => {
      draft[name] = error;
    });
    await settle();
  };

  const clearError = async (name: Path<F>) => {
    setErrors((draft) => {
      delete draft[name];
    });
    await settle();
  };

  const resetErrors = async (keepErrors?: boolean) => {
    if (keepErrors) {
      return;
    }

    setErrors(reconcile({}));
    await settle();
  };

  const clearErrors: ClearErrors<F> = async (name) => {
    if (!name) {
      await resetErrors();
      return;
    }

    if (typeof name === "string") {
      await clearError(name);
      return;
    }

    setErrors((draft) => {
      name.forEach((fieldName) => {
        delete draft[fieldName];
      });
    });
    await settle();
  };

  return {
    errors,
    appendError,
    clearError,
    resetErrors,
    getError,
    clearErrors
  };
};
