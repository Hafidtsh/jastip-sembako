<template>
  <section class="section-produk" id="produk">
    <div class="section-header">
      <span class="mono section-num">01 /</span>
      <h2>Pilihan Gas LPG</h2>
    </div>

    <div class="produk-grid">
      <article
        v-for="(produk, i) in produkList"
        :key="produk.name"
        class="produk-card"
        :class="{ featured: produk.featured }"
        tabindex="0"
      >
        <div class="produk-badge mono">{{ produk.badge }}</div>
        <div class="produk-img-wrap">
          <img :src="produk.img" :alt="produk.name" loading="lazy" />
        </div>
        <div class="produk-body">
          <h3>
            {{ produk.label }}<br /><span>{{ produk.weight }}</span>
          </h3>
          <div class="produk-meta mono">ISI ULANG</div>
          <div class="produk-price">{{ formatRupiah(produk.price) }}</div>
          <button
            class="btn-add"
            :aria-label="`Tambah ${produk.name} ke keranjang`"
            @click="handleAdd(produk)"
          >
            + Tambah
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

const base = import.meta.env.BASE_URL

const produkList = [
  {
    name: 'Gas Melon 3kg (Isi Ulang)',
    label: 'Gas Melon',
    weight: '3 kg',
    badge: 'SUBSIDI',
    price: 22000,
    desc: 'LPG 3kg bersubsidi',
    img: `${base}images/tabung3kg.jpg`,
    featured: false,
  },
  {
    name: 'Gas Non-Subsidi 5.5kg (Isi Ulang)',
    label: 'Gas Non-Subsidi',
    weight: '5.5 kg',
    badge: 'NON-SUBSIDI',
    price: 115000,
    desc: 'LPG 5.5kg non-subsidi',
    img: `${base}images/tabung5kg.jpg`,
    featured: true,
  },
  {
    name: 'Gas Non-Subsidi 12kg (Isi Ulang)',
    label: 'Gas Non-Subsidi',
    weight: '12 kg',
    badge: 'NON-SUBSIDI',
    price: 235000,
    desc: 'LPG 12kg non-subsidi',
    img: `${base}images/tabung12kg.jpg`,
    featured: false,
  },
]

function formatRupiah(n) {
  return 'Rp' + n.toLocaleString('id-ID')
}

function handleAdd(produk) {
  cart.addItem({
    name: produk.name,
    price: produk.price,
    desc: produk.desc,
    img: produk.img,
  })
}
</script>

<style scoped>
.section-produk {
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

.produk-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.produk-card {
  position: relative;
  background: var(--bg);
  padding: 28px 24px 32px;
  border-right: 1px solid var(--border);
  cursor: default;
  transition: background 0.25s;
  outline: none;
}
.produk-card:last-child {
  border-right: none;
}
.produk-card:hover,
.produk-card:focus-visible {
  background: var(--bg2);
}
.produk-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.produk-card.featured {
  background: var(--bg2);
}
.produk-card.featured::before {
  content: 'POPULER';
  position: absolute;
  top: 0;
  right: 0;
  background: var(--accent);
  color: #0b0d10;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.15em;
  padding: 4px 10px;
}

.produk-badge {
  font-size: 10px;
  letter-spacing: 0.15em;
  color: var(--muted);
  margin-bottom: 16px;
}

.produk-img-wrap {
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 10px;
  margin-bottom: 20px;
  border: 1px solid var(--border);
  background: var(--bg3);
}
.produk-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}
.produk-card:hover .produk-img-wrap img {
  transform: scale(1.04);
}

.produk-body h3 {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
  margin-bottom: 8px;
}
.produk-body h3 span {
  font-size: 28px;
  font-weight: 700;
  display: block;
  letter-spacing: -0.02em;
}
.produk-meta {
  font-size: 10px;
  letter-spacing: 0.15em;
  color: var(--accent2);
  margin-bottom: 12px;
}
.produk-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 20px;
  letter-spacing: -0.01em;
}

.btn-add {
  width: 100%;
  padding: 12px;
  background: transparent;
  color: var(--text);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 13px;
  border: 1px solid var(--border);
  border-radius: 4px;
  cursor: pointer;
  letter-spacing: 0.04em;
  transition:
    background 0.2s,
    border-color 0.2s,
    color 0.2s,
    transform 0.15s;
}
.btn-add:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #0b0d10;
  transform: translateY(-1px);
}
.btn-add:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 900px) {
  .produk-grid {
    grid-template-columns: 1fr 1fr;
  }
  .produk-card:nth-child(2) {
    border-right: none;
  }
  .produk-card:nth-child(3) {
    grid-column: 1 / -1;
    border-right: none;
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 600px) {
  .produk-grid {
    grid-template-columns: 1fr;
  }
  .produk-card,
  .produk-card:nth-child(2),
  .produk-card:nth-child(3) {
    border-right: none;
    border-bottom: 1px solid var(--border);
    grid-column: auto;
  }
  .produk-card:last-child {
    border-bottom: none;
  }
  .section-header {
    padding: 32px 16px 20px;
  }
}
</style>
