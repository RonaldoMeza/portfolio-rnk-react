import { cn } from "@/lib/utils"
import { type ReactNode } from "react"

interface CardProps {
  children: ReactNode
  className?: string
  variant?: "default" | "outline" | "ghost"
  hover?: boolean
}

const cardVariants = {
  default: "bg-card text-card-foreground shadow-lg border",
  outline: "bg-transparent border-2 border-border",
  ghost: "bg-transparent",
}

const hoverVariants = {
  true: "transition-all duration-300 hover:shadow-xl hover:scale-105",
  false: "",
}

export function Card({ 
  children, 
  className, 
  variant = "default",
  hover = false 
}: CardProps) {
  return (
    <div className={cn(
      "rounded-lg p-6",
      cardVariants[variant],
      hoverVariants[hover ? "true" : "false"],
      className
    )}>
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: ReactNode
  className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("space-y-2 mb-4", className)}>
      {children}
    </div>
  )
}

interface CardContentProps {
  children: ReactNode
  className?: string
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn("", className)}>
      {children}
    </div>
  )
}

interface CardTitleProps {
  children: ReactNode
  className?: string
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn("text-xl font-semibold leading-none tracking-tight", className)}>
      {children}
    </h3>
  )
}

interface CardDescriptionProps {
  children: ReactNode
  className?: string
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {children}
    </p>
  )
}
