import type { JSX } from "@solidjs/web";

export type StackBlitzPreviewProps = JSX.IframeHTMLAttributes<HTMLIFrameElement> & {
  src: string;
  title: string;
  height?: string;
};
