<template>
  <Transition name="toast">
    <div v-if="visible" class="toast" :class="type" role="alert" aria-live="assertive">
      <span class="toast-icon">{{ icon }}</span>
      <div class="toast-body">
        <strong class="toast-title">{{ title }}</strong>
        <p class="toast-msg mono">{{ message }}</p>
      </div>
      <button class="toast-close" @click="hide" aria-label="Tutup notifikasi">✕</button>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'

const visible = ref(false)
const type    = ref('success') // 'success' | 'error'
const title   = ref('')
const message = ref('')

let timer = null

const icon = computed(() => {
  return type.value === 'success' ? '✅' : '⚠️'
})

function show(opts = {}) {
  // reset timer kalau masih jalan
  if (timer) clearTimeout(timer)

  type.value    = opts.type    || 'success'
  title.value   = opts.title   || 'Berhasil'
  message.value = opts.message || ''
  visible.value = true

  // auto hide setelah 4 detik
  timer = setTimeout(() => hide(), 4000)
}

function hide() {
  visible.value = false
  if (timer) clearTimeout(timer)
}

defineExpose({ show })
</script>

<style scoped>
.toast {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 300px;
  max-width: 90vw;
  padding: 16px 18px;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
}

.toast.success { border-color: var(--accent); }
.toast.error   { border-color: #FF4D4D; }

.toast-icon {
  font-size: 20px;
  flex-shrink: 0;
  margin-top: 1px;
}

.toast-body { flex: 1; }

.toast-title {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 3px;
}

.toast.success .toast-title { color: var(--accent); }
.toast.error   .toast-title { color: #FF4D4D; }

.toast-msg {
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.04em;
  line-height: 1.5;
}

.toast-close {
  background: transparent;
  border: none;
  color: var(--muted);
  cursor: pointer;
  font-size: 14px;
  padding: 2px 4px;
  border-radius: 4px;
  flex-shrink: 0;
  transition: color 0.15s;
}
.toast-close:hover { color: var(--text); }

/* ===== TRANSITION ===== */
.toast-enter-active { animation: toastIn 0.3s ease; }
.toast-leave-active { animation: toastOut 0.25s ease forwards; }

@keyframes toastIn {
  from { opacity: 0; transform: translateX(-50%) translateY(-16px); }
  to   { opacity: 1; transform: translateX(-50%) translateY(0); }
}
@keyframes toastOut {
  from { opacity: 1; transform: translateX(-50%) translateY(0); }
  to   { opacity: 0; transform: translateX(-50%) translateY(-16px); }
}
</style>
