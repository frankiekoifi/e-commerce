import { Product } from '../types';

export const products: Product[] = [
  // Clothing
  {
    id: 1,
    name: 'Classic White T-Shirt',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    category: 'clothing',
    subcategory: 'T-Shirts',
    rating: 4.5,
    reviews: 128,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Navy'],
    description: 'Premium cotton classic fit t-shirt. Perfect for everyday wear.',
    isNew: true
  },
  {
    id: 2,
    name: 'Slim Fit Denim Jeans',
    price: 7999,
    originalPrice: 9999,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop',
    category: 'clothing',
    subcategory: 'Jeans',
    rating: 4.8,
    reviews: 256,
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black', 'Gray'],
    description: 'Modern slim fit jeans with stretch comfort technology.',
    isSale: true
  },
  {
    id: 3,
    name: 'Casual Hoodie',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop',
    category: 'clothing',
    subcategory: 'Hoodies',
    rating: 4.6,
    reviews: 89,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black', 'Navy', 'Burgundy'],
    description: 'Cozy fleece-lined hoodie with kangaroo pocket.'
  },
  {
    id: 4,
    name: 'Summer Floral Dress',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop',
    category: 'clothing',
    subcategory: 'Dresses',
    rating: 4.7,
    reviews: 167,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Floral Blue', 'Floral Pink', 'Floral Yellow'],
    description: 'Light and breezy summer dress with beautiful floral pattern.',
    isNew: true
  },
  {
    id: 5,
    name: 'Leather Bomber Jacket',
    price: 19999,
    originalPrice: 24999,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    category: 'clothing',
    subcategory: 'Jackets',
    rating: 4.9,
    reviews: 78,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown'],
    description: 'Genuine leather bomber jacket with quilted lining.',
    isSale: true
  },
  {
    id: 6,
    name: 'Cashmere Sweater',
    price: 14999,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop',
    category: 'clothing',
    subcategory: 'Sweaters',
    rating: 4.8,
    reviews: 92,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Camel', 'Navy', 'Gray'],
    description: 'Luxuriously soft 100% cashmere sweater.'
  },
  // Shoes
  {
    id: 7,
    name: 'Classic White Sneakers',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
    category: 'shoes',
    subcategory: 'Sneakers',
    rating: 4.7,
    reviews: 342,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Gray'],
    description: 'Clean and versatile sneakers for everyday style.',
    isNew: true
  },
  {
    id: 8,
    name: 'Running Performance Shoes',
    price: 12999,
    originalPrice: 15999,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
    category: 'shoes',
    subcategory: 'Athletic',
    rating: 4.6,
    reviews: 189,
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['Red/Black', 'Blue/White', 'Black/White'],
    description: 'Lightweight running shoes with responsive cushioning.',
    isSale: true
  },
  {
    id: 9,
    name: 'Leather Oxford Shoes',
    price: 17999,
    image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400&h=500&fit=crop',
    category: 'shoes',
    subcategory: 'Formal',
    rating: 4.8,
    reviews: 67,
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Brown', 'Black', 'Tan'],
    description: 'Handcrafted leather oxford shoes for formal occasions.'
  },
  {
    id: 10,
    name: 'Canvas Slip-Ons',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=500&fit=crop',
    category: 'shoes',
    subcategory: 'Casual',
    rating: 4.4,
    reviews: 234,
    sizes: ['5', '6', '7', '8', '9', '10', '11'],
    colors: ['Navy', 'Black', 'White', 'Red'],
    description: 'Comfortable canvas slip-ons perfect for casual outings.'
  },
  {
    id: 11,
    name: 'Ankle Boots',
    price: 15999,
    originalPrice: 18999,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop',
    category: 'shoes',
    subcategory: 'Boots',
    rating: 4.7,
    reviews: 156,
    sizes: ['5', '6', '7', '8', '9', '10'],
    colors: ['Black', 'Brown', 'Tan'],
    description: 'Stylish ankle boots with comfortable block heel.',
    isSale: true
  },
  {
    id: 12,
    name: 'High-Top Basketball Shoes',
    price: 13999,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop',
    category: 'shoes',
    subcategory: 'Athletic',
    rating: 4.5,
    reviews: 278,
    sizes: ['7', '8', '9', '10', '11', '12', '13'],
    colors: ['Black/Red', 'White/Blue', 'All Black'],
    description: 'High-top basketball shoes with superior ankle support.',
    isNew: true
  }
];

export const categories = [
  { name: 'All', value: 'all' },
  { name: 'Clothing', value: 'clothing' },
  { name: 'Shoes', value: 'shoes' }
];

export const subcategories = {
  clothing: ['All', 'T-Shirts', 'Jeans', 'Hoodies', 'Dresses', 'Jackets', 'Sweaters'],
  shoes: ['All', 'Sneakers', 'Athletic', 'Formal', 'Casual', 'Boots']
};
