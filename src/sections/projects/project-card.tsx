import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  title: string
  description: string
  image?: string
  technologies: string[]
  demoUrl?: string
  githubUrl?: string
  stars?: number
  featured?: boolean
  className?: string
}

export function ProjectCard({
  title,
  description,
  image,
  technologies,
  demoUrl,
  githubUrl,
  stars,
  featured = false,
  className
}: ProjectCardProps) {
  return (
    <Card 
      hover 
      className={cn(
        "h-full flex flex-col",
        featured && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        className
      )}
    >
      {image && (
        <div className="aspect-video overflow-hidden rounded-t-lg bg-muted">
          <img 
            src={image} 
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      
      <CardHeader className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl">{title}</CardTitle>
          {featured && (
            <div className="flex items-center gap-1 text-primary">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-xs font-medium">Destacado</span>
            </div>
          )}
        </div>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex gap-2">
            {demoUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Demo
                </a>
              </Button>
            )}
            {githubUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="gap-2">
                  <Github className="h-3.5 w-3.5" />
                  Código
                </a>
              </Button>
            )}
          </div>
          
          {stars !== undefined && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Star className="h-3.5 w-3.5" />
              <span className="text-xs">{stars}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
