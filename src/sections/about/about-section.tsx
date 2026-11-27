import { SectionContainer } from "@/components/shared/section-container"
import { SectionTitle } from "@/components/shared/section-title"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/card"
import { Button } from "@/components/ui/button"
import { Download, Mail, Github, Linkedin } from "lucide-react"

export function AboutSection() {
  return (
    <SectionContainer id="about" minHeight="lg">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start p-0">
        <div className="space-y-6">
          <SectionTitle 
            title="About Me"
            variant="gradient"
            align="left"
          />
          
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I am a full-stack developer with experience in creating modern and scalable web applications. 
              I am passionate about solving complex problems and transforming ideas into digital products 
              that positively impact users.
            </p>
            
            <p className="text-lg leading-relaxed text-muted-foreground">
              My focus is on writing clean, maintainable, and efficient code, following best practices 
              and design principles. I have solid knowledge in frontend and backend technologies, 
              as well as experience in designing robust software architectures.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2">
              <Download className="h-4 w-4" />
              Download CV
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Mail className="h-4 w-4" />
              Contact
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card hover className="h-full">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-1">Location</h4>
                  <p className="text-foreground">City, Country</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-1">Experience</h4>
                  <p className="text-foreground">3+ years</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-1">Availability</h4>
                  <p className="text-foreground">Open to opportunities</p>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <h4 className="font-semibold text-sm text-muted-foreground mb-3">Social Networks</h4>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Github className="h-4 w-4" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionContainer>
  )
}
