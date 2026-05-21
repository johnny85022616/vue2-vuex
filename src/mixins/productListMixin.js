// productListMixin
// 對應 Vue 3 的 useProductList composable
//
// Vue 3 composable 寫法：
//   const { products, categories, loading, error,
//           fetchProducts, fetchCategories,
//           fetchProductsByCategory, fetchSearchProducts } = useProductList()
//
// Vue 2 mixin 寫法：
//   mixins: [productListMixin]
//   → 以上所有 data 與 methods 自動合併進元件
import {
  getProducts,
  getCategories,
  getProductsByCategory,
  searchProducts,
} from '@/api/product'

// module-level 快取：整個 app 生命週期只打一次分類 API
// 對應 Vue 3 composable 的 let categoriesCache = null
let categoriesCache = null

export const productListMixin = {
  data() {
    return {
      products: [],
      categories: categoriesCache ?? [],
      loading: false,
      error: null,
    }
  },

  methods: {
    async fetchProducts(params) {
      this.loading = true
      this.error = null
      try {
        const res = await getProducts(params)
        this.products = res.data.products
      } catch (e) {
        this.error = e.message || '載入商品失敗'
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      if (categoriesCache) {
        this.categories = categoriesCache
        return
      }
      this.loading = true
      this.error = null
      try {
        const res = await getCategories()
        categoriesCache = res.data
        this.categories = categoriesCache
      } catch (e) {
        this.error = e.message || '載入分類失敗'
      } finally {
        this.loading = false
      }
    },

    async fetchProductsByCategory(category) {
      this.loading = true
      this.error = null
      try {
        const res = await getProductsByCategory(category)
        this.products = res.data.products
      } catch (e) {
        this.error = e.message || '載入分類商品失敗'
      } finally {
        this.loading = false
      }
    },

    async fetchSearchProducts(query) {
      this.loading = true
      this.error = null
      try {
        const res = await searchProducts(query)
        this.products = res.data.products
      } catch (e) {
        this.error = e.message || '搜尋失敗'
      } finally {
        this.loading = false
      }
    },
  },
}
