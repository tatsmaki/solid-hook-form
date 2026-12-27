import type { JSX } from "@solidjs/web";
import { render as solidRender } from "@solidjs/web";
import { page } from "vitest/browser";

const mounted: Array<() => void> = [];

afterEach(() => {
  while (mounted.length) {
    mounted.pop()?.();
  }
});

export const render = (ui: () => JSX.Element) => {
  const container = document.createElement("div");

  document.body.append(container);

  const dispose = solidRender(ui, container);

  mounted.push(() => {
    try {
      dispose();
    } finally {
      container.remove();
    }
  });

  return page;
};
