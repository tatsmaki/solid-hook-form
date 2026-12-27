import { buttonSx, cls, Link } from "solid-uix";
import { Container } from "~/components/container/container";
import { Features } from "~/components/features/features";
import { Footer } from "~/components/footer/footer";
import { paths } from "~/router";
import { Form } from "../../../playground/src/form";
import sx from "./index.module.css";

const Home = () => {
  return (
    <main>
      <Container>
        <div style={{ "min-height": "calc(100vh - 120px)" }}>
          <h1 class={sx.h1}>Solid Hook Form</h1>

          <p class={sx.description}>
            Performant, flexible and extensible forms with easy-to-use validation.
          </p>

          <div class={sx.actions}>
            <Link
              href={paths["get-started"]}
              reset
              class={cls(buttonSx.button, buttonSx.link, buttonSx.solid)}
            >
              Get started
            </Link>

            <Link
              href="#playground"
              reset
              class={cls(buttonSx.button, buttonSx.link, buttonSx.outlined)}
            >
              Playground
            </Link>
          </div>

          <Features />
        </div>

        <div id="playground">
          <h2 class={sx.h2}>
            <Link href="#playground">Live Playground</Link>
          </h2>

          <div style={{ "min-height": "676px" }}>
            <Form />
          </div>
        </div>

        <Footer />
      </Container>
    </main>
  );
};

export default Home;
