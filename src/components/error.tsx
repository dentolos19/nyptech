import { type ErrorComponentProps, Link, useRouter } from "@tanstack/react-router";

import { Button, buttonVariants } from "#/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "#/components/ui/empty";

export default function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <main className={"flex min-h-dvh items-center justify-center"}>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>
            <h1>Something Went Wrong</h1>
          </EmptyTitle>
          <EmptyDescription>This page failed to load. Try again, or return to the home page.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className={"flex gap-3"}>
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
              Home
            </Link>
          </div>
        </EmptyContent>
      </Empty>
    </main>
  );
}
