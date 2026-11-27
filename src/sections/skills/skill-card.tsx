import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/card"
import { cn } from "@/lib/utils"
import { type ReactNode } from "react"

interface SkillCardProps {
  title: string
  icon?: ReactNode
  level: number
  maxLevel?: number
  description?: string
  className?: string
}

export function SkillCard({ 
  title, 
  icon, 
  level, 
  maxLevel = 5,
  description,
  className 
}: SkillCardProps) {
  const percentage = (level / maxLevel) * 100

  return (
    <Card hover className={cn("h-full", className)}>
      <CardHeader className="text-center">
        {icon && (
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            {icon}
          </div>
        )}
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Nivel</span>
            <span className="font-medium">{level}/{maxLevel}</span>
          </div>
          
          <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
