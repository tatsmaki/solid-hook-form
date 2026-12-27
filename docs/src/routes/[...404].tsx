import { defineFileRoute } from "@solidjs/router/fs";
import { httpStatus } from "@solidjs/web";
import { Container } from "~/components/container/container";

export const route = defineFileRoute("/*404");

const NotFound = () => {
  httpStatus(404);

  return (
    <main>
      <Container>
        <h1 style={{ "text-align": "center", "margin-top": "20vh" }}>Page Not Found</h1>
      </Container>
    </main>
  );
};

export default NotFound;
