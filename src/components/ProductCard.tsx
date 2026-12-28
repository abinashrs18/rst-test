import { ArrowUpRight } from 'lucide-react';
import { ProductItem } from '../types';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
  layout?: 'grid' | 'list';
}

export function ProductCard({ product, onSelect, layout = 'grid' }: ProductCardProps) {
  if (layout === 'list') {
    return (
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="w-full text-left group bg-white border border-slate-200 rounded-lg p-4 sm:p-5 hover:border-[#0F4C81]/50 hover:shadow-sm transition-all duration-150 flex flex-col sm:flex-row sm:items-center gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81]"
      >
        <div className="w-full sm:w-28 h-28 shrink-0 bg-white rounded-md border border-slate-100 p-3 flex items-center justify-center overflow-hidden">
          <SafeImage
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </div>
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#0F4C81]">{product.brandName}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.categoryName}</span>
          </div>
          <h3 className="text-base font-semibold text-[#0B1220] group-hover:text-[#0F4C81] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2">{product.shortDesc}</p>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] shrink-0 whitespace-nowrap">
          <span>View Specs</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group h-full w-full text-left bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-[#0F4C81]/50 hover:shadow-md transition-all duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81]"
    >
      <div className="aspect-[4/3] w-full bg-white p-6 flex items-center justify-center border-b border-slate-100 overflow-hidden">
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
          <span className="font-semibold text-[#0F4C81]">{product.brandName}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.categoryName}</span>
        </div>
        <h3 className="text-[16px] font-semibold text-[#0B1220] group-hover:text-[#0F4C81] transition-colors leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1 leading-relaxed">
          {product.shortDesc}
        </p>
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B1220]">
          <span className="font-mono-num text-slate-500">{product.model}</span>
          <span className="inline-flex items-center gap-1 text-[#0F4C81]">
            Specifications
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
