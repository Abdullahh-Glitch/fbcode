import { useState, useEffect } from 'react'
import { categoryService } from '../services/categoryService'

export const useCategories = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await categoryService.getCategories()
      setCategories(data)
    } catch (err) {
      setError('Failed to fetch categories')
      console.error('Error fetching categories:', err)
    } finally {
      setLoading(false)
    }
  }

  const createCategory = async (name) => {
    try {
      const newCategory = await categoryService.createCategory(name)
      setCategories((prev) => [...prev, newCategory])
      return newCategory
    } catch (err) {
      setError('Failed to create category')
      console.error('Error creating category:', err)
      throw err
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  return {
    categories,
    loading,
    error,
    createCategory,
    refetch: fetchCategories,
  }
}
