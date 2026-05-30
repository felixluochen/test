<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import ParticleBackground from './components/ParticleBackground.vue'
import AppHeader from './components/layout/AppHeader.vue'
import HeroSection from './components/sections/HeroSection.vue'
import SkillMatrix from './components/sections/SkillMatrix.vue'
import ProjectSection from './components/sections/ProjectSection.vue'
import TimelineSection from './components/sections/TimelineSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import { profile } from './data/profile'

let observer: IntersectionObserver | null = null

function scrollTo(id: string) {
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.pageYOffset - 72
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

function observeElements() {
  const selector = '.reveal, .reveal-scale, .reveal-left, .reveal-right'
  const elements = document.querySelectorAll<HTMLElement>(selector)

  // Immediately reveal elements already in viewport
  elements.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight + 100) {
      const delay = el.dataset.revealDelay
      if (delay) el.style.animationDelay = delay
      el.classList.add('revealed')
    }
  })

  // Observer for remaining elements — fire BEFORE they enter viewport
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          const delay = el.dataset.revealDelay
          if (delay) el.style.animationDelay = delay
          el.classList.add('revealed')
          observer?.unobserve(el)
        }
      })
    },
    { threshold: 0, rootMargin: '0px 0px 80px 0px' },
  )

  // Only observe elements not already revealed
  elements.forEach((el) => {
    if (!el.classList.contains('revealed')) {
      observer!.observe(el)
    }
  })
}

onMounted(() => {
  observeElements()
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="app-shell">
    <ParticleBackground />
    <AppHeader />
    <main>
      <div id="hero">
        <HeroSection
          :name="profile.hero.name"
          :role="profile.hero.role"
          :summary="profile.hero.summary"
          :tags="profile.hero.tags"
          @contact-click="scrollTo('contact')"
          @projects-click="scrollTo('projects')"
        />
      </div>
      <SkillMatrix :skills="profile.skills" />
      <ProjectSection :projects="profile.projects" />
      <TimelineSection :timeline="profile.timeline" />
      <ContactSection :contact="profile.contact" />
    </main>
  </div>
</template>

<style>
.app-shell {
  min-height: 100vh;
  background: #020617;
  color: #fff;
}
main {
  position: relative;
  z-index: 3;
}
</style>
