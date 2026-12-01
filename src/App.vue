<template>
  <NavBar />
  <HeroSection />
  <ProdukGrid />
  <InfoStrip />
  <OrderForm ref="orderFormRef" />
  <RulesSection />
  <FooterSection />
  <FloatingCart @checkout="handleCheckout" />
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

import NavBar from '@/components/NavBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProdukGrid from '@/components/ProdukGrid.vue'
import InfoStrip from '@/components/InfoStrip.vue'
import OrderForm from '@/components/OrderForm.vue'
import RulesSection from '@/components/RulesSection.vue'
import FooterSection from '@/components/FooterSection.vue'
import FloatingCart from '@/components/FloatingCart.vue'

const cart = useCartStore()
const orderFormRef = ref(null)

function handleCheckout() {
  // validasi form dulu
  const valid = orderFormRef.value?.validate()
  if (!valid) {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }

  if (cart.isEmpty) {
    alert('⚠️ Keranjang masih kosong, tambahkan produk dulu!')
    return
  }

  const nama = orderFormRef.value.nama.trim()
  const alamat = orderFormRef.value.alamat.trim()

  let text = '🔥 *Pesanan Gas LPG — GasMart*%0A%0A'
  let total = 0

  cart.items.forEach((item, i) => {
    const subtotal = item.price * item.qty
    total += subtotal
    text += `${i + 1}. ${item.name} ×${item.qty}%0A`
    text += `   Rp${subtotal.toLocaleString('id-ID')}%0A`
  })

  text += `%0A🚚 Ongkir: *Gratis*%0A`
  text += `💰 *Total: Rp${total.toLocaleString('id-ID')}*%0A%0A`
  text += `👤 Nama: ${nama}%0A`
  text += `📍 Alamat: ${alamat}%0A%0A`
  text += `🔁 _Siapkan tabung kosong untuk isi ulang_`

  window.open('https://wa.me/62895394023138?text=' + text)

  // kosongkan cart setelah order
  cart.clearCart()
}
</script>
