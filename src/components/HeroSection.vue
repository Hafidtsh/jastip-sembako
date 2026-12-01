<template>
  <section class="hero">
    <div class="hero-label mono">— Pangkalan Gas Resmi · Padalarang</div>
    <h1 class="hero-title">
      Gas<br /><em>Habis?</em>
    </h1>
    <div class="hero-right">
      <p class="hero-desc">
        Pesan LPG dari rumah, kami antar langsung ke depan pintu.
        Cepat, terpercaya, tanpa ribet.
      </p>
      <a href="#produk" class="btn-primary">Pesan Sekarang ↓</a>
      <div class="hero-meta mono">
        <span>COD / QRIS</span>
        <span class="sep">·</span>
        <span>Free Ongkir</span>
        <span class="sep">·</span>
        <span>Padalarang</span>
      </div>
    </div>
    <div class="hero-ticker mono" aria-hidden="true">
      <span>{{ tickerText }}</span>
      <span>{{ tickerText }}</span>
    </div>
  </section>
</template>

<script setup>
const tickerText = 'LPG 3KG \u00a0·\u00a0 LPG 5.5KG \u00a0·\u00a0 LPG 12KG \u00a0·\u00a0 ISI ULANG \u00a0·\u00a0 ANTAR KE RUMAH \u00a0·\u00a0 '
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 90vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "label  label"
    "title  right"
    "ticker ticker";
  align-items: start;
  padding: 64px 24px 0;
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}

/* grid bg */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 60px 60px;
  opacity: 0.3;
  pointer-events: none;
}

/* glow */
.hero::after {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(198,255,0,0.08) 0%, transparent 70%);
  pointer-events: none;
}

.hero-label {
  grid-area: label;
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.12em;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.hero-title {
  grid-area: title;
  font-size: clamp(72px, 12vw, 160px);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.03em;
  align-self: center;
  padding-bottom: 48px;
}
.hero-title em {
  font-style: normal;
  color: var(--accent);
  display: block;
}

.hero-right {
  grid-area: right;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
  padding: 0 0 48px 40px;
  border-left: 1px solid var(--border);
  align-self: center;
}

.hero-desc {
  font-size: 16px;
  color: var(--muted);
  line-height: 1.7;
  max-width: 320px;
}

.btn-primary {
  display: inline-block;
  padding: 14px 28px;
  background: var(--accent);
  color: #0B0D10;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.04em;
  text-decoration: none;
  border-radius: 4px;
  border: 2px solid var(--accent);
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.15s;
}
.btn-primary:hover {
  background: transparent;
  color: var(--accent);
  transform: translateY(-2px);
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.08em;
}
.hero-meta .sep { color: var(--border); }

/* ticker */
.hero-ticker {
  grid-area: ticker;
  display: flex;
  white-space: nowrap;
  overflow: hidden;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--muted);
  border-top: 1px solid var(--border);
  padding: 14px 0;
  margin: 0 -24px;
  padding-left: 24px;
}
.hero-ticker span {
  display: inline-block;
  animation: ticker 20s linear infinite;
}
@keyframes ticker {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    grid-template-areas: "label" "title" "right" "ticker";
    min-height: auto;
    padding: 48px 20px 0;
  }
  .hero-right {
    padding: 32px 0 40px;
    border-left: none;
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 600px) {
  .hero { padding: 32px 16px 0; }
  .hero-title { font-size: clamp(56px, 18vw, 80px); }
}
</style>
