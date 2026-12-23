import { Link } from "@tanstack/react-router";

import { buttonVariants } from "#/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "#/components/ui/empty";

export default function NotFound() {
  return (
    <main className={"flex min-h-dvh items-center justify-center"}>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>
            <h1>Page Not Found</h1>
          </EmptyTitle>
          <EmptyDescription>The page you are looking for does not exist.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link to={"/"} className={buttonVariants({ size: "lg" })}>
            Home
          </Link>
        </EmptyContent>
      </Empty>
    </main>
  );
}
