export const BASE_URL = 'https://nova-ecommerce-wjuw.onrender.com/api'
export const TOKEN_KEY = 'token'
export const USER_KEY = 'user'

export const ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id) => `/products/${id}`,
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  PROFILE: '/auth/profile',
  ORDERS: '/orders',
}