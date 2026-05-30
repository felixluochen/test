<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'

const isOpen = ref(false)

const navItems = [
  { label: '首页', id: 'hero' },
  { label: '技能', id: 'skills' },
  { label: '项目', id: 'projects' },
  { label: '成长', id: 'timeline' },
  { label: '联系', id: 'contact' },
]

function scrollTo(id: string) {
  isOpen.value = false
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) {
    const offset = 72
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
</script>

<template>
  <!-- Spacer -->
  <div class="nav-spacer" />

  <!-- Navigation -->
  <nav class="app-nav">
    <div class="nav-inner">
      <button class="nav-logo" @click="scrollTo('hero')">
        AI Dev
      </button>

      <!-- Desktop -->
      <div class="nav-links">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="scrollTo(item.id)"
        >
          {{ item.label }}
        </button>
      </div>

      <!-- Mobile toggle -->
      <button class="nav-toggle" @click="isOpen = !isOpen" :aria-label="isOpen ? '关闭菜单' : '打开菜单'">
        <X v-if="isOpen" :size="22" />
        <Menu v-else :size="22" />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="mobile-drop">
      <div v-if="isOpen" class="nav-mobile">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="scrollTo(item.id)"
        >
          {{ item.label }}
        </button>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.nav-spacer { height: 72px; }

.app-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(2, 6, 23, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.nav-inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo */
.nav-logo {
  font-size: 1.25rem;
  font-weight: 700;
  background: linear-gradient(to right, #22d3ee, #60a5fa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  border: none;
  cursor: pointer;
  background-color: transparent;
}
.nav-logo:hover { opacity: 0.85; }

/* Desktop links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}
.nav-links button {
  background: none;
  border: none;
  color: #cbd5e1;
  font-size: 0.92rem;
  font-weight: 500;
  cursor: pointer;
  transition: color var(--transition);
  font-family: inherit;
}
.nav-links button:hover { color: #22d3ee; }

/* Mobile toggle */
.nav-toggle {
  display: none;
  background: none;
  border: none;
  color: #cbd5e1;
  padding: 4px;
  cursor: pointer;
  border-radius: 4px;
}
.nav-toggle:hover { color: #22d3ee; }

/* Mobile menu */
.nav-mobile {
  display: none;
  padding: 0 24px 20px;
  border-top: 1px solid var(--color-border);
}
.nav-mobile button {
  display: block;
  width: 100%;
  text-align: left;
  padding: 14px 0;
  background: none;
  border: none;
  color: #cbd5e1;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: color var(--transition);
}
.nav-mobile button:hover { color: #22d3ee; }

/* Transitions */
.mobile-drop-enter-active { transition: all 0.25s ease; }
.mobile-drop-leave-active { transition: all 0.2s ease; }
.mobile-drop-enter-from,
.mobile-drop-leave-to { opacity: 0; transform: translateY(-8px); }

@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-toggle { display: block; }
  .nav-mobile { display: block; }
}
</style>
