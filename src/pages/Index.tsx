import { useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import ProjectsSection from '@/components/ProjectsSection'
import ExperienceSection from '@/components/ExperienceSection'
import SkillsSection from '@/components/SkillsSection'
import ContactSection from '@/components/ContactSection'
import meta from '@/content/meta.json'

const Index = () => {
  useEffect(() => {
    // Set document title and meta description for SEO
    document.title = `${meta.name} - ${meta.role}`
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        `${meta.name} is a ${meta.role} based in ${meta.location}. Explore my portfolio featuring innovative projects in full-stack development, optimization, and modern web technologies.`
      )
    }

    // Add structured data for better SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": meta.name,
      "jobTitle": meta.role,
      "email": meta.email,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": meta.location
      },
      "url": window.location.href,
      "sameAs": [
        meta.links.github,
        meta.links.linkedin,
        meta.links.leetcode
      ]
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(structuredData)
    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}

export default Index
