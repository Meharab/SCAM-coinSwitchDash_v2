"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  buildProductUpdateTagList,
  getProductUpdateTagBadgeClass,
  getProductUpdateTagLabel,
} from "@/lib/product-updates";

export default function ProductUpdateBadges({
  tags = [],
  isNew = false,
  isImproved = false,
  className,
}) {
  const normalizedTags = buildProductUpdateTagList({
    tags,
    isNew,
    isImproved,
  });


  if (!normalizedTags.length) {
    return null;
  }

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {normalizedTags.map((tag) => (
        <Badge
          key={tag}
          className={cn(
            "capitalize border-0 ring-1",
            getProductUpdateTagBadgeClass(tag),
          )}
        >
          {getProductUpdateTagLabel(tag)}
        </Badge>
      ))}
    </div>
  );
}
