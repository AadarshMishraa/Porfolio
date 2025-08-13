import { motion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import meta from '@/content/meta.json'

export default function ContactSection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-t from-background via-card/20 to-background">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to collaborate on your next project or discuss opportunities? 
            I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="glass-surface max-w-md mx-auto mb-8">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href={`mailto:${meta.email}`}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {meta.email}
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-3">
                <MapPin className="w-5 h-5 text-secondary" />
                <span className="text-muted-foreground">
                  {meta.location}
                </span>
              </div>
            </CardContent>
          </Card>

          <Button 
            size="lg" 
            className="glass-button hover-glow glow-primary"
            asChild
          >
            <a href={`mailto:${meta.email}`}>
              Get in Touch
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}