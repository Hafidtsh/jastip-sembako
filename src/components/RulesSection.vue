<template>
  <section class="section-rules">
    <div class="section-header">
      <span class="mono section-num">03 /</span>
      <h2>Aturan Pemesanan</h2>
    </div>
    <ul class="rules-list">
      <li v-for="rule in rules" :key="rule.num">
        <span class="mono rule-num">{{ rule.num }}</span>
        <span v-html="rule.text" />
      </li>
    </ul>
  </section>
</template>

<script setup>
const rules = [
  { num: '01', text: 'Jam Operasional <strong>08.00 – 20.00 WIB</strong>' },
  { num: '02', text: 'Gratis Ongkir ke <strong>semua area Padalarang</strong>' },
  { num: '03', text: 'Pembayaran <strong>COD</strong> atau <strong>QRIS</strong>' },
  { num: '04', text: 'Siapkan <strong>tabung kosong</strong> untuk isi ulang' },
  { num: '05', text: 'Minimal order <strong>1 tabung</strong>' },
]
</script>

<style scoped>
.section-rules { border-bottom: 1px solid var(--border); }

.section-header {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 48px 24px 32px;
  border-bottom: 1px solid var(--border);
}
.section-num { font-size: 11px; color: var(--muted); letter-spacing: 0.1em; }
.section-header h2 { font-size: clamp(24px, 4vw, 36px); font-weight: 700; letter-spacing: -0.02em; }

.rules-list { list-style: none; padding: 8px 0 40px; }
.rules-list li {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
  color: var(--muted);
  transition: background 0.2s, color 0.2s;
}
.rules-list li:last-child { border-bottom: none; }
.rules-list li:hover { background: var(--bg2); color: var(--text); }
:deep(strong) { color: var(--text); }

.rule-num {
  font-size: 11px;
  color: var(--border);
  letter-spacing: 0.1em;
  min-width: 24px;
}

@media (max-width: 600px) {
  .rules-list li { padding: 16px; font-size: 14px; }
}
</style>
