import React, { useState } from 'react';
import { Plus, Search, Filter, Package } from 'lucide-react';
import ProductTable from '../components/ProductTable';
import ProductModal from '../components/ProductModal';
import CategoryModal from '../components/CategoryModal';
import ConfirmDialog from '../components/ConfirmDialog';
import DarkModeToggle from '../components/DarkModeToggle';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { getProducts } from '../hooks/productApi';

const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const { products, loading, error, createProduct, updateProduct, deleteProduct } = useProducts();
  const { categories, loading: categoriesLoading, createCategory } = useCategories();
  

  const filteredProducts = async () => {
    const productsData = await getProducts();
    return productsData;
  }

  const handleAddProduct = async() => {
    const productsData = await getProducts();    
    console.log(productsData);
    setSelectedProduct(null);
    setShowProductModal(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleDeleteProduct = (product) => {
    setProductToDelete(product);
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (productToDelete) {
      await deleteProduct(productToDelete.id);
      setShowDeleteDialog(false);
      setProductToDelete(null);
    }
  };

  const handleSaveProduct = async (productData) => {
    if (selectedProduct) {
      await updateProduct(selectedProduct.id, productData);
    } else {
      await createProduct(productData);
    }
    setShowProductModal(false);
    setSelectedProduct(null);
  };

  const handleSaveCategory = async (categoryName) => {
    await createCategory(categoryName);
    setShowCategoryModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center bg-card p-8 rounded-lg shadow-lg max-w-md mx-auto">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="h-8 w-8 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold text-destructive mb-2">Error Loading Products</h2>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Package className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Barber Shop POS</h1>
            </div>
            <div className="flex items-center space-x-6">
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-primary font-medium hover:text-primary-hover transition-colors">Products</a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Sales</a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Inventory</a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Reports</a>
              </nav>
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="bg-gradient-card rounded-2xl p-8 shadow-lg border border-border">
            <h2 className="text-3xl font-bold text-foreground mb-2">Products</h2>
            <p className="text-muted-foreground">Manage your barber shop inventory and products</p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input
              type="text"
              placeholder="Search products by name, brand, or barcode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary shadow-sm transition-all duration-200"
            />
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 border border-border rounded-xl text-foreground hover:bg-secondary hover:border-secondary transition-all duration-200 flex items-center gap-2 font-medium">
              <Filter className="h-4 w-4" />
              Filter
            </button>
            <button
              onClick={handleAddProduct}
              className="px-6 py-3 bg-gradient-primary text-primary-foreground rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2 font-medium"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </button>
          </div>
        </div>

        {/* Products Table */}
        <ProductTable
          products={products.filter(product =>
            product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.barcode.toLowerCase().includes(searchTerm.toLowerCase())
          )}
          categories={categories}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />

        {/* Modals */}
        {showProductModal && (
          <ProductModal
            product={selectedProduct}
            categories={categories}
            onSave={handleSaveProduct}
            onClose={() => {
              setShowProductModal(false);
              setSelectedProduct(null);
            }}
            onAddCategory={() => setShowCategoryModal(true)}
          />
        )}

        {showCategoryModal && (
          <CategoryModal
            onSave={handleSaveCategory}
            onClose={() => setShowCategoryModal(false)}
          />
        )}

        {showDeleteDialog && productToDelete && (
          <ConfirmDialog
            title="Delete Product"
            message={`Are you sure you want to delete "${productToDelete.description}"? This action cannot be undone.`}
            onConfirm={handleConfirmDelete}
            onCancel={() => {
              setShowDeleteDialog(false);
              setProductToDelete(null);
            }}
          />
        )}
      </main>
    </div>
  );
};

export default ProductsPage;
