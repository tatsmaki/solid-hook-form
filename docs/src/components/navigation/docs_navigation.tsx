import { Link } from "solid-uix";
import { Navigation } from "~/components/navigation/navigation";
import { paths } from "~/router";

export const DocsNavigation = () => {
  return (
    <Navigation>
      <div>
        <Link href={paths.docs["create-form"]} color="secondary">
          createForm
        </Link>
        <ul>
          <li>
            <Link href={paths.docs["create-form"].register} color="secondary">
              register
            </Link>
          </li>
          <li>
            <Link href={paths.docs["create-form"]["form-state"]} color="secondary">
              formState
            </Link>
          </li>
          <li style={{ opacity: 0.5 }}>values</li>
          <li style={{ opacity: 0.5 }}>errors</li>
          <li>
            <Link href={paths.docs["create-form"].submit} color="secondary">
              handleSubmit
            </Link>
          </li>
          <li>
            <Link href={paths.docs["create-form"].reset} color="secondary">
              reset
            </Link>
          </li>
          <li>
            <Link href={paths.docs["create-form"]["set-error"]} color="secondary">
              setError
            </Link>
          </li>
          <li>
            <Link href={paths.docs["create-form"]["clear-errors"]} color="secondary">
              clearErrors
            </Link>
          </li>
          <li>
            <Link href={paths.docs["create-form"]["set-value"]} color="secondary">
              setValue
            </Link>
          </li>
          <li style={{ opacity: 0.5 }}>getValues</li>
          <li>
            <Link href={paths.docs["create-form"].trigger} color="secondary">
              trigger
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <Link href={paths.docs["use-controller"]} color="secondary">
          useController
        </Link>
        <ul>
          <li>
            <Link href={paths.docs["use-controller"].controller} color="secondary">
              Controller
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <Link href={paths.docs["form-context"]} color="secondary">
          useFormContext
        </Link>
        <ul>
          <li>
            <Link href={paths.docs["form-context"].provider} color="secondary">
              FormProvider
            </Link>
          </li>
        </ul>
      </div>
    </Navigation>
  );
};
