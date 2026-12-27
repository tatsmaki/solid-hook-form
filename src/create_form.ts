import { createMemo, createSignal, onSettled } from "solid-js";
import { createDirtyFields } from "./logic/create_dirty_fields";
import { createErrors } from "./logic/create_errors";
import { createFields } from "./logic/create_fields";
import { createRules } from "./logic/create_rules";
import { createSubmit } from "./logic/create_submit";
import { createTouchedFields } from "./logic/create_touched_fields";
import { formatValue } from "./logic/format_value";
import { getFieldValue } from "./logic/get_value";
import { setFieldValue } from "./logic/set_value";
import { validate } from "./logic/validate";
import type { Control } from "./types/controller";
import type { FieldError, SetError } from "./types/errors";
import type {
  CreateForm,
  CreateFormArg,
  CreateFormReturn,
  FormValues,
  GetValues,
  HandleSubmit,
  SetValue,
  Trigger
} from "./types/form";
import type { Path } from "./types/path";
import type { Register } from "./types/register";
import type { Reset } from "./types/reset";
import { get } from "./utils/get";
import { getResolverFields } from "./utils/resolver";
import { set } from "./utils/set";
import { settle } from "./utils/settle";

export const createForm: CreateForm = <F extends FormValues>(
  arg: CreateFormArg<F>
): CreateFormReturn<F> => {
  const { defaultValues, mode = "onChange", shouldFocusError = true, resolver } = arg;

  const { fields, getField, setField, focusField, removeField } = createFields();
  const { rules, addRule, getRule, removeRule } = createRules<F>();
  const [values, setValues] = createSignal<F>(
    // biome-ignore lint/complexity/noBannedTypes: match createSignal signature
    structuredClone(defaultValues) as Exclude<F, Function>
  );
  const { errors, appendError, clearError, resetErrors, clearErrors, getError } = createErrors<F>();
  const { touchedFields, addTouched, resetTouched } = createTouchedFields<F>();
  const { dirtyFields, isDirty, checkDirty, resetDirty } = createDirtyFields<F>(defaultValues);
  const { isSubmitted, submitCount, logSubmit, resetSubmit } = createSubmit();

  const isValid = createMemo(() => {
    return !Object.keys(errors).length;
  });

  const isTouched = (name: Path<F>) => {
    return get(touchedFields, name);
  };

  const setError: SetError<F> = async (name, error, options) => {
    const field = getField(name);

    if (field) {
      error.ref = field;
    }

    await appendError(name, error);

    if (options?.shouldFocus) {
      focusField(name);
    }
  };

  const renderError = async (name: Path<F>, error?: FieldError) => {
    if (error) {
      await setError(name, error);
      return;
    }

    await clearError(name);
  };

  const runSchema = async (names: Path<F>[]) => {
    if (!resolver) {
      return;
    }

    await settle();
    const result = await resolver(values() || {}, null, {
      fields: getResolverFields(fields),
      shouldUseNativeValidation: false
    });

    for (const name of names) {
      const error = get(result.errors, name);

      await renderError(name, error);
    }
  };

  const validateField = async (name: Path<F>) => {
    if (resolver) {
      await runSchema([name]);

      return;
    }

    await settle();
    const rule = getRule(name);
    const error = validate(values(), name, rule);

    await renderError(name, error);
  };

  const validateAllFields = async () => {
    if (resolver) {
      await runSchema(Object.keys(fields) as Path<F>[]);

      return;
    }

    await Promise.all(Object.keys(rules).map((key) => validateField(key as Path<F>)));
  };

  const focusFirstError = () => {
    const names = Object.keys(fields) as Path<F>[];

    for (const name of names) {
      const error = getError(name);

      if (error) {
        error.ref?.focus();
        break;
      }
    }
  };

  const onFieldChange = async (event: Event | unknown, name: Path<F>) => {
    const fieldValue = getFieldValue(event);
    const value = formatValue(fieldValue, getRule(name));

    setValues((prev) => {
      const newState = { ...prev };

      set(newState, name, value);

      return newState;
    });
    await settle();

    await checkDirty(name, value);
  };

  const register: Register<F> = (name, options = {}) => {
    addRule(name, options);

    onSettled(() => {
      return () => {
        removeRule(name);
        removeField(name);
        clearError(name);
      };
    });

    return {
      name,
      onInput(event) {
        onFieldChange(event, name);

        if (mode === "onChange" || (mode === "onTouched" && isTouched(name))) {
          validateField(name);
        }
      },
      onChange(event) {
        onFieldChange(event, name);

        if (mode === "onChange" || (mode === "onTouched" && isTouched(name))) {
          validateField(name);
        }
      },
      onBlur(event) {
        onFieldChange(event, name);

        if (mode === "onBlur" || (mode === "onTouched" && !isTouched(name))) {
          validateField(name);
        }

        addTouched(name);
      },
      ref(element) {
        if (!element) {
          return;
        }

        const field = getField(name);

        if (field !== element) {
          setField(name, element);
        }

        setFieldValue(element, get(values(), name));
      }
    };
  };

  const control: Control<F> = {
    values,
    errors,
    register
  };

  const getValues: GetValues<F> = (name?: Path<F>) => {
    if (name) {
      return get(values(), name);
    }

    return values();
  };

  const setValue: SetValue<F> = async (name, value, options = {}) => {
    setValues((prev) => {
      const newValues = { ...prev };

      set(newValues, name, value);

      return newValues;
    });
    await settle();

    const field = getField(name);

    setFieldValue(field, value);

    if (options.shouldValidate) {
      await validateField(name);
    }

    if (options.shouldDirty) {
      await checkDirty(name, value);
    }

    if (options.shouldTouch) {
      await addTouched(name);
    }
  };

  const handleSubmit: HandleSubmit<F> = (onSubmit, onError) => {
    return async (event) => {
      event.preventDefault();
      logSubmit();
      await validateAllFields();

      if (isValid()) {
        onSubmit(getValues());
        return;
      }

      onError?.(errors);

      if (shouldFocusError) {
        focusFirstError();
      }
    };
  };

  const reset: Reset<F> = async (values, options = {}) => {
    resetSubmit(options.keepIsSubmitted, options.keepSubmitCount);
    await Promise.all([
      resetErrors(options.keepErrors),
      resetTouched(options.keepTouched),
      resetDirty(options.keepDirty)
    ]);

    if (options.keepValues) {
      return;
    }

    const newValues = values ? values : structuredClone(defaultValues);

    // biome-ignore lint/complexity/noBannedTypes: match createSignal signature
    setValues(() => newValues as Exclude<F, Function>);
    Object.entries(fields).forEach(([name, field]) => {
      setFieldValue(field, get(newValues, name));
    });
    await settle();
  };

  const trigger: Trigger<F> = async (name) => {
    if (!name) {
      await validateAllFields();
      return;
    }

    if (typeof name === "string") {
      await validateField(name);
      return;
    }

    await Promise.all(name.map(validateField));
  };

  return {
    control,
    formState: {
      errors,
      isValid,
      isDirty,
      touchedFields,
      dirtyFields,
      isSubmitted,
      submitCount
    },
    values,
    errors,
    register,
    getValues,
    setValue,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    trigger
  };
};
