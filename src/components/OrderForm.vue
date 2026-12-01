<template>
  <section class="section-order" id="order">
    <div class="section-header">
      <span class="mono section-num">02 /</span>
      <h2>Detail Pengiriman</h2>
    </div>
    <div class="order-form">
      <div class="form-group">
        <label class="mono" for="nama">NAMA PEMESAN</label>
        <input
          id="nama"
          v-model="nama"
          type="text"
          placeholder="Masukkan nama lengkap"
          autocomplete="name"
          :class="{ error: namaError }"
          @input="namaError = false"
        />
        <span v-if="namaError" class="field-error mono">Nama wajib diisi</span>
      </div>
      <div class="form-group">
        <label class="mono" for="alamat">ALAMAT PENGIRIMAN</label>
        <input
          id="alamat"
          v-model="alamat"
          type="text"
          placeholder="Jl. contoh, No. RT/RW, Kelurahan"
          autocomplete="street-address"
          :class="{ error: alamatError }"
          @input="alamatError = false"
        />
        <span v-if="alamatError" class="field-error mono">Alamat wajib diisi</span>
      </div>
      <div class="cod-notice mono">⚠ &nbsp;Pembayaran hanya COD — bayar saat gas tiba</div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// expose state ke parent via defineExpose
const nama = ref('')
const alamat = ref('')
const namaError = ref(false)
const alamatError = ref(false)

function validate() {
  namaError.value = !nama.value.trim()
  alamatError.value = !alamat.value.trim()
  return !namaError.value && !alamatError.value
}

// expose nilai string langsung (bukan ref) + validate
defineExpose({
  get nama() {
    return nama.value
  },
  get alamat() {
    return alamat.value
  },
  validate,
})
</script>

<style scoped>
.section-order {
  border-bottom: 1px solid var(--border);
}

.section-header {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 48px 24px 32px;
  border-bottom: 1px solid var(--border);
}
.section-num {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.1em;
}
.section-header h2 {
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.order-form {
  padding: 32px 24px 40px;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.form-group label {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.12em;
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  background: var(--bg2);
  color: var(--text);
  font-family: var(--font-display);
  font-size: 15px;
  border: 1px solid var(--border);
  border-radius: 4px;
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s;
}
.form-group input::placeholder {
  color: #555;
}
.form-group input:focus {
  border-color: var(--accent);
  background: var(--bg3);
}
.form-group input.error {
  border-color: #ff4d4d;
  animation: shake 0.4s ease;
}

.field-error {
  font-size: 11px;
  color: #ff4d4d;
  letter-spacing: 0.06em;
}

.cod-notice {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(198, 255, 0, 0.06);
  border: 1px solid rgba(198, 255, 0, 0.25);
  border-radius: 4px;
  font-size: 12px;
  color: var(--accent);
  letter-spacing: 0.06em;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}

@media (max-width: 600px) {
  .order-form {
    padding: 24px 16px 32px;
  }
}
</style>
