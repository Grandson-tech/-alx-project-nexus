import { Product } from '@/types/product';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition border border-gray-100 overflow-hidden">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2" title={product.name}>{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-bold">${(product.priceCents/100).toFixed(2)}</span>
          <span className="text-xs text-yellow-600" aria-label={`Rating ${product.rating} out of 5`}>★ {product.rating.toFixed(1)}</span>
        </div>
        <span className="inline-block mt-2 px-2 py-0.5 text-[10px] rounded bg-gray-100 text-gray-600 uppercase tracking-wide">{product.category}</span>
      </div>
    </div>
  );
}

