"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

const CustomAccordion = React.forwardRef(({ ...props }, ref) => (
  <AccordionPrimitive.Root ref={ref} {...props} />
));
CustomAccordion.displayName = "CustomAccordion";

const CustomAccordionItem = React.forwardRef(({ ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} {...props} />
));
CustomAccordionItem.displayName = "CustomAccordionItem";

const CustomAccordionTrigger = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        ref={ref}
        className={`flex flex-1 items-center justify-between gap-4 py-4 px-4 font-medium text-left transition-all duration-300 ease-in-out hover:bg-muted [&[data-state=open]>svg]:rotate-45 ${className || ""}`}
        {...props}
      >
        {children}
        <Plus className="h-5 w-5 shrink-0 transition-transform duration-300 ease-in-out text-muted-foreground" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
);
CustomAccordionTrigger.displayName = "CustomAccordionTrigger";

const CustomAccordionContent = React.forwardRef(
  ({ className, ...props }, ref) => (
    <AccordionPrimitive.Content
      ref={ref}
      className={`overflow-hidden text-sm px-4 py-4 transition-all duration-300 ease-in-out data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down ${className || ""}`}
      {...props}
    />
  )
);
CustomAccordionContent.displayName = "CustomAccordionContent";

export {
  CustomAccordion,
  CustomAccordionItem,
  CustomAccordionTrigger,
  CustomAccordionContent,
};
