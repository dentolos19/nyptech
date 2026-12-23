import { type ErrorComponentProps, Link, useRouter } from "@tanstack/react-router";

import { StatusPage } from "#/components/status-page";
import { Button, buttonVariants } from "#/components/ui/button";

export default function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <StatusPage
      title={"Something Went Wrong"}
      description={"This page failed to load. Try again, or return to the home page."}
    >
      <Button
        size={"lg"}
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try Again
      </Button>
      <Link to={"/"} className={buttonVariants({ size: "lg", variant: "outline" })}>
        Back to Home
      </Link>
    </StatusPage>
  );
}
