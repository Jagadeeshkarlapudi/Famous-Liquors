const BASE_URL = import.meta.env.VITE_API_BASE_URL

export const API_ENDPOINTS={
    categories: `${BASE_URL}/categories`,
    products: `${BASE_URL}/products`,
    featured: `${BASE_URL}/products/featured`,
    latest:`${BASE_URL}/products/latest`,
     productdetails: (slug) =>
    `${BASE_URL}/products/latest/${slug}`,
      productsByCategory: (id) =>
    `${BASE_URL}/categories/${id}/products`,
}