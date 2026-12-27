import { HydrationScript } from "@solidjs/web";
import type { ParentProps } from "solid-js";
import stylesheet from "solid-uix/dist/main.css?url";

const interLatin =
  "https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2";
const interStylesheet =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";

export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preload" href={stylesheet} as="style" />
        <link rel="stylesheet" href={stylesheet} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link rel="preload" href={interLatin} as="font" type="font/woff2" crossorigin="anonymous" />
        <link rel="preload" href={interStylesheet} as="style" />
        <link rel="stylesheet" href={interStylesheet} />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
