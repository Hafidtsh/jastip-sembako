<template>
  <div class="cart" :class="{ flash: isFlashing, expanded: isOpen }" aria-live="polite">
    <!-- HEADER — klik untuk toggle -->
    <div
      class="cart-header"
      @click="toggleCart"
      role="button"
      :aria-expanded="isOpen"
      aria-controls="cart-body"
    >
      <div class="cart-header-left">
        <span class="mono">🛒 KERANJANG</span>
        <span class="cart-count mono">{{ cart.totalQty }} item</span>
      </div>
      <div class="cart-header-right">
        <span class="total-preview mono" v-if="!isOpen">{{ formatRupiah(cart.totalHarga) }}</span>
        <span class="toggle-icon" :class="{ rotated: isOpen }">▲</span>
      </div>
    </div>

    <!-- BODY — collapsible -->
    <div id="cart-body" class="cart-body" v-show="isOpen">
      <div class="cart-items">
        <p v-if="cart.isEmpty" class="empty-state mono">— Keranjang kosong —</p>

        <div v-for="(item, index) in cart.items" :key="item.name" class="cart-item">
          <img :src="item.img || `${base}images/logo.png`" :alt="item.name" />
          <div class="info">
            <strong>{{ item.name }}</strong>
            <p>{{ item.desc }}</p>
            <div class="qty">
              <button @click.stop="cart.changeQty(index, -1)" :aria-label="`Kurangi ${item.name}`">
                −
              </button>
              <span>{{ item.qty }}</span>
              <button @click.stop="cart.changeQty(index, 1)" :aria-label="`Tambah ${item.name}`">
                +
              </button>
            </div>
            <small>{{ formatRupiah(item.price * item.qty) }}</small>
          </div>
          <button
            class="remove-btn"
            @click.stop="cart.removeItem(index)"
            :aria-label="`Hapus ${item.name}`"
          >
            ✕
          </button>
        </div>
      </div>

      <div class="cart-footer">
        <span class="total-text">
          Total: <strong>{{ formatRupiah(cart.totalHarga) }}</strong>
        </span>
        <button class="btn-order" @click.stop="$emit('checkout')">Pesan via WhatsApp →</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const base = import.meta.env.BASE_URL
defineEmits(['checkout'])

const isOpen = ref(false)
const isFlashing = ref(false)

function toggleCart() {
  isOpen.value = !isOpen.value
}

// auto-buka cart + flash saat item baru ditambah
watch(
  () => cart.totalQty,
  (newVal, oldVal) => {
    if (newVal > oldVal) {
      isOpen.value = true
      isFlashing.value = true
      setTimeout(() => {
        isFlashing.value = false
      }, 400)
    }
  },
)

function formatRupiah(n) {
  return 'Rp' + n.toLocaleString('id-ID')
}
</script>

<style scoped>
.cart {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: var(--bg2);
  border-top: 1px solid var(--border);
  box-shadow: 0 -8px 40px rgba(0, 0, 0, 0.5);
  z-index: 200;
  transition: border-top-color 0.4s;
}
.cart.flash {
  border-top-color: var(--accent);
}

/* ===== HEADER ===== */
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  cursor: pointer;
  user-select: none;
  transition: background 0.2s;
}
.cart-header:hover {
  background: var(--bg3);
}

.cart-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.cart-count {
  background: var(--accent);
  color: #0b0d10;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 20px;
  letter-spacing: 0.06em;
}

.cart-header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.total-preview {
  font-size: 13px;
  color: var(--accent);
  letter-spacing: 0.04em;
}

.toggle-icon {
  font-size: 10px;
  color: var(--muted);
  transition: transform 0.3s ease;
  display: inline-block;
}
.toggle-icon.rotated {
  transform: rotate(180deg);
}

/* ===== BODY ===== */
.cart-body {
  border-top: 1px solid var(--border);
  animation: expandDown 0.25s ease;
}
@keyframes expandDown {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.cart-items {
  max-height: 200px;
  overflow-y: auto;
  padding: 8px 12px;
}

.empty-state {
  text-align: center;
  padding: 16px 0;
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.08em;
}

/* ===== CART ITEM ===== */
.cart-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 6px;
  border: 1px solid var(--border);
  background: var(--bg3);
  transition: border-color 0.2s;
}
.cart-item:hover {
  border-color: var(--accent2);
}

.cart-item img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--border);
  flex-shrink: 0;
}

.info {
  flex: 1;
  min-width: 0;
}
.info strong {
  display: block;
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.info p {
  font-size: 11px;
  color: var(--muted);
  margin-top: 2px;
}
.info small {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  display: block;
  margin-top: 4px;
}

.qty {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.qty button {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition:
    border-color 0.15s,
    background 0.15s;
}
.qty button:hover {
  border-color: var(--accent);
  background: rgba(198, 255, 0, 0.1);
  color: var(--accent);
}
.qty span {
  font-family: var(--font-mono);
  font-size: 13px;
  min-width: 20px;
  text-align: center;
}

.remove-btn {
  background: transparent;
  border: 1px solid transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 16px;
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  transition:
    color 0.15s,
    border-color 0.15s;
}
.remove-btn:hover {
  color: #ff4d4d;
  border-color: #ff4d4d;
}

/* ===== FOOTER ===== */
.cart-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-top: 1px solid var(--border);
  gap: 16px;
}

.total-text {
  font-size: 14px;
  color: var(--muted);
}
.total-text strong {
  font-family: var(--font-mono);
  font-size: 18px;
  color: var(--accent);
}

.btn-order {
  padding: 12px 24px;
  background: var(--accent);
  color: #0b0d10;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 14px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  letter-spacing: 0.03em;
  white-space: nowrap;
  transition:
    background 0.2s,
    transform 0.15s;
}
.btn-order:hover {
  background: #d4ff33;
  transform: translateY(-1px);
}
.btn-order:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@media (max-width: 600px) {
  .cart-footer {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .total-text {
    text-align: center;
  }
  .btn-order {
    width: 100%;
    text-align: center;
  }
}
</style>
