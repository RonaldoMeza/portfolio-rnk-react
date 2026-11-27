import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useLanguage } from "@/contexts/language-context"

type LanguageToggleProps = {
  className?: string
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { lang, toggleLang } = useLanguage()
  const next = lang === "en" ? "es" : "en"

  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={toggleLang}
            className={cn(
              "inline-flex h-9 items-center justify-center rounded-full bg-muted/80 px-3 text-xs font-semibold leading-none tracking-wide text-muted-foreground transition hover:bg-rnk-primary hover:text-rnk-dark hover:shadow-[0_10px_30px_-15px_rgb(var(--rnk-primary))] active:scale-95",
              className
            )}
          >
            {lang.toUpperCase()}
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="text-xs">
          Switch to {next.toUpperCase()}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
