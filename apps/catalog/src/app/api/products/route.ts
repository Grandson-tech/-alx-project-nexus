import { NextRequest } from 'next/server';
import { Product, ProductCategory, ProductsResponse } from '@/types/product';

const ALL_PRODUCTS: Product[] = Array.from({ length: 200 }).map((_, i) => {
  const categories: ProductCategory[] = ['electronics', 'fashion', 'home', 'sports', 'toys'];
  const category = categories[i % categories.length];
  const priceCents = 999 + (i % 50) * 199;
  const rating = (i % 10) / 2; // 0..4.5 in 0.5 steps
  return {
    id: String(i + 1),
    name: `${category.toUpperCase()} Item ${i + 1}`,
    description: `High quality ${category} product number ${i + 1}.`;
    imageUrl: `https://picsum.photos/seed/${i + 1}/600/400`,
    priceCents,
    category,
    rating,
  } satisfies Product;
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get('page') || '1');
  const pageSize = Math.min(Number(searchParams.get('pageSize') || '20'), 50);
  const category = searchParams.get('category') as ProductCategory | null;
  const sort = searchParams.get('sort') || 'price_asc'; // price_asc | price_desc | rating_desc | name_asc

  let filtered = ALL_PRODUCTS.slice();
  if (category) filtered = filtered.filter(p => p.category === category);

  switch (sort) {
    case 'price_desc':
      filtered.sort((a, b) => b.priceCents - a.priceCents);
      break;
    case 'rating_desc':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'name_asc':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      filtered.sort((a, b) => a.priceCents - b.priceCents);
  }

  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);
  const total = filtered.length;
  const hasMore = start + items.length < total;

  const body: ProductsResponse = { items, page, pageSize, total, hasMore };
  return Response.json(body);
}

