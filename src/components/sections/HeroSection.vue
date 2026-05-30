<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ArrowRight, Sparkles } from 'lucide-vue-next'

defineProps<{
  name: string
  role: string
  summary: string
  tags: string[]
}>()

defineEmits<{
  contactClick: []
  projectsClick: []
}>()

const mounted = ref(false)
onMounted(() => { mounted.value = true })

// Generate static particle positions
const particles = Array.from({ length: 20 }, (_, i) => ({
  left: `${((i * 13 + 7) % 100)}%`,
  top: `${((i * 17 + 11) % 100)}%`,
  delay: `${(i * 0.15).toFixed(2)}s`,
  duration: `${(3 + (i % 3) * 1.2).toFixed(1)}s`,
  size: `${(i % 3 === 0 ? 4 : i % 3 === 1 ? 3 : 2)}px`,
}))
</script>

<template>
  <section class="hero">
    <!-- Grid background -->
    <div class="hero-grid" aria-hidden="true" />

    <!-- Floating particles -->
    <div class="hero-particles" aria-hidden="true">
      <span
        v-for="(p, i) in particles"
        :key="i"
        class="particle"
        :style="{
          left: p.left,
          top: p.top,
          animationDelay: p.delay,
          animationDuration: p.duration,
          width: p.size,
          height: p.size,
        }"
      />
    </div>

    <!-- Content -->
    <div class="hero-content">
      <div class="hero-body" :class="{ visible: mounted }">
        <!-- Open to Work badge -->
        <div class="hero-badge">
          <Sparkles :size="14" />
          <span>Open to Work</span>
        </div>

        <h1 class="hero-name">{{ name }}</h1>

        <h2 class="hero-role">{{ role }}</h2>

        <p class="hero-summary">{{ summary }}</p>

        <!-- Tags -->
        <div class="hero-tags">
          <span v-for="(tag, i) in tags" :key="tag" class="hero-tag" :style="{ animationDelay: `${0.3 + i * 0.1}s` }">
            {{ tag }}
          </span>
        </div>

        <!-- CTA Buttons -->
        <div class="hero-cta">
          <button class="cta-primary" @click="$emit('projectsClick')">
            查看项目
            <ArrowRight :size="18" class="cta-arrow" />
          </button>
          <button class="cta-secondary" @click="$emit('contactClick')">
            联系我
          </button>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="scroll-indicator">
      <div class="scroll-track">
        <div class="scroll-dot" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-bottom: 10vh;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse 80% 60% at 30% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse 60% 50% at 80% 80%, rgba(59, 130, 246, 0.12) 0%, transparent 60%),
    linear-gradient(to bottom right, rgba(2, 6, 23, 0.6), rgba(15, 26, 46, 0.5), rgba(12, 26, 46, 0.5), rgba(15, 23, 42, 0.6));
}

/* Grid */
.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(79, 79, 79, 0.18) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(79, 79, 79, 0.18) 1px, transparent 1px);
  background-size: 4rem 4rem;
  mask-image: radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 110%);
}

/* Particles */
.hero-particles { position: absolute; inset: 0; }
.particle {
  position: absolute;
  border-radius: 50%;
  background: rgba(6, 182, 212, 0.3);
  animation: float-particle 3.5s ease-in-out infinite;
}

/* Content */
.hero-content {
  position: relative;
  z-index: 10;
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 24px;
  text-align: center;
}

.hero-body { opacity: 0; transition: opacity 0.8s ease; }
.hero-body.visible { opacity: 1; }

/* Badge */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 18px;
  border-radius: 100px;
  background: rgba(6, 182, 212, 0.1);
  border: 1px solid rgba(6, 182, 212, 0.2);
  color: #67e8f9;
  font-size: 0.82rem;
  font-weight: 500;
  margin-bottom: 32px;
}

/* Name */
.hero-name {
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  font-weight: 700;
  margin-bottom: 8px;
  background: linear-gradient(to right, #f8fafc, #cffafe, #bae6fd);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Role */
.hero-role {
  font-size: clamp(1.2rem, 2.5vw, 1.8rem);
  color: #22d3ee;
  margin-bottom: 20px;
  font-weight: 500;
}

/* Summary */
.hero-summary {
  font-size: clamp(0.95rem, 1.5vw, 1.1rem);
  color: #cbd5e1;
  max-width: 720px;
  margin: 0 auto 24px;
  line-height: 1.7;
}

/* Tags */
.hero-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 44px;
}
.hero-tag {
  padding: 8px 18px;
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(6, 182, 212, 0.3);
  border-radius: 8px;
  color: #cffafe;
  font-size: 0.82rem;
  backdrop-filter: blur(4px);
  transition: all var(--transition);
  animation: fade-in-scale 0.5s ease both;
  cursor: default;
}
.hero-tag:hover {
  background: rgba(30, 41, 59, 0.7);
  border-color: rgba(34, 211, 238, 0.5);
}

/* CTA */
.hero-cta {
  display: flex;
  flex-direction: row;
  gap: 14px;
  justify-content: center;
}

.cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  background: #06b6d5;
  border: none;
  border-radius: 10px;
  color: #020617;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
  font-family: inherit;
}
.cta-primary:hover {
  background: #22d3ee;
  transform: scale(1.03);
}
.cta-arrow { transition: transform var(--transition); flex-shrink: 0; }
.cta-primary:hover .cta-arrow { transform: translateX(3px); }

.cta-secondary {
  padding: 14px 32px;
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(6, 182, 212, 0.3);
  border-radius: 10px;
  color: #cffafe;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: all var(--transition);
  font-family: inherit;
}
.cta-secondary:hover {
  background: rgba(30, 41, 59, 0.7);
  border-color: rgba(34, 211, 238, 0.5);
}

/* Scroll indicator */
.scroll-indicator {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  animation: scroll-hint 2s ease-in-out infinite;
}
.scroll-track {
  width: 22px;
  height: 38px;
  border: 2px solid rgba(6, 182, 212, 0.3);
  border-radius: 100px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 6px;
}
.scroll-dot {
  width: 4px;
  height: 8px;
  background: #22d3ee;
  border-radius: 100px;
  animation: scroll-hint 2s ease-in-out infinite;
}

@media (max-width: 640px) {
  .hero-cta { flex-direction: column; align-items: center; }
  .cta-primary, .cta-secondary { width: 100%; max-width: 260px; justify-content: center; }
}

@keyframes fade-in-scale {
  from { opacity: 0; transform: scale(0.8); }
  to   { opacity: 1; transform: scale(1); }
}
</style>
