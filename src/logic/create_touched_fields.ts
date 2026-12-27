import { createStore, reconcile } from "solid-js";
import type { FormValues } from "../types/form";
import type { Path } from "../types/path";
import type { TouchedStore } from "../types/touched";
import { set } from "../utils/set";
import { settle } from "../utils/settle";

export const createTouchedFields = <F extends FormValues>() => {
  const [touchedFields, setTouchedFields] = createStore<TouchedStore>({});

  const addTouched = async (name: Path<F>) => {
    setTouchedFields((draft) => {
      set(draft, name, true);
    });
    await settle();
  };

  const resetTouched = async (keepTouched?: boolean) => {
    if (keepTouched) {
      return;
    }

    setTouchedFields(reconcile({}));
    await settle();
  };

  return { touchedFields, addTouched, resetTouched };
};
