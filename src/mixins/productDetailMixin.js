// productDetailMixin
// 對應 Vue 3 的 useProductDetail composable
//
// Vue 3 composable 寫法：
//   const { product, loading, error, fetchProductById } = useProductDetail()
//
// Vue 2 mixin 寫法：
//   mixins: [productDetailMixin]
//   → this.product / this.loading / this.error / this.fetchProductById() 自動可用
import { getProductById } from '@/api/product'

export const productDetailMixin = {
  data() {
    return {
      product: null,
      loading: false,
      error: null,
    }
  },

  methods: {
    async fetchProductById(id) {
      this.loading = true
      this.error = null
      this.product = null
      try {
        const res = await getProductById(id)
        this.product = res.data
      } catch (e) {
        this.error = e.message || '載入商品詳情失敗'
      } finally {
        this.loading = false
      }
    },
  },
}
