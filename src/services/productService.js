// Mock API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
let mockProducts = [
  {
    id: '1',
    categoryId: '1',
    brand: 'Wahl',
    description: 'Professional Hair Clipper Set',
    barcode: '123456789012',
    defaultSalesPrice: 150.00,
    openingStock: 50,
    currentStock: 42,
    minimumStock: 10,
    unit: 'piece',
    isActive: true,
    addedBy: 'admin',
    updatedBy: 'admin',
    addedDate: '2024-01-15T10:30:00Z',
    updatedDate: '2024-01-20T14:45:00Z',
    deleted: false
  },
  {
    id: '2',
    categoryId: '2',
    brand: 'American Crew',
    description: 'Pomade Strong Hold',
    barcode: '234567890123',
    defaultSalesPrice: 25.00,
    openingStock: 100,
    currentStock: 85,
    minimumStock: 20,
    unit: 'bottle',
    isActive: true,
    addedBy: 'admin',
    updatedBy: 'admin',
    addedDate: '2024-01-10T09:15:00Z',
    updatedDate: '2024-01-18T16:20:00Z',
    deleted: false
  },
  {
    id: '3',
    categoryId: '2',
    brand: 'Baxter of California',
    description: 'Clay Pomade',
    barcode: '345678901234',
    defaultSalesPrice: 30.00,
    openingStock: 75,
    currentStock: 68,
    minimumStock: 15,
    unit: 'jar',
    isActive: true,
    addedBy: 'admin',
    updatedBy: 'admin',
    addedDate: '2024-01-12T11:00:00Z',
    updatedDate: '2024-01-19T13:30:00Z',
    deleted: false
  }
];

export const productService = {
  async getProducts() {
    await delay(500);
    return mockProducts.filter(product => !product.deleted);
  },

  async createProduct(productData) {
    await delay(300);
    const newProduct = {
      id: Date.now().toString(),
      ...productData,
      addedDate: new Date().toISOString(),
      updatedDate: new Date().toISOString()
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  async updateProduct(id, productData) {
    await delay(300);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Product not found');
    }
    
    const updatedProduct = {
      ...mockProducts[index],
      ...productData,
      updatedDate: new Date().toISOString()
    };
    
    mockProducts[index] = updatedProduct;
    return updatedProduct;
  },

  async deleteProduct(id) {
    await delay(200);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Product not found');
    }
    
    mockProducts[index] = {
      ...mockProducts[index],
      deleted: true,
      isActive: false,
      updatedDate: new Date().toISOString()
    };
  }
};
