import { useEffect, useState } from "react"

export type NavLink = {
  label: { en: string; es: string }
  href: string
}

export const navLinks: NavLink[] = [
  { label: { en: "About", es: "Sobre mí" }, href: "#about" },
  { label: { en: "Projects", es: "Proyectos" }, href: "#projects" },
  { label: { en: "Skills", es: "Habilidades" }, href: "#skills" },
  { label: { en: "Contact", es: "Contacto" }, href: "#contact" },
]

export function NavLinks() {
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
    <nav className="hidden md:flex items-center gap-2">
      {navLinks.map((item) => {
        const sectionId = item.href.replace("#", "")
        const isActive = activeSection === sectionId
        
        return (
          <a
            key={item.href}
            href={item.href}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-all duration-200 hover:bg-white/10 hover:text-rnk-primary hover:backdrop-blur-sm ${
              isActive 
                ? "text-rnk-primary" 
                : "text-muted-foreground"
            }`}
          >
            {item.label.en}
          </a>
        )
      })}
    </nav>
  )
}
