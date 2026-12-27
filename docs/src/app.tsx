import { Meta, Title } from "@solidjs/meta";
import { clientOnly } from "@solidjs/web";
import { Loading } from "solid-js";
import { Header } from "./components/header/header";
import { Layout } from "./components/layout/layout";
import { Router } from "./router";
import "./app.css";

const ScrollToAnchor = clientOnly(() => import("./components/scroll/scroll"), {
  export: "ScrollToAnchor"
});

const App = () => {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid Hook Form</Title>
          <Meta
            name="description"
            content="Performant, flexible and extensible forms with easy-to-use validation."
          />
          <Meta name="keywords" content="solid, solidjs, hook, form, validation, typescript" />
          <Meta property="og:title" content="Solid Hook Form" />
          <Meta property="og:site_name" content="Solid Hook Form" />
          <Meta
            name="og:description"
            content="Performant, flexible and extensible forms with easy-to-use validation."
          />
          <Layout>
            <Header />
            <Loading>{props.children}</Loading>
          </Layout>
          <ScrollToAnchor />
        </>
      )}
    </Router>
  );
};

export default App;
