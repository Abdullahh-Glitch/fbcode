import { useState, useEffect } from 'react'
import { productService } from '../services/productService'

export const useProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await productService.getProducts()
      setProducts(data)
    } catch (err) {
      setError('Failed to fetch products')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const createProduct = async (productData) => {
    try {
      const newProduct = await productService.createProduct(productData)
      setProducts((prev) => [...prev, newProduct])
      return newProduct
    } catch (err) {
      setError('Failed to create product')
      console.error('Error creating product:', err)
      throw err
    }
  }

  const updateProduct = async (id, productData) => {
    try {
      const updatedProduct = await productService.updateProduct(id, productData)
      setProducts((prev) => prev.map((p) => (p.id === id ? updatedProduct : p)))
      return updatedProduct
    } catch (err) {
      setError('Failed to update product')
      console.error('Error updating product:', err)
      throw err
    }
  }

  const deleteProduct = async (id) => {
    try {
      await productService.deleteProduct(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError('Failed to delete product')
      console.error('Error deleting product:', err)
      throw err
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return {
    products,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    refetch: fetchProducts,
  }
}
