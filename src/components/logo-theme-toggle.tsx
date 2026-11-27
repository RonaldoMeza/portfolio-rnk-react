import { ShineBorder } from "@/components/ui/shine-border"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import logo from "@/assets/logo.png"
import { useCallback, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"

type LogoThemeToggleProps = {
  className?: string
}

export function LogoThemeToggle({ className }: LogoThemeToggleProps) {
  const [isDark, setIsDark] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = useCallback(async () => {
    if (!buttonRef.current) return

    await document.startViewTransition(() => {
      flushSync(() => {
        const newTheme = !isDark
        setIsDark(newTheme)
        document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", newTheme ? "dark" : "light")
      })
    }).ready

    const { top, left, width, height } =
      buttonRef.current.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const maxRadius = Math.hypot(
      Math.max(left, window.innerWidth - left),
      Math.max(top, window.innerHeight - top)
    )

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 400,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    )
  }, [isDark])

  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            ref={buttonRef}
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={cn(
              "relative flex h-16 w-16 items-center justify-center rounded-full bg-card/90 shadow-[0_18px_40px_-22px_rgb(var(--rnk-primary))] backdrop-blur transition-all duration-300 hover:scale-105 active:scale-95",
              className
            )}
          >
            <div className="pointer-events-none absolute inset-0 rounded-full [mask-image:linear-gradient(to_bottom,#fff_0_16%,transparent_16%_84%,#fff_84%_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#fff_0_16%,transparent_16%_84%,#fff_84%_100%)]">
              <div className="relative size-full rounded-full">
                <ShineBorder
                  borderWidth={2}
                  duration={12}
                  shineColor={[
                    "rgb(var(--rnk-primary) / 0.9)",
                    "rgb(var(--rnk-secondary) / 0.8)",
                    "rgb(var(--rnk-tertiary) / 0.7)",
                  ]}
                  className="rounded-full"
                />
              </div>
            </div>
            <img
              src={logo}
              alt="Logo"
              className="h-8 w-auto transition duration-300 hover:drop-shadow-[1px_1px_5px_rgb(var(--rnk-primary))]"
            />
            <span className="sr-only">Toggle theme</span>
          </button>
        </TooltipTrigger>
      </Tooltip>
    </TooltipProvider>
  )
}
