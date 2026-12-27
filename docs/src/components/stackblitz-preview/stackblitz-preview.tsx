import type { StackBlitzPreviewProps } from "./stackblitz-preview.types";

export const StackBlitzPreview = (props: StackBlitzPreviewProps) => {
  return (
    <div
      style={{
        margin: "2rem 0",
        border: "none",
        overflow: "hidden"
      }}
    >
      <iframe
        src={`${props.src}&embed=1&view=preview&hideExplorer=1&hideNavigation=1&corp=1`}
        title={`StackBlitz - ${props.title}`}
        allow="cross-origin-isolated"
        style={{
          width: "100%",
          height: props.height ?? "450px",
          border: "none"
        }}
        loading="lazy"
      />
    </div>
  );
};
