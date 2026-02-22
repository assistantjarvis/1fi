import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export const fetchProducts = (params = {}) =>
  api.get('/products', { params });

export const fetchProductBySlug = (slug) =>
  api.get(`/products/${slug}`);

export const fetchProductVariant = (slug, params = {}) =>
  api.get(`/products/${slug}/variant`, { params });

export const fetchEmiPlans = (slug, variantId) =>
  api.get(`/products/${slug}/emi-plans`, { params: { variantId } });

export default api;
