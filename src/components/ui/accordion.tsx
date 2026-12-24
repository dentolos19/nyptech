import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

function Accordion({ children }: { children: ReactNode }) {
  return (
    <AccordionPrimitive.Root className="divide-y divide-border border-t border-b border-border">
      {children}
    </AccordionPrimitive.Root>
  );
}

function AccordionItem({ question, children, value }: { question: ReactNode; children: ReactNode; value: string }) {
  return (
    <AccordionPrimitive.Item value={value} className="group">
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-md py-5 text-left text-base font-medium text-foreground transition-colors hover:text-brand-strong focus-visible:text-brand-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand [&[data-panel-open]]:text-brand-strong [&[data-panel-open]_svg]:rotate-45">
          {question}
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-strong">
            <Plus className="size-4 transition-transform duration-300" />
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Panel className="faq-panel">
        <p className="max-w-2xl pt-0.5 pr-10 pb-5 text-[15px] leading-relaxed text-muted-foreground">{children}</p>
      </AccordionPrimitive.Panel>
    </AccordionPrimitive.Item>
  );
}

export { Accordion, AccordionItem };
