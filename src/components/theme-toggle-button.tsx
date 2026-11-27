import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type ThemeToggleButtonProps = {
  className?: string
}

export function ThemeToggleButton({ className }: ThemeToggleButtonProps) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <AnimatedThemeToggler
              aria-label="Toggle theme"
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted/80 p-2 text-muted-foreground transition hover:bg-rnk-primary hover:text-rnk-dark hover:shadow-[0_10px_30px_-15px_rgb(var(--rnk-primary))] active:scale-95 [&>svg]:h-4 [&>svg]:w-4",
                className
              )}
            />
          </div>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="text-xs">
          Toggle theme
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
