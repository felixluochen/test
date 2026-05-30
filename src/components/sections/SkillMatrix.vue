<script setup lang="ts">
import type { SkillGroup } from '../../types/profile'
import { Code2, Database, Brain, Cloud, Wrench, Layout } from 'lucide-vue-next'

defineProps<{ skills: SkillGroup[] }>()

const groupIcons: Record<string, any> = {
  '后端开发': Code2,
  '前端开发': Layout,
  '数据库与缓存': Database,
  'AI 应用': Brain,
  '工程部署': Cloud,
  '工具生态': Wrench,
}
</script>

<template>
  <section id="skills" class="skills-section">
    <div class="container">
      <div class="section-heading reveal">
        <h2>技术能力</h2>
        <p>覆盖全栈开发与 AI 应用实践</p>
      </div>

      <div class="skills-grid">
        <div
          v-for="(group, idx) in skills"
          :key="group.group"
          class="skill-card reveal-scale"
          :data-reveal-delay="`${idx * 0.1}s`"
        >
          <!-- Glow overlay -->
          <div class="card-glow" />

          <div class="card-inner">
            <!-- Header -->
            <div class="card-header">
              <div class="card-icon">
                <component :is="groupIcons[group.group] || Code2" :size="22" />
              </div>
              <h3>{{ group.group }}</h3>
            </div>

            <!-- Items -->
            <div class="card-tags">
              <span v-for="item in group.items" :key="item" class="tag">
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  padding: 96px 0;
  background: linear-gradient(to bottom, rgba(15, 23, 42, 0.5), rgba(2, 6, 23, 0.3), rgba(15, 23, 42, 0.5));
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.skill-card {
  position: relative;
  padding: 28px;
  background: rgba(30, 41, 59, 0.3);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(6, 182, 212, 0.2);
  border-radius: 12px;
  transition: all var(--transition);
  overflow: hidden;
}
.skill-card:hover {
  border-color: rgba(34, 211, 238, 0.4);
  background: rgba(30, 41, 59, 0.5);
}

.card-glow {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  background: linear-gradient(to bottom right, rgba(6, 182, 212, 0), rgba(59, 130, 246, 0));
  transition: all var(--transition);
  pointer-events: none;
}
.skill-card:hover .card-glow {
  background: linear-gradient(to bottom right, rgba(6, 182, 212, 0.05), rgba(59, 130, 246, 0.05));
}

.card-inner { position: relative; }

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: rgba(6, 182, 212, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #22d3ee;
}
.card-header h3 {
  font-size: 1.15rem;
  font-weight: 600;
  color: #cffafe;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag {
  padding: 5px 12px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(51, 65, 85, 0.5);
  border-radius: 6px;
  font-size: 0.8rem;
  color: #cbd5e1;
  transition: all var(--transition);
}
.tag:hover {
  border-color: rgba(6, 182, 212, 0.3);
  color: #a5f3fc;
}

@media (max-width: 1024px) {
  .skills-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .skills-grid { grid-template-columns: 1fr; gap: 14px; }
  .skill-card { padding: 20px; }
}
</style>
