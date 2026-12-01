<template>
  <section class="info-strip">
    <div v-for="(item, i) in items" :key="item.label" class="info-item">
      <span class="info-icon">{{ item.icon }}</span>
      <div>
        <strong>{{ item.label }}</strong>
        <p class="mono">{{ item.sub }}</p>
      </div>
      <div v-if="i < items.length - 1" class="info-divider" />
    </div>
  </section>
</template>

<script setup>
const items = [
  { icon: '🚚', label: 'Gratis Ongkir', sub: 'Seluruh area Padalarang' },
  { icon: '💳', label: 'COD & QRIS',    sub: 'Bayar di tempat' },
  { icon: '🔁', label: 'Isi Ulang',     sub: 'Siapkan tabung kosong' },
]
</script>

<style scoped>
.info-strip {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--border);
}
.info-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 28px 24px;
}
.info-item strong { display: block; font-size: 15px; margin-bottom: 4px; }
.info-item p { font-size: 11px; color: var(--muted); letter-spacing: 0.08em; }
.info-icon { font-size: 28px; flex-shrink: 0; }
.info-divider { width: 1px; background: var(--border); align-self: stretch; }

@media (max-width: 900px) {
  .info-strip { flex-wrap: wrap; }
  .info-item { flex: 1 1 45%; }
  .info-divider:last-of-type { display: none; }
}
@media (max-width: 600px) {
  .info-strip { flex-direction: column; }
  .info-divider { display: none; }
  .info-item { padding: 20px 16px; }
}
</style>
