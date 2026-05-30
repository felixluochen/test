<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let animId = 0
let mx = -9999
let my = -9999
let smx = -9999 // smoothed mouse X
let smy = -9999
let particles: Particle[] = []
const COUNT = 80

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number
  baseX: number; baseY: number
}

function create(w: number, h: number) {
  particles = []
  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      baseX: Math.random() * w,
      baseY: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 2.5 + 1,
    })
  }
}

function resize() {
  const c = canvas.value
  if (!c) return
  c.width = window.innerWidth
  c.height = document.documentElement.scrollHeight
  create(c.width, c.height)
}

function draw() {
  const c = canvas.value
  if (!c || !ctx) return
  const w = c.width
  const h = c.height

  // Smooth mouse position
  smx += (mx - smx) * 0.15
  smy += (my - smy) * 0.15

  ctx.clearRect(0, 0, w, h)

  // Draw mouse glow
  if (smx > -100 && smy > -100) {
    const glow = ctx.createRadialGradient(smx, smy, 0, smx, smy, 200)
    glow.addColorStop(0, 'rgba(34, 211, 238, 0.12)')
    glow.addColorStop(0.4, 'rgba(34, 211, 238, 0.04)')
    glow.addColorStop(1, 'rgba(34, 211, 238, 0)')
    ctx.beginPath()
    ctx.arc(smx, smy, 200, 0, Math.PI * 2)
    ctx.fillStyle = glow
    ctx.fill()
  }

  for (const p of particles) {
    // Gentle drift home
    p.vx += (p.baseX - p.x) * 0.0002
    p.vy += (p.baseY - p.y) * 0.0002

    // Mouse attraction — strong when close
    const dx = smx - p.x
    const dy = smy - p.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    if (smx > -100 && dist < 400 && dist > 0) {
      // Strong pull toward mouse, inverse to distance
      const force = Math.min(0.25, 8 / (dist + 20))
      p.vx += (dx / dist) * force
      p.vy += (dy / dist) * force
    }

    // Damping
    p.vx *= 0.94
    p.vy *= 0.94

    // Speed cap
    const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
    if (speed > 4) {
      p.vx = (p.vx / speed) * 4
      p.vy = (p.vy / speed) * 4
    }

    p.x += p.vx
    p.y += p.vy

    // Wrap around edges
    if (p.x < -20) p.x = w + 20
    if (p.x > w + 20) p.x = -20
    if (p.y < -20) p.y = h + 20
    if (p.y > h + 20) p.y = -20

    // Draw particle
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(34, 211, 238, 0.55)'
    ctx.fill()

    // Small glow around each particle when near mouse
    if (dist < 200) {
      const glowAlpha = 0.08 * (1 - dist / 200)
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(34, 211, 238, ${glowAlpha.toFixed(3)})`
      ctx.fill()
    }
  }

  // Connections — thicker near mouse
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      const connectDist = 130
      if (dist < connectDist) {
        const alpha = 0.10 * (1 - dist / connectDist)
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }
    }
  }

  animId = requestAnimationFrame(draw)
}

function onMove(e: MouseEvent) {
  mx = e.clientX
  my = e.clientY + window.scrollY
}
function onLeave() {
  mx = -9999
  my = -9999
}

onMounted(() => {
  resize()
  ctx = canvas.value!.getContext('2d')
  animId = requestAnimationFrame(draw)
  window.addEventListener('resize', resize)
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('mouseleave', onLeave)
})

onUnmounted(() => {
  cancelAnimationFrame(animId)
  window.removeEventListener('resize', resize)
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('mouseleave', onLeave)
})
</script>

<template>
  <canvas ref="canvas" class="particle-canvas" aria-hidden="true" />
</template>

<style scoped>
.particle-canvas {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}
</style>
