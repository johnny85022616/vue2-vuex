<template>
  <div class="min-h-screen bg-cream">
    <Navbar />

    <div class="max-w-6xl mx-auto px-8 py-16">

      <!-- 頁面標題 -->
      <div class="flex items-baseline gap-5 mb-10">
        <span class="text-[0.7rem] font-medium tracking-[0.2em] text-gold border border-gold py-[0.2rem] px-[0.6rem]">
          PRODUCTS
        </span>
        <h1 class="font-display text-[2rem] font-semibold text-ink">所有商品</h1>
      </div>

      <!-- 搜尋框 -->
      <div class="mb-8">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜尋商品..."
          class="w-full sm:w-80 border border-border bg-cream text-ink text-sm px-4 py-2.5 outline-none focus:border-ink transition-colors duration-200 placeholder:text-muted"
          @keyup.enter="doSearch"
        />
      </div>

      <!-- 分類標籤 -->
      <div class="flex flex-wrap gap-2 mb-10">
        <button
          class="text-xs font-medium tracking-[0.05em] px-4 py-1.5 border transition-colors duration-200"
          :class="activeCategory === '' ? 'bg-ink text-cream border-ink' : 'bg-cream text-ink border-border hover:border-ink'"
          @click="selectCategory('')"
        >
          全部
        </button>
        <button
          v-for="cat in categories"
          :key="cat.slug"
          class="text-xs font-medium tracking-[0.05em] px-4 py-1.5 border capitalize transition-colors duration-200"
          :class="activeCategory === cat.slug ? 'bg-ink text-cream border-ink' : 'bg-cream text-ink border-border hover:border-ink'"
          @click="selectCategory(cat.slug)"
        >
          {{ cat.name }}
        </button>
      </div>

      <!-- 載入中 skeleton -->
      <div v-if="loading" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="n in 8" :key="n" class="animate-pulse bg-border aspect-[3/4]" />
      </div>

      <!-- 錯誤 -->
      <p v-else-if="error" class="text-red-700 text-sm">{{ error }}</p>

      <!-- 無結果 -->
      <p v-else-if="products.length === 0" class="text-muted text-sm">找不到符合的商品。</p>

      <!-- 商品格 -->
      <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>

    </div>
  </div>
</template>

<script>
// Vue 2 Options API + Mixin
// 對應 Vue 3：
//   import { useProductList } from '@/composables/useProductList'
//   const { products, categories, loading, error,
//           fetchProducts, fetchCategories,
//           fetchProductsByCategory, fetchSearchProducts } = useProductList()
import Navbar from '@/components/Navbar.vue'
import ProductCard from '@/components/ProductCard.vue'
import { productListMixin } from '@/mixins'

export default {
  name: 'ProductListView',

  components: { Navbar, ProductCard },

  // productListMixin 提供：products, categories, loading, error
  // 以及：fetchProducts, fetchCategories, fetchProductsByCategory, fetchSearchProducts
  mixins: [productListMixin],

  data() {
    return {
      activeCategory: '',
      searchQuery: '',
    }
  },

  watch: {
    '$route.query.category': {
      immediate: true,
      handler(cat) {
        this.activeCategory = cat ?? ''
        if (cat) {
          this.fetchProductsByCategory(cat)
        } else {
          this.fetchProducts()
        }
      },
    },
  },

  mounted() {
    this.fetchCategories()
  },

  methods: {
    selectCategory(slug) {
      this.searchQuery = ''
      this.$router.replace({ query: slug ? { category: slug } : {} })
    },

    doSearch() {
      const val = this.searchQuery.trim()
      if (val) {
        this.activeCategory = ''
        this.$router.replace({ query: {} })
        this.fetchSearchProducts(val)
      } else {
        this.fetchProducts()
      }
    },
  },
}
</script>
