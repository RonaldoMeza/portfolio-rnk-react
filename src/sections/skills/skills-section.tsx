import { SectionContainer } from "@/components/shared/section-container"
import { SectionTitle } from "@/components/shared/section-title"
import { SkillCard } from "./skill-card"
import { 
  Database, 
  Palette, 
  Smartphone, 
  Cloud
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: <Palette className="h-6 w-6 text-primary" />,
    skills: [
      { name: "React", level: 5, description: "Components, hooks, context API" },
      { name: "TypeScript", level: 4, description: "Strong typing, interfaces, generics" },
      { name: "Tailwind CSS", level: 5, description: "Design system, responsive design" },
      { name: "Next.js", level: 4, description: "SSR, SSG, API routes" },
    ]
  },
  {
    title: "Backend",
    icon: <Database className="h-6 w-6 text-primary" />,
    skills: [
      { name: "Node.js", level: 4, description: "Express, REST APIs, middleware" },
      { name: "Python", level: 4, description: "FastAPI, Django, data processing" },
      { name: "PostgreSQL", level: 4, description: "Complex queries, optimization" },
      { name: "MongoDB", level: 3, description: "NoSQL, aggregations, schemas" },
    ]
  },
  {
    title: "DevOps & Tools",
    icon: <Cloud className="h-6 w-6 text-primary" />,
    skills: [
      { name: "Git", level: 5, description: "Branching, merge strategies, CI/CD" },
      { name: "Docker", level: 3, description: "Containers, Docker Compose" },
      { name: "AWS", level: 3, description: "EC2, S3, Lambda, CloudFormation" },
      { name: "Testing", level: 4, description: "Unit tests, integration tests, E2E" },
    ]
  },
  {
    title: "Mobile & Other",
    icon: <Smartphone className="h-6 w-6 text-primary" />,
    skills: [
      { name: "React Native", level: 3, description: "Components, navigation, state management" },
      { name: "Figma", level: 4, description: "UI design, prototyping, design systems" },
      { name: "GraphQL", level: 3, description: "Schemas, resolvers, Apollo Client" },
      { name: "WebSocket", level: 3, description: "Real-time communication, Socket.io" },
    ]
  }
]

export function SkillsSection() {
  return (
    <SectionContainer id="skills" minHeight="lg">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <SectionTitle 
            title="Skills & Technologies"
            subtitle="Set of technologies and tools I master to create complete and modern solutions"
            variant="gradient"
            align="center"
          />
        </div>
        
        <div className="grid gap-8 lg:grid-cols-2">
          {skillCategories.map((category) => (
            <div key={category.title} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <SkillCard
                    key={skill.name}
                    title={skill.name}
                    level={skill.level}
                    description={skill.description}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center pt-8 border-t">
          <p className="text-muted-foreground mb-4">
            Always learning new technologies and improving my existing skills
          </p>
          <div className="flex justify-center gap-4 text-sm text-muted-foreground">
            <span>📚 Continuous learning</span>
            <span>🚀 Constant innovation</span>
            <span>💡 Problem solving</span>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
