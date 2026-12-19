const request = async (params) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`/api/products?${query}`, {
    cache: "no-store",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to load products");
  }

  return data;
};

export const getProducts = () => request({});
export const getProductById = (id) =>
  request({ type: "product", id: String(id) });
export const getCategories = () => request({ type: "categories" });
export const getFlashSaleProducts = () => request({ type: "flash" });
export const getBestSellingProducts = (limit = 8) =>
  request({ type: "best", limit: String(limit) });
export const getNewArrivals = (limit = 8) =>
  request({ type: "new", limit: String(limit) });
export const searchProducts = (q) =>
  request({ type: "search", q });
export const getProductsByCategory = (category) =>
  request({ type: "category", category });
