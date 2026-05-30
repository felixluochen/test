<script setup lang="ts">
import { ref } from 'vue'
import type { ContactInfo } from '../../types/profile'
import { Mail, MessageCircle, Github, FileText, Copy, Check } from 'lucide-vue-next'

defineProps<{ contact: ContactInfo }>()

const copied = ref<string | null>(null)

async function copyText(text: string, field: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = field
    setTimeout(() => { copied.value = null }, 2000)
  } catch {
    // fallback
  }
}
</script>

<template>
  <section id="contact" class="contact-section">
    <div class="container">
      <div class="section-heading reveal">
        <h2>联系方式</h2>
        <p>期待与您交流合作</p>
      </div>

      <div class="contact-card reveal-scale" data-reveal-delay="0.1s">
        <!-- Contact grid -->
        <div class="contact-grid">
          <!-- Email -->
          <div v-if="contact.email" class="contact-item">
            <div class="item-header">
              <Mail :size="18" />
              <span>邮箱</span>
            </div>
            <div class="item-body">
              <span class="item-value">{{ contact.email }}</span>
              <button
                class="copy-btn"
                @click="copyText(contact.email!, 'email')"
                :aria-label="copied === 'email' ? '已复制' : '复制邮箱'"
              >
                <Check v-if="copied === 'email'" :size="15" class="text-green-400" />
                <Copy v-else :size="15" />
              </button>
            </div>
          </div>

          <!-- WeChat -->
          <div v-if="contact.wechat" class="contact-item">
            <div class="item-header">
              <MessageCircle :size="18" />
              <span>微信</span>
            </div>
            <div class="item-body">
              <span class="item-value">{{ contact.wechat }}</span>
              <button
                class="copy-btn"
                @click="copyText(contact.wechat!, 'wechat')"
                :aria-label="copied === 'wechat' ? '已复制' : '复制微信'"
              >
                <Check v-if="copied === 'wechat'" :size="15" class="text-green-400" />
                <Copy v-else :size="15" />
              </button>
            </div>
          </div>

          <!-- GitHub -->
          <div v-if="contact.github" class="contact-item">
            <div class="item-header">
              <Github :size="18" />
              <span>GitHub</span>
            </div>
            <div class="item-body">
              <a :href="contact.github" target="_blank" rel="noopener noreferrer" class="item-link">
                {{ contact.github.replace('https://', '') }}
              </a>
            </div>
          </div>

          <!-- Gitee -->
          <div v-if="contact.gitee" class="contact-item">
            <div class="item-header">
              <svg class="gitee-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>Gitee</span>
            </div>
            <div class="item-body">
              <a :href="contact.gitee" target="_blank" rel="noopener noreferrer" class="item-link">
                {{ contact.gitee.replace('https://', '') }}
              </a>
            </div>
          </div>
        </div>

        <!-- Resume download -->
        <div v-if="contact.resumeUrl" class="resume-area">
          <a :href="contact.resumeUrl" download class="resume-btn">
            <FileText :size="18" />
            下载简历
          </a>
        </div>
      </div>

      <!-- Footer -->
      <p class="footer-text reveal" data-reveal-delay="0.3s">2026 AI 应用开发工程师个人主页</p>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: 96px 0;
  background: transparent;
}

.contact-card {
  max-width: 720px;
  margin: 0 auto;
  padding: 40px 48px;
  background: linear-gradient(to bottom right, rgba(30, 41, 59, 0.4), rgba(15, 23, 42, 0.4));
  backdrop-filter: blur(8px);
  border: 1px solid rgba(6, 182, 212, 0.2);
  border-radius: 16px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.contact-item {
  padding: 18px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(51, 65, 85, 0.5);
  border-radius: 12px;
  transition: all var(--transition);
}
.contact-item:hover {
  border-color: rgba(6, 182, 212, 0.3);
}

.item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #94a3b8;
}
.item-header svg { color: #22d3ee; flex-shrink: 0; }

.item-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.item-value {
  font-size: 0.85rem;
  color: #cffafe;
  word-break: break-all;
}

.item-link {
  font-size: 0.85rem;
  color: #22d3ee;
  word-break: break-all;
}
.item-link:hover { color: #67e8f9; }

.copy-btn {
  flex-shrink: 0;
  padding: 6px;
  border-radius: 8px;
  border: none;
  background: none;
  color: #94a3b8;
  cursor: pointer;
  transition: all var(--transition);
}
.copy-btn:hover { background: rgba(30, 41, 59, 0.5); color: #e2e8f0; }

.gitee-icon {
  width: 18px;
  height: 18px;
  color: #22d3ee;
  flex-shrink: 0;
}

/* Resume */
.resume-area { text-align: center; }
.resume-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  background: linear-gradient(to right, #06b6d5, #3b82f6);
  border: none;
  border-radius: 12px;
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
  box-shadow: 0 4px 20px rgba(6, 182, 212, 0.2);
  text-decoration: none;
}
.resume-btn:hover {
  background: linear-gradient(to right, #22d3ee, #60a5fa);
  transform: scale(1.03);
  color: #fff;
}

/* Footer */
.footer-text {
  text-align: center;
  margin-top: 48px;
  font-size: 0.82rem;
  color: #64748b;
}

.text-green-400 { color: #4ade80; }

@media (max-width: 640px) {
  .contact-grid { grid-template-columns: 1fr; }
  .contact-card { padding: 24px 20px; }
}
</style>
