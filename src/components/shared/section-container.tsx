import { cn } from "@/lib/utils"
import { type ReactNode } from "react"

interface SectionContainerProps {
  id: string
  children: ReactNode
  className?: string
  minHeight?: "sm" | "md" | "lg" | "xl"
  withPadding?: boolean
}

const minHeightClasses = {
  sm: "min-h-[40vh]",
  md: "min-h-[60vh]", 
  lg: "min-h-[80vh]",
  xl: "min-h-screen",
}

const paddingClasses = {
  true: "py-16 lg:py-24",
  false: "",
}

export function SectionContainer({ 
  id, 
  children, 
  className,
  minHeight = "md",
  withPadding = true
}: SectionContainerProps) {
  return (
    <section 
      id={id}
      className={cn(
        "relative w-full",
        minHeightClasses[minHeight],
        paddingClasses[withPadding ? "true" : "false"],
        className
      )}
    >
      <div className="container mx-auto px-2 max-w-5xl">
        {children}
      </div>
    </section>
  )
}
