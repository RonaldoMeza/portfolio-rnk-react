import { Github, Linkedin, Youtube } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type SocialLink = {
  icon: typeof Github
  href: string
  label: string
}

const socialLinks: SocialLink[] = [
  { icon: Github, href: "https://github.com/RonaldoMeza", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ronaldo-meza-pastrana/", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@DevRNK_0512", label: "Youtube" },
]

export function SocialLinks() {
  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex items-center gap-2">
        {socialLinks.map(({ icon: Icon, href, label }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center rounded-full bg-muted/80 p-2 text-muted-foreground transition-all duration-200 hover:bg-rnk-primary hover:text-rnk-dark hover:backdrop-blur-sm hover:shadow-[0_10px_30px_-15px_rgb(var(--rnk-primary))] active:bg-rnk-primary active:text-rnk-dark active:scale-95"
              >
                <Icon className="h-4 w-4" />
              </a>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs pb-1"> 
              {label}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
