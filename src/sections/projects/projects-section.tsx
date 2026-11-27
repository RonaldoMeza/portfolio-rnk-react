import { SectionContainer } from "@/components/shared/section-container"
import { SectionTitle } from "@/components/shared/section-title"
import { ProjectCard } from "./project-card"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

const projects = [
  {
    title: "E-commerce Platform",
    description: "Complete e-commerce platform with shopping cart, integrated payment gateway and admin panel. Developed with React, Node.js and MongoDB.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com/example/ecommerce",
    stars: 245,
    featured: true
  },
  {
    title: "Task Management App",
    description: "Task management application with drag & drop, real-time notifications and team collaboration. Implemented with Next.js and WebSocket.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"],
    demoUrl: "https://tasks.example.com",
    githubUrl: "https://github.com/example/task-manager",
    stars: 189
  },
  {
    title: "Weather Dashboard",
    description: "Interactive weather dashboard with detailed forecasts, interactive maps and personalized alerts. Uses modern weather APIs.",
    technologies: ["Vue.js", "Chart.js", "OpenWeather API", "Geolocation API"],
    demoUrl: "https://weather.example.com",
    githubUrl: "https://github.com/example/weather-dashboard",
    stars: 156
  },
  {
    title: "Social Media Analytics",
    description: "Social media analytics tool with real-time metrics, customizable reports and advanced data visualization.",
    technologies: ["React", "D3.js", "Express", "Redis", "Docker"],
    demoUrl: "https://analytics.example.com",
    githubUrl: "https://github.com/example/social-analytics",
    stars: 312
  },
  {
    title: "AI Chatbot",
    description: "Intelligent chatbot with natural language processing, machine learning and contextual response capability.",
    technologies: ["Python", "TensorFlow", "FastAPI", "React", "WebSocket"],
    demoUrl: "https://chatbot.example.com",
    githubUrl: "https://github.com/example/ai-chatbot",
    stars: 428,
    featured: true
  },
  {
    title: "Portfolio Generator",
    description: "Dynamic portfolio generator with customizable templates, SEO optimized and automatic deployment.",
    technologies: ["Next.js", "MDX", "Vercel", "Framer Motion", "TypeScript"],
    demoUrl: "https://portfolio-builder.example.com",
    githubUrl: "https://github.com/example/portfolio-generator",
    stars: 267
  }
]

export function ProjectsSection() {
  return (
    <SectionContainer id="projects" minHeight="lg">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <SectionTitle 
            title="Featured Projects"
            subtitle="Explore my latest work and the technologies I use to create innovative solutions"
            variant="gradient"
            align="center"
          />
          
          <div className="flex justify-center">
            <Button variant="outline" className="gap-2">
              <Github className="h-4 w-4" />
              View all on GitHub
            </Button>
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={`${project.title}-${index}`}
              {...project}
            />
          ))}
        </div>
        
        <div className="text-center pt-8">
          <p className="text-muted-foreground mb-4">
            Have a project in mind? I'd love to help you make it a reality.
          </p>
          <Button size="lg">
            Let's talk about your project
          </Button>
        </div>
      </div>
    </SectionContainer>
  )
}
