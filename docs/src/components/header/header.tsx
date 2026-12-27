import { Link } from "solid-uix";
import { paths } from "~/router";
import sx from "./header.module.css";

export const Header = () => {
  return (
    <header class={sx.header}>
      <nav>
        <ul class={sx.links}>
          <li>
            <Link href={paths()} color="secondary">
              Home
            </Link>
          </li>
          <li>
            <Link href={paths["get-started"]} color="secondary">
              Get started
            </Link>
          </li>
          <li>
            <Link href={paths.docs} color="secondary">
              Docs
            </Link>
          </li>
          <li>
            <Link href={paths.examples} color="secondary">
              Examples
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
