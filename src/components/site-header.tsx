import { ShineBorder } from "@/components/ui/shine-border"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { NavLinks, navLinks } from "@/components/nav-links"
import { SocialLinks } from "@/components/social-links"
import { LogoThemeToggle } from "@/components/logo-theme-toggle"

export function SiteHeader() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState("")

    useEffect(() => {
        const handleScroll = () => {
            const sections = navLinks.map(link => link.href.replace("#", ""))
            const scrollPosition = window.scrollY + 100

            for (const section of sections) {
                const element = document.getElementById(section)
                if (element) {
                    const { offsetTop, offsetHeight } = element
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section)
                        break
                    }
                }
            }
        }

        handleScroll()
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="fixed left-0 right-0 z-50 px-4 py-4"
        >
            <div className="mx-auto max-w-5xl">
                <div className="relative rounded-full">
                    <div className="flex items-center justify-between gap-3 rounded-full bg-card/85 px-4 py-3 shadow-[0_8px_20px_-12px_rgb(var(--rnk-primary))] backdrop-blur">
                        <SocialLinks />

                        <div className="flex items-center gap-2">
                            <div className="hidden md:flex items-center gap-3">
                                <NavLinks />
                            </div>

                            <div className="flex items-center gap-2 md:hidden">
                                <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
                                    <DropdownMenuTrigger asChild>
                                        <button
                                            type="button"
                                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                                            aria-expanded={menuOpen}
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted/80 p-2 text-muted-foreground transition-all duration-200 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm hover:shadow-[0_10px_30px_-15px_rgb(var(--rnk-primary))] active:bg-rnk-primary active:text-rnk-dark active:scale-95"
                                        >
                                            {menuOpen ? (
                                                <X className="h-4 w-4" />
                                            ) : (
                                                <Menu className="h-4 w-4" />
                                            )}
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-48">
                                        {navLinks.map((item) => {
                                            const sectionId = item.href.replace("#", "")
                                            const isActive = activeSection === sectionId
                                            
                                            return (
                                                <DropdownMenuItem
                                                    key={item.href}
                                                    asChild
                                                    onSelect={() => setMenuOpen(false)}
                                                    className={`transition-colors duration-200 ${
                                                        isActive 
                                                            ? "bg-rnk-primary text-rnk-dark" 
                                                            : ""
                                                    }`}
                                                >
                                                    <a href={item.href}>{item.label.en}</a>
                                                </DropdownMenuItem>
                                            )
                                        })}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>

                    <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                        <LogoThemeToggle />
                    </div>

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
        </motion.header>
    )
}
