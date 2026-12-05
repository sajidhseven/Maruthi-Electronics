/**
 * Default Category & Subcategory definitions matching the storefront hierarchy.
 */
export const DEFAULT_SUBCATEGORIES_MAP = {
  'mobiles': [
    { name: 'Smartphones', slug: 'smartphones' },
    { name: 'Tablets & iPads', slug: 'tablets' },
  ],
  'laptops': [
    { name: 'All Laptops', slug: 'all-laptops' },
    { name: 'Gaming Laptops', slug: 'gaming-laptops' },
  ],
  'televisions': [
    { name: 'Smart TVs', slug: 'smart-tvs' },
    { name: 'OLED & QLED TVs', slug: 'oled-tvs' },
  ],
  'home-appliances': [
    { name: 'Washing Machines', slug: 'washing-machines' },
    { name: 'Refrigerators', slug: 'refrigerators' },
    { name: 'Air Conditioners', slug: 'air-conditioners' },
    { name: 'Iron Boxes', slug: 'iron-boxes' },
    { name: 'Vacuum Cleaners', slug: 'vacuum-cleaners' },
    { name: 'Trimmers & Grooming', slug: 'trimmers' },
    { name: 'Shavers & Trimmers', slug: 'shavers' },
  ],
  'kitchen-appliances': [
    { name: 'Blenders & Juicers', slug: 'blenders' },
    { name: 'Choppers', slug: 'choppers' },
    { name: 'Coffee Makers', slug: 'coffee-makers' },
    { name: 'Dosa Tawas & Pans', slug: 'dosa-pan' },
    { name: 'Kadai & Cookware', slug: 'kadai-items' },
    { name: 'Storage Containers', slug: 'storage-containers' },
    { name: 'Hot Boxes & Casseroles', slug: 'hot-boxes' },
    { name: 'Dinner Sets', slug: 'dinner-sets' },
    { name: 'Glassware', slug: 'glassware' },
    { name: 'Water Purifiers', slug: 'water-purifiers' },
    { name: 'Mixer Grinder', slug: 'mixer-grinders' },
    { name: 'Microwave & OTG', slug: 'microwave-otg' },
  ],
  'audio': [
    { name: 'Headphones & Earbuds', slug: 'headphones' },
    { name: 'Speakers & Soundbars', slug: 'speakers' },
  ],
  'furniture': [
    { name: 'All Furniture', slug: 'all-furniture' },
    { name: 'Living Room & Sofas', slug: 'living-room' },
    { name: 'Beds & Wardrobes', slug: 'bedroom' },
    { name: 'Office & Study Chairs', slug: 'office-furniture' },
    { name: 'Dining Sets & Tables', slug: 'dining-tables' },
  ],
};

/**
 * Seeds default subcategories into the Supabase categories table if none exist.
 *
 * @param {Object} supabase - Supabase client
 * @param {Array} existingCategories - List of categories already in Supabase
 * @returns {Promise<{ seeded: boolean, count: number, error?: string }>}
 */
export async function seedSubcategoriesIfMissing(supabase, existingCategories) {
  if (!supabase || !existingCategories) return { seeded: false, count: 0 };

  const mainCategories = existingCategories.filter((c) => !c.parent_id);
  const existingSubcategories = existingCategories.filter((c) => c.parent_id);

  // If subcategories already exist, no seeding required
  if (existingSubcategories.length > 0) {
    return { seeded: false, count: existingSubcategories.length };
  }

  if (mainCategories.length === 0) {
    return { seeded: false, count: 0, error: 'No main categories found in database.' };
  }

  const recordsToInsert = [];
  for (const main of mainCategories) {
    const list = DEFAULT_SUBCATEGORIES_MAP[main.slug] || [];
    for (const sub of list) {
      recordsToInsert.push({
        name: sub.name,
        slug: sub.slug,
        parent_id: main.id,
      });
    }
  }

  if (recordsToInsert.length === 0) {
    return { seeded: false, count: 0 };
  }

  try {
    const { data, error } = await supabase
      .from('categories')
      .upsert(recordsToInsert, { onConflict: 'slug' })
      .select();

    if (error) {
      console.error('Failed to auto-seed subcategories:', error);
      return { seeded: false, count: 0, error: error.message };
    }

    return { seeded: true, count: data?.length || recordsToInsert.length };
  } catch (err) {
    console.error('Auto-seed error:', err);
    return { seeded: false, count: 0, error: err.message };
  }
}

