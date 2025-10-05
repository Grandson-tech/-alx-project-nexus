export type ProductCategory =
  | 'electronics'
  | 'fashion'
  | 'home'
  | 'sports'
  | 'toys';

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  priceCents: number;
  category: ProductCategory;
  rating: number; // 0-5
}

export interface ProductsResponse {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

