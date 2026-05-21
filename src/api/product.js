import axios from 'axios'

// 建立統一的 axios instance
const http = axios.create({
  baseURL: 'https://dummyjson.com',
})

export const getProducts = ({ limit = 20, skip = 0 } = {}) =>
  http.get('/products', { params: { limit, skip } })

export const getProductById = (id) =>
  http.get(`/products/${id}`)

export const getCategories = () =>
  http.get('/products/categories')

export const getProductsByCategory = (category) =>
  http.get(`/products/category/${category}`)

export const searchProducts = (query) =>
  http.get('/products/search', { params: { q: query } })
