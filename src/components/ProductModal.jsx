import React, { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';


const ProductModal = ({ 
  product, 
  categories, 
  onSave, 
  onClose, 
  onAddCategory 
}) => {
  const [formData, setFormData] = useState({
    categoryId: '',
    brand: '',
    description: '',
    barcode: '',
    defaultSalesPrice: undefined,
    openingStock: 0,
    currentStock: 0,
    minimumStock: 0,
    unit: '',
    isActive: true,
    addedBy: 'admin', // In real app, get from auth context
    updatedBy: 'admin',
    deleted: false
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        categoryId: product.categoryId,
        brand: product.brand,
        description: product.description,
        barcode: product.barcode,
        defaultSalesPrice: product.defaultSalesPrice,
        openingStock: product.openingStock,
        currentStock: product.currentStock,
        minimumStock: product.minimumStock,
        unit: product.unit,
        isActive: product.isActive,
        addedBy: product.addedBy,
        updatedBy: 'admin',
        deleted: product.deleted
      });
    }
  }, [product]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.categoryId) newErrors.categoryId = 'Category is required';
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.barcode.trim()) newErrors.barcode = 'Barcode is required';
    if (!formData.unit.trim()) newErrors.unit = 'Unit is required';
    if (formData.openingStock < 0) newErrors.openingStock = 'Opening stock cannot be negative';
    if (formData.currentStock < 0) newErrors.currentStock = 'Current stock cannot be negative';
    if (formData.minimumStock < 0) newErrors.minimumStock = 'Minimum stock cannot be negative';
    if (formData.defaultSalesPrice !== undefined && formData.defaultSalesPrice < 0) {
      newErrors.defaultSalesPrice = 'Price cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setSaving(true);
    try {
      await onSave(formData);
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-border">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground p-2 rounded-lg hover:bg-muted transition-all duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Category *
            </label>
            <div className="flex gap-2">
              <select
                value={formData.categoryId}
                onChange={(e) => handleChange('categoryId', e.target.value)}
                className={`flex-1 px-3 py-2 border rounded-lg bg-background text-foreground ${
                  errors.categoryId ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
              >
                <option value="">Select Category</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onAddCategory}
                className="px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 flex items-center gap-1"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
            {errors.categoryId && (
              <p className="text-destructive text-sm mt-1">{errors.categoryId}</p>
            )}
          </div>

          {/* Brand and Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Brand *
                </label>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => handleChange('brand', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-xl bg-card text-foreground transition-all duration-200 ${
                    errors.brand ? 'border-destructive focus:ring-destructive/20' : 'border-border focus:ring-primary/20'
                  } focus:outline-none focus:ring-2 focus:border-primary`}
                  placeholder="Enter brand name"
                />
                {errors.brand && (
                  <p className="text-destructive text-sm mt-1">{errors.brand}</p>
                )}
              </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Unit *
              </label>
              <input
                type="text"
                value={formData.unit}
                onChange={(e) => handleChange('unit', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground ${
                  errors.unit ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
                placeholder="e.g., piece, bottle, jar"
              />
              {errors.unit && (
                <p className="text-destructive text-sm mt-1">{errors.unit}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground ${
                errors.description ? 'border-destructive' : 'border-border'
              } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
              placeholder="Enter product description"
            />
            {errors.description && (
              <p className="text-destructive text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Barcode and Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Barcode *
              </label>
              <input
                type="text"
                value={formData.barcode}
                onChange={(e) => handleChange('barcode', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground font-mono ${
                  errors.barcode ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
                placeholder="Enter barcode"
              />
              {errors.barcode && (
                <p className="text-destructive text-sm mt-1">{errors.barcode}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Default Sales Price
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.defaultSalesPrice || ''}
                onChange={(e) => handleChange('defaultSalesPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
                className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground ${
                  errors.defaultSalesPrice ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
                placeholder="0.00"
              />
              {errors.defaultSalesPrice && (
                <p className="text-destructive text-sm mt-1">{errors.defaultSalesPrice}</p>
              )}
            </div>
          </div>

          {/* Stock Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Opening Stock *
              </label>
              <input
                type="number"
                min="0"
                value={formData.openingStock}
                onChange={(e) => handleChange('openingStock', parseInt(e.target.value) || 0)}
                className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground ${
                  errors.openingStock ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
              />
              {errors.openingStock && (
                <p className="text-destructive text-sm mt-1">{errors.openingStock}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Current Stock *
              </label>
              <input
                type="number"
                min="0"
                value={formData.currentStock}
                onChange={(e) => handleChange('currentStock', parseInt(e.target.value) || 0)}
                className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground ${
                  errors.currentStock ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
              />
              {errors.currentStock && (
                <p className="text-destructive text-sm mt-1">{errors.currentStock}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Minimum Stock *
              </label>
              <input
                type="number"
                min="0"
                value={formData.minimumStock}
                onChange={(e) => handleChange('minimumStock', parseInt(e.target.value) || 0)}
                className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground ${
                  errors.minimumStock ? 'border-destructive' : 'border-border'
                } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
              />
              {errors.minimumStock && (
                <p className="text-destructive text-sm mt-1">{errors.minimumStock}</p>
              )}
            </div>
          </div>

          {/* Is Active Toggle */}
          <div className="flex items-center space-x-3">
            <label className="text-sm font-medium text-foreground">
              Product Status
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => handleChange('isActive', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              <span className="ml-3 text-sm text-foreground">
                {formData.isActive ? 'Active' : 'Inactive'}
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-border text-foreground rounded-xl hover:bg-secondary transition-all duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-gradient-primary text-primary-foreground rounded-xl hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
            >
              {saving ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;