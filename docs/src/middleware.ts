import type { StartMiddleware } from "@solidjs/vite-plugin";

const middleware: StartMiddleware = async (_event, next) => {
  const response = await next();

  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Embedder-Policy", "credentialless");

  return response;
};

export default middleware;
