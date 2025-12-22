import { createContext, useContext, useState, useCallback, useEffect } from "react";
import api from "../api/axios";

const ProductContext = createContext(null);

const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes in milliseconds

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Cache metadata
  const [productsCacheTime, setProductsCacheTime] = useState(null);
  const [categoriesCacheTime, setCategoriesCacheTime] = useState(null);
  const [isFetchingProducts, setIsFetchingProducts] = useState(false);
  const [isFetchingCategories, setIsFetchingCategories] = useState(false);

  // Check if cache is still valid
  const isCacheValid = (cacheTime, duration = CACHE_DURATION) => {
    if (!cacheTime) return false;
    return Date.now() - cacheTime < duration;
  };

  // Fetch products with caching
  const fetchProducts = useCallback(async (forceRefresh = false) => {
    // If cache is valid and not forcing refresh, use cached data
    if (!forceRefresh && isCacheValid(productsCacheTime) && products.length > 0) {
      return;
    }

    // Prevent duplicate requests
    if (isFetchingProducts) return;

    setIsFetchingProducts(true);
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/product/products");
      setProducts(data.Products || data.products || []);
      setProductsCacheTime(Date.now());
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products");
    } finally {
      setLoading(false);
      setIsFetchingProducts(false);
    }
  }, [productsCacheTime, products.length, isFetchingProducts]);

  // Fetch categories with caching
  const fetchCategories = useCallback(async (forceRefresh = false) => {
    // If cache is valid and not forcing refresh, use cached data
    if (!forceRefresh && isCacheValid(categoriesCacheTime) && categories.length > 0) {
      return;
    }

    // Prevent duplicate requests
    if (isFetchingCategories) return;

    setIsFetchingCategories(true);

    try {
      const { data } = await api.get("/cat/admin");
      setCategories(data.AllCats || data.categories || []);
      setCategoriesCacheTime(Date.now());
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setIsFetchingCategories(false);
    }
  }, [categoriesCacheTime, categories.length, isFetchingCategories]);

  // Fetch single product (not cached, always fresh)
  const fetchProductById = useCallback(async (id) => {
    try {
      const { data } = await api.get(`/product/${id}`);
      return data.product;
    } catch (err) {
      console.error("Error fetching product:", err);
      throw err;
    }
  }, []);

  // Clear cache manually
  const clearCache = useCallback(() => {
    setProducts([]);
    setCategories([]);
    setProductsCacheTime(null);
    setCategoriesCacheTime(null);
  }, []);

  // Get cache status for debugging
  const getCacheStatus = useCallback(() => {
    return {
      products: {
        cached: products.length > 0,
        count: products.length,
        cacheAge: productsCacheTime ? Date.now() - productsCacheTime : null,
        isValid: isCacheValid(productsCacheTime),
      },
      categories: {
        cached: categories.length > 0,
        count: categories.length,
        cacheAge: categoriesCacheTime ? Date.now() - categoriesCacheTime : null,
        isValid: isCacheValid(categoriesCacheTime),
      },
    };
  }, [products.length, productsCacheTime, categories.length, categoriesCacheTime]);

  const value = {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    fetchCategories,
    fetchProductById,
    clearCache,
    getCacheStatus,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error("useProduct must be used within a ProductProvider");
  }
  return ctx;
};
