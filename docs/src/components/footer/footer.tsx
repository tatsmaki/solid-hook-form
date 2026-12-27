import { Link } from "solid-uix";
import { paths } from "~/router";
import sx from "./footer.module.css";

export const Footer = () => {
  return (
    <footer class={sx.footer}>
      <Link href={paths()} color="secondary">
        Home
      </Link>
      <Link href={paths["get-started"]} color="secondary">
        Get started
      </Link>
      <Link href={paths.docs} color="secondary">
        Docs
      </Link>
      <Link href={paths.examples} color="secondary">
        Examples
      </Link>
      <Link href={paths.changelog} color="secondary">
        Changelog
      </Link>
      <Link href="https://github.com/tatsmaki/solid-hook-form" target="_blank" color="secondary">
        <img width={24} height={24} src="/github.svg" alt="GitHub" />
        GitHub
      </Link>
      <Link href="https://www.npmjs.com/package/solid-hook-form" target="_blank" color="secondary">
        <img width={24} height={24} src="/npm.svg" alt="npm" />
        solid-hook-form
      </Link>
    </footer>
  );
};
