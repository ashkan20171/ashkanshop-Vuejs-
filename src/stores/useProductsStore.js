import { defineStore } from 'pinia'
import baseProducts from '../data/products.json'
import baseCategories from '../data/categories.json'
import { readJson, writeJson } from '../utils/storage'

const KEY = 'ashkan_shop_products_v1'

function priceOf(p) {
  return typeof p.salePrice === 'number' ? p.salePrice : p.price
}

function load(){
  const saved = readJson(KEY, null)
  if (!saved) return { products: baseProducts, categories: baseCategories }
  return {
    products: Array.isArray(saved.products) ? saved.products : baseProducts,
    categories: Array.isArray(saved.categories) ? saved.categories : baseCategories
  }
}
function persist(payload){
  writeJson(KEY, payload)
}

export const useProductsStore = defineStore('products', {
  state: () => {
    const init = load()
    return ({
      products: init.products,
      categories: init.categories,
      query: '',
      category: 'all',
      sort: 'featured',
      onlyInStock: false,
      minPrice: 0,
      maxPrice: 999999,
      minRating: 0,
      page: 1,
      pageSize: 12
    })
  },
  getters: {
    byId: (s) => (id) => s.products.find(p => String(p.id) === String(id)),
    priceBounds(state) {
      const prices = state.products.map(priceOf)
      const min = Math.floor(Math.min(...prices))
      const max = Math.ceil(Math.max(...prices))
      return { min, max }
    },
    filtered(state) {
      const q = state.query.trim().toLowerCase()
      let list = [...state.products]

      if (state.category !== 'all') {
        list = list.filter(p => p.category === state.category)
      }
      if (state.onlyInStock) {
        list = list.filter(p => p.stock > 0)
      }

      list = list.filter(p => {
        const pr = priceOf(p)
        return pr >= state.minPrice && pr <= state.maxPrice
      })

      if (state.minRating > 0) {
        list = list.filter(p => (p.rating || 0) >= state.minRating)
      }

      if (q) {
        list = list.filter(p => {
          const fa = (p.title?.fa || '') + ' ' + (p.description?.fa || '')
          const en = (p.title?.en || '') + ' ' + (p.description?.en || '')
          return (fa + ' ' + en).toLowerCase().includes(q)
        })
      }

      switch (state.sort) {
        case 'priceAsc':
          list.sort((a, b) => priceOf(a) - priceOf(b))
          break
        case 'priceDesc':
          list.sort((a, b) => priceOf(b) - priceOf(a))
          break
        case 'rating':
          list.sort((a, b) => (b.rating || 0) - (a.rating || 0))
          break
        case 'new':
          list.sort((a, b) => Number(b.id || 0) - Number(a.id || 0))
          break
        default:
          // featured: keep current order
          break
      }

      return list
    },
    pageCount(state) {
      return Math.max(1, Math.ceil(this.filtered.length / state.pageSize))
    },
    paged(state) {
      const start = (state.page - 1) * state.pageSize
      return this.filtered.slice(start, start + state.pageSize)
    }
  },
  actions: {
    setQuery(q) { this.query = q; this.page = 1 },
    setCategory(id) { this.category = id; this.page = 1 },
    setSort(s) { this.sort = s; this.page = 1 },
    toggleInStock() { this.onlyInStock = !this.onlyInStock; this.page = 1 },
    setPriceRange(min, max) { this.minPrice = min; this.maxPrice = max; this.page = 1 },
    setMinRating(r) { this.minRating = r; this.page = 1 },

    resetFilters() {
      this.query = ''
      this.category = 'all'
      this.sort = 'featured'
      this.onlyInStock = false
      const b = this.priceBounds
      this.minPrice = b.min
      this.maxPrice = b.max
      this.minRating = 0
      this.page = 1
    },
    setPage(p) {
      const clamped = Math.min(Math.max(1, p), this.pageCount)
      this.page = clamped
    },

    // ---- Admin helpers (front-only) ----
    save(){
      persist({ products: this.products, categories: this.categories })
    },
    resetCatalog(){
      this.products = [...baseProducts]
      this.categories = [...baseCategories]
      this.save()
    },
    upsertProduct(product){
      const idx = this.products.findIndex(p => String(p.id) === String(product.id))
      if (idx >= 0) this.products[idx] = { ...this.products[idx], ...product }
      else this.products.unshift(product)
      this.save()
    },
    deleteProduct(id){
      this.products = this.products.filter(p => String(p.id) !== String(id))
      this.save()
    }
  }
})
