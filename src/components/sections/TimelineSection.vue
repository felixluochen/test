<script setup lang="ts">
import type { TimelineEntry } from '../../types/profile'
import { GraduationCap, Lightbulb, Rocket, TrendingUp } from 'lucide-vue-next'

defineProps<{ timeline: TimelineEntry[] }>()

const timelineIcons: Record<number, any> = {
  0: GraduationCap,
  1: GraduationCap,
  2: Lightbulb,
  3: Rocket,
}
</script>

<template>
  <section id="timeline" class="timeline-section">
    <div class="container">
      <div class="section-heading reveal">
        <h2>成长路线</h2>
        <p>持续学习，不断进步</p>
      </div>

      <div class="timeline-wrapper">
        <!-- Center line -->
        <div class="center-line" aria-hidden="true" />

        <div class="timeline-items">
          <div
            v-for="(item, idx) in timeline"
            :key="idx"
            class="timeline-row"
            :class="{ 'row-reverse': idx % 2 !== 0 }"
          >
            <!-- Content -->
            <div
              class="timeline-content"
              :class="idx % 2 === 0 ? 'reveal-left' : 'reveal-right'"
              :data-reveal-delay="`${idx * 0.12}s`"
            >
              <div class="content-card">
                <span class="time-badge">{{ item.time }}</span>
                <h3>{{ item.stage }}</h3>
                <p>{{ item.description }}</p>
              </div>
            </div>

            <!-- Spacer for alternating layout (desktop only) -->
            <div class="timeline-spacer" />

            <!-- Icon node — absolutely positioned on the center line -->
            <div class="timeline-node">
              <div class="node-circle">
                <component :is="timelineIcons[idx] || TrendingUp" :size="20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline-section {
  padding: 96px 0;
  background: linear-gradient(to bottom, rgba(15, 23, 42, 0.5), rgba(2, 6, 23, 0.3), rgba(15, 23, 42, 0.5));
}

.timeline-wrapper {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
}

/* Center line */
.center-line {
  position: absolute;
  left: 28px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, rgba(6, 182, 212, 0.5), rgba(59, 130, 246, 0.5), rgba(168, 85, 247, 0.5));
}

.timeline-items {
  position: relative;
}

.timeline-row {
  position: relative;
  display: flex;
  margin-bottom: 48px;
  min-height: 100px;
}
.timeline-row:last-child { margin-bottom: 0; }

/* Content */
.timeline-content {
  flex: 1;
  padding: 0 24px 0 96px;
}
.timeline-content.reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}

.content-card {
  padding: 22px 24px;
  background: rgba(30, 41, 59, 0.4);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(6, 182, 212, 0.2);
  border-radius: 12px;
  transition: all var(--transition);
}
.content-card:hover {
  border-color: rgba(34, 211, 238, 0.4);
}

.time-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  color: #22d3ee;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 6px;
}
.content-card h3 {
  font-size: 1.05rem;
  font-weight: 700;
  color: #cffafe;
  margin-bottom: 6px;
}
.content-card p {
  font-size: 0.88rem;
  color: #cbd5e1;
  line-height: 1.6;
}

/* Spacer — desktop alternating */
.timeline-spacer {
  display: none;
}

/* Node — positioned on the center line */
.timeline-node {
  position: absolute;
  left: 28px;
  top: 0;
  transform: translateX(-50%);
  z-index: 2;
}
.node-circle {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(to bottom right, #06b6d5, #2563eb);
  border: 4px solid #020617;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.2);
}

/* Desktop: alternating layout */
@media (min-width: 769px) {
  .center-line {
    left: 50%;
    transform: translateX(-50%);
  }

  .timeline-node {
    left: 50%;
  }

  .timeline-spacer {
    display: block;
    flex: 1;
  }

  .timeline-content {
    flex: 1;
    padding: 0 88px 0 0;
    text-align: right;
  }

  .content-card {
    display: inline-block;
    text-align: left;
    max-width: 360px;
  }

  /* Reverse: content on the right */
  .row-reverse .timeline-content {
    order: 2;
    padding: 0 0 0 88px;
    text-align: left;
  }
  .row-reverse .timeline-spacer {
    order: 0;
  }
}

@media (min-width: 769px) and (max-width: 900px) {
  .timeline-content { padding: 0 48px 0 0; }
  .row-reverse .timeline-content { padding: 0 0 0 48px; }
}

@media (max-width: 768px) {
  .node-circle { width: 44px; height: 44px; }
  .timeline-content { padding: 0 0 0 108px; }
  .timeline-row { margin-bottom: 36px; min-height: 80px; }
  .content-card { max-width: 100%; }
}
</style>
