import * as React from "react"
import { cn } from "cn"

import { Card } from "@/components/ui/card"

type DropzoneProps = React.ComponentProps<"div"> & {
  isDragging?: boolean
  isDisabled?: boolean
}

function Dropzone({
  className,
  isDragging = false,
  isDisabled = false,
  children,
  ...props
}: DropzoneProps) {
  return (
    <Card
      data-slot="dropzone"
      data-dragging={isDragging ? "true" : "false"}
      aria-disabled={isDisabled}
      className={cn(
        "border border-dashed border-border bg-muted/30 text-center transition-colors",
        isDragging && "border-ring bg-accent",
        isDisabled && "pointer-events-none opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </Card>
  )
}

export { Dropzone }
