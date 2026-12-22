import type { Product, VariantOption } from '~/types'

/** Sepet işlemleri + kullanıcıya geri bildirim. Store yalnızca veriyi, bu dosya akışı bilir. */
export const useCart = () => {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  const addProduct = (product: Product, quantity = 1, variant?: VariantOption): void => {
    const result = cart.add(product, quantity, variant ?? product.variants?.options[0])
    if (result === 'out-of-stock') toast.error(`${product.name} şu an stokta yok.`)
    else if (result === 'limited') toast.info(`Stok sınırı nedeniyle en fazla ${product.stock} adet eklenebildi.`)
    else ui.open('mini-cart')
  }

  const submitCoupon = (code: string): boolean => {
    const applied = cart.applyCoupon(code)
    if (applied) toast.success('İndirim kodu uygulandı.')
    return applied
  }

  return { cart, addProduct, submitCoupon }
}
