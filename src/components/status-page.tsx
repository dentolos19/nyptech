import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Brand } from "#/components/brand";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "#/components/ui/empty";

/** A full-page message, such as an error, with the club's name above it and actions below. */
export function StatusPage({
  children,
  description,
  title,
}: {
  children: ReactNode;
  description: string;
  title: string;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-6">
        <div className="mx-auto flex h-16 max-w-6xl items-center">
          <Link to="/" className="flex min-h-11 items-center">
            <Brand />
          </Link>
        </div>
      </header>
      <main className="flex flex-1 pb-16">
        <Empty className="gap-7 px-6">
          <EmptyHeader className="gap-4">
            <EmptyTitle className="font-serif text-4xl md:text-5xl">
              <h1>{title}</h1>
            </EmptyTitle>
            <EmptyDescription className="text-base">{description}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex flex-wrap justify-center gap-3">{children}</div>
          </EmptyContent>
        </Empty>
      </main>
    </div>
  );
}
