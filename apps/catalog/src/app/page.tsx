"use client";
import { useEffect, useMemo, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchProducts, nextPage, setCategory, setSort } from '@/store/productsSlice';
import ProductCard from '@/components/ProductCard';

const CATEGORIES = ['all', 'electronics', 'fashion', 'home', 'sports', 'toys'] as const;
const SORTS = [
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating_desc', label: 'Top Rated' },
  { value: 'name_asc', label: 'Name A-Z' },
] as const;

export default function Home() {
  const dispatch = useAppDispatch();
  const { items, loading, hasMore, category, sort, page } = useAppSelector(s => s.products);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch, category, sort, page]);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const el = sentinelRef.current;
    const observer = new IntersectionObserver((entries) => {
      const first = entries[0];
      if (first.isIntersecting && hasMore && !loading) {
        dispatch(nextPage());
      }
    }, { rootMargin: '300px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, [dispatch, hasMore, loading]);

  const handleCategory = (val: string) => {
    dispatch(setCategory(val === 'all' ? undefined : (val as any)));
  };

  const handleSort = (val: string) => {
    dispatch(setSort(val as any));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <h1 className="text-xl font-bold">Product Catalog</h1>
          <div className="flex gap-2">
            <select aria-label="Category" value={category || 'all'} onChange={(e) => handleCategory(e.target.value)} className="border rounded px-2 py-1 text-sm">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select aria-label="Sort" value={sort} onChange={(e) => handleSort(e.target.value)} className="border rounded px-2 py-1 text-sm">
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        {items.length === 0 && !loading && (
          <div className="text-center text-gray-600 py-20">No products found.</div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {(loading || hasMore) && (
          <div ref={sentinelRef} className="py-6 text-center text-sm text-gray-500">
            {loading ? 'Loading…' : 'Scroll to load more'}
          </div>
        )}
      </main>
    </div>
  );
}
