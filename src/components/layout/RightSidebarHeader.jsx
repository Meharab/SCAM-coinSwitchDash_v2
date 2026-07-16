import { ArrowLeft, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export function RightSidebarHeader({ title, onClose, children = null }) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b px-5 py-3 md:p-4">
      <h2 className="truncate text-xl font-medium text-neutral-900">{title}</h2>

      <div className="flex shrink-0 items-center gap-2">
        {children}
        <Button type="button" variant="outline" size="icon" onClick={onClose}>
          <X className="size-4" />
        </Button>
      </div>
    </div>
  );
}

export function RightSidebarBackHeader({ title, onBack, children = null }) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b px-5 py-3 md:p-4">
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="icon" onClick={onBack}>
          <ArrowLeft className="size-4" />
        </Button>
        <h2 className="text-xl font-medium text-neutral-900">{title}</h2>
      </div>

      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  );
}
