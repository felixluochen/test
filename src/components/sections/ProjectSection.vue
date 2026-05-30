<script setup lang="ts">
import type { Project } from '../../types/profile'
import { ExternalLink, CheckCircle2 } from 'lucide-vue-next'

defineProps<{ projects: Project[] }>()
</script>

<template>
  <section id="projects" class="projects-section">
    <div class="container">
      <div class="section-heading reveal">
        <h2>项目经历</h2>
        <p>AI 应用开发实践与全栈工程能力</p>
      </div>

      <div class="project-list">
        <article
          v-for="(project, idx) in projects"
          :key="project.name"
          class="project-card reveal-scale"
          :data-reveal-delay="`${idx * 0.15}s`"
        >
          <!-- Glow overlay -->
          <div class="card-glow" />

          <div class="card-body">
            <!-- Header -->
            <div class="project-header">
              <h3>
                {{ project.name }}
                <ExternalLink :size="18" class="ext-icon" />
              </h3>
              <p class="project-role">{{ project.role }}</p>
              <p class="project-desc">{{ project.description }}</p>
            </div>

            <!-- Tech stack -->
            <div class="tech-section">
              <h4 class="label">技术栈</h4>
              <div class="tech-tags">
                <span v-for="tech in project.techStack" :key="tech" class="tech-badge">
                  {{ tech }}
                </span>
              </div>
            </div>

            <!-- Highlights -->
            <div class="highlights-section">
              <h4 class="label">项目亮点</h4>
              <ul class="highlights-list">
                <li v-for="(h, i) in project.highlights" :key="i">
                  <CheckCircle2 :size="18" class="check-icon" />
                  <span>{{ h }}</span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  padding: 96px 0;
  background: transparent;
}

.project-list {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.project-card {
  position: relative;
  padding: 36px 40px;
  background: linear-gradient(to bottom right, rgba(30, 41, 59, 0.4), rgba(15, 23, 42, 0.4));
  backdrop-filter: blur(8px);
  border: 1px solid rgba(6, 182, 212, 0.2);
  border-radius: 16px;
  transition: all var(--transition);
  overflow: hidden;
}
.project-card:hover {
  border-color: rgba(34, 211, 238, 0.4);
}

.card-glow {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: linear-gradient(to bottom right, rgba(6, 182, 212, 0), rgba(59, 130, 246, 0), rgba(168, 85, 247, 0));
  transition: all var(--transition);
  pointer-events: none;
}
.project-card:hover .card-glow {
  background: linear-gradient(to bottom right, rgba(6, 182, 212, 0.05), rgba(59, 130, 246, 0.05), rgba(168, 85, 247, 0.05));
}

.card-body { position: relative; }

/* Header */
.project-header { margin-bottom: 24px; }
.project-header h3 {
  font-size: clamp(1.3rem, 2vw, 1.7rem);
  font-weight: 700;
  color: #cffafe;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.ext-icon { opacity: 0; transition: opacity var(--transition); color: #22d3ee; flex-shrink: 0; }
.project-card:hover .ext-icon { opacity: 1; }

.project-role {
  font-size: 0.92rem;
  color: #22d3ee;
  font-weight: 500;
  margin-bottom: 10px;
}
.project-desc {
  font-size: 0.92rem;
  color: #cbd5e1;
  line-height: 1.7;
}

/* Tech stack */
.tech-section { margin-bottom: 24px; }
.label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 10px;
}
.tech-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tech-badge {
  padding: 6px 14px;
  background: rgba(6, 182, 212, 0.1);
  border: 1px solid rgba(6, 182, 212, 0.3);
  border-radius: 8px;
  font-size: 0.82rem;
  color: #a5f3fc;
  font-weight: 500;
}

/* Highlights */
.highlights-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.highlights-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.9rem;
  color: #cbd5e1;
  line-height: 1.5;
}
.check-icon { color: #22d3ee; flex-shrink: 0; margin-top: 1px; }

@media (max-width: 640px) {
  .project-card { padding: 22px 20px; }
}
</style>
