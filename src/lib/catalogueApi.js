import { supabase } from './supabase';
import { getProductImageUrl } from './images';

const PAGE_SIZE = 500;

async function fetchAll(queryFactory) {
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await queryFactory().range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < PAGE_SIZE) break;
  }
  return rows;
}

// Desired navbar display order for main categories
const CATEGORY_ORDER = [
  'mobiles',
  'laptops',
  'televisions',
  'home-appliances',
  'kitchen-appliances',
  'furniture',
  'gift-items',
  'audio',
];

export async function fetchCategories() {
  if (!supabase) throw new Error('Supabase is not configured.');
  const rows = await fetchAll(() => supabase.from('categories').select('id,name,slug,parent_id').order('name'));
  const mains = rows.filter((row) => !row.parent_id);
  // Sort mains by the desired order; any unknown slugs go to the end alphabetically
  mains.sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a.slug);
    const bi = CATEGORY_ORDER.indexOf(b.slug);
    if (ai === -1 && bi === -1) return a.name.localeCompare(b.name);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
  return mains.map((main) => ({
    ...main,
    subcategories: rows.filter((row) => row.parent_id === main.id),
  }));
}

export async function fetchProducts() {
  if (!supabase) throw new Error('Supabase is not configured.');
  const rows = await fetchAll(() => supabase
    .from('products')
    .select('id,name,brand,image_url,description,category_id,created_at,category:categories!products_category_id_fkey(id,name,slug,parent_id)')
    .order('created_at', { ascending: false }));
  return rows.map(normalizeProduct);
}

export function normalizeProduct(row) {
  const category = Array.isArray(row.category) ? row.category[0] : row.category;
  return {
    id: row.id,
    name: row.name || 'Unnamed product',
    brand: row.brand || 'Maruthi',
    image: getProductImageUrl(row.image_url),
    category: category?.name || 'Uncategorized',
    categorySlug: category?.slug || '',
    categoryId: row.category_id,
    parentCategoryId: category?.parent_id || null,
    rating: Number(row.rating) || 0,
    reviews: Number(row.reviews ?? row.review_count) || 0,
    description: row.description || '',
    createdAt: row.created_at,
  };
}

export async function fetchCategoryWithProducts(categorySlug) {
  const categories = await fetchCategories();
  const category = categories.find((item) => item.slug === categorySlug || item.id === categorySlug);
  if (!category) return { category: null, products: [] };
  const products = await fetchProducts();
  const subcategories = category.subcategories.map((sub) => ({
    ...sub,
    icon: '📦',
    bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
    products: products.filter((product) => product.categoryId === sub.id),
  }));
  return { category: { ...category, subcategories }, products };
}

export async function searchDatabaseProducts(query) {
  const clean = (query || '').trim().toLowerCase();
  if (!clean) return [];
  const products = await fetchProducts();
  const tokens = clean.split(/\s+/);
  return products.map((product) => {
    const name = product.name.toLowerCase();
    const brand = product.brand.toLowerCase();
    const category = product.category.toLowerCase();
    let score = name.includes(clean) ? 30 : 0;
    if (brand.includes(clean)) score += 20;
    if (category.includes(clean)) score += 10;
    for (const token of tokens) {
      if (name.includes(token)) score += 10;
      else if (brand.includes(token) || category.includes(token)) score += 5;
    }
    return { product, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).map((item) => item.product);
}

export async function fetchProductsForCategory(categoryId, subcategoryId) {
  const categories = await fetchCategories();
  const category = categories.find((item) => item.slug === categoryId || item.id === categoryId);
  if (!category) return { category: null, subcategory: null, products: [] };
  const subcategory = category.subcategories.find((item) => item.slug === subcategoryId || item.id === subcategoryId);
  if (!subcategory) return { category, subcategory: null, products: [] };
  const products = await fetchProducts();
  return { category, subcategory, products: products.filter((product) => product.categoryId === subcategory.id) };
}
