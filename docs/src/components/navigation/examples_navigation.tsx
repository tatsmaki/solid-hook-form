import { Link } from "solid-uix";
import { Navigation } from "~/components/navigation/navigation";
import { paths } from "~/router";

export const ExamplesNavigation = () => {
  return (
    <Navigation>
      <Link href={paths.examples.validation} color="secondary">
        Validation
      </Link>

      <Link href={paths.examples.zod} color="secondary">
        Zod
      </Link>

      <Link href={paths.examples.yup} color="secondary">
        Yup
      </Link>

      <Link href={paths.examples["async-validation"]} color="secondary">
        Async Validation
      </Link>

      <Link href={paths.examples["multistep-form"]} color="secondary">
        Multi-Step Form
      </Link>

      <Link href={paths.examples["nested-values"]} color="secondary">
        Nested Values
      </Link>

      <Link href={paths.examples["file-upload"]} color="secondary">
        File Upload
      </Link>
    </Navigation>
  );
};
