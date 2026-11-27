import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"

const sectionTitleVariants = cva(
  "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
  {
    variants: {
      variant: {
        default: "text-foreground",
        gradient: "bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent",
        accent: "text-primary",
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
    },
    defaultVariants: {
      variant: "default",
      align: "left",
    },
  }
)

const sectionSubtitleVariants = cva(
  "mt-4 text-lg text-muted-foreground max-w-[700px]",
  {
    variants: {
      align: {
        left: "text-left",
        center: "text-center mx-auto",
        right: "text-right ml-auto",
      },
    },
    defaultVariants: {
      align: "left",
    },
  }
)

interface SectionTitleProps extends VariantProps<typeof sectionTitleVariants> {
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ 
  title, 
  subtitle, 
  variant, 
  align, 
  className 
}: SectionTitleProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h2 className={cn(sectionTitleVariants({ variant, align }))}>
        {title}
      </h2>
      {subtitle && (
        <p className={sectionSubtitleVariants({ align })}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
