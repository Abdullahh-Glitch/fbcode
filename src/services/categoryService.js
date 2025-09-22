// Mock API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
let mockCategories = [
  {
    id: '1',
    name: 'Tools & Equipment',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Hair Products',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Shaving Products',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Accessories',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const categoryService = {
  async getCategories() {
    await delay(300);
    return mockCategories;
  },

  async createCategory(name) {
    await delay(200);
    const newCategory = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString()
    };
    mockCategories.push(newCategory);
    return newCategory;
  }
};
