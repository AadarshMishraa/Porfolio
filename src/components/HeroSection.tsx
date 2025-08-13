import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import Scene3D from './Scene3D'
import { Button } from '@/components/ui/button'
import meta from '@/content/meta.json'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Scene3D />
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/40 z-10" />
      
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-hero mb-6">
            {meta.name}
          </h1>
          
          <p className="text-subtitle mb-4">
            {meta.role}
          </p>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          I’m Aadarsh Mishra — a full-stack developer and AI enthusiast who turns complex ideas into elegant, functional solutions. 
          Skilled in Python, Java, React, and deep learning, I’ve built everything from Wi-Fi optimization tools to immersive 3D experiences. 
          Always learning, always building, always pushing boundaries.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Button 
            variant="default" 
            size="lg" 
            className="glass-button hover-glow"
            asChild
          >
            <a href={`mailto:${meta.email}`}>
              <Mail className="w-5 h-5 mr-2" />
              Get in touch
            </a>
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="glass-button"
            asChild
          >
            <a href={meta.resumeUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-5 h-5 mr-2" />
              Resume
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center gap-6"
        >
          <a 
            href={meta.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass-surface rounded-full hover-lift hover-glow transition-all duration-300"
          >
            <Github className="w-6 h-6" />
          </a>
          
          <a 
            href={meta.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass-surface rounded-full hover-lift hover-glow transition-all duration-300"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          
          <a 
            href={meta.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass-surface rounded-full hover-lift hover-glow transition-all duration-300"
          >
            <ExternalLink className="w-6 h-6" />
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}