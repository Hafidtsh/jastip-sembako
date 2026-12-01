import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // state — hydrate dari localStorage
  const items = ref(JSON.parse(localStorage.getItem('gasmart-cart') || '[]'))

  // persist setiap kali items berubah
  function save() {
    localStorage.setItem('gasmart-cart', JSON.stringify(items.value))
  }

  // getters
  const totalQty = computed(() =>
    items.value.reduce((sum, item) => sum + item.qty, 0)
  )

  const totalHarga = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.qty, 0)
  )

  const isEmpty = computed(() => items.value.length === 0)

  // actions
  function addItem(product) {
    const existing = items.value.find((i) => i.name === product.name)
    if (existing) {
      existing.qty += 1
    } else {
      items.value.push({ ...product, qty: 1 })
    }
    save()
  }

  function changeQty(index, delta) {
    items.value[index].qty += delta
    if (items.value[index].qty <= 0) {
      items.value.splice(index, 1)
    }
    save()
  }

  function removeItem(index) {
    items.value.splice(index, 1)
    save()
  }

  function clearCart() {
    items.value = []
    save()
  }

  return {
    items,
    totalQty,
    totalHarga,
    isEmpty,
    addItem,
    changeQty,
    removeItem,
    clearCart,
  }
})
