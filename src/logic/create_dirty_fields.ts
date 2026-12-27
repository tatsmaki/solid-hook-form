import { createMemo, createSignal, createStore, reconcile } from "solid-js";
import type { DirtyStore } from "../types/dirty";
import type { FormValues } from "../types/form";
import type { Path } from "../types/path";
import { get } from "../utils/get";
import { set } from "../utils/set";
import { settle } from "../utils/settle";

export const createDirtyFields = <F extends FormValues>(defaultValues: F) => {
  const [dirtyFields, setDirtyFields] = createStore<DirtyStore>({});
  const [dirtyCount, setDirtyCount] = createSignal(0);

  const isDirty = createMemo(() => dirtyCount() > 0);

  // biome-ignore lint/suspicious/noExplicitAny: value can be any
  const checkDirty = async (name: Path<F>, value: any) => {
    const defaultValue = get(defaultValues, name);
    const nextDirty = value !== defaultValue;
    const prevDirty = Boolean(get(dirtyFields, name));

    if (prevDirty === nextDirty) {
      return;
    }

    setDirtyCount((count) => count + (nextDirty ? 1 : -1));
    setDirtyFields((draft) => {
      set(draft, name, nextDirty);
    });
    await settle();
  };

  const resetDirty = async (keepDirty?: boolean) => {
    if (keepDirty) {
      return;
    }

    setDirtyCount(0);
    setDirtyFields(reconcile({}));
    await settle();
  };

  return { dirtyFields, isDirty, checkDirty, resetDirty };
};
