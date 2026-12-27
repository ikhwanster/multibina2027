import { useState } from 'react';
import { Microscope } from 'lucide-react';
import type { ProductItem } from '../types/catalog';

interface CatalogImageProps {
  product: ProductItem;
  className?: string;
}

export function CatalogImage({
  product,
  className = 'h-full w-full object-contain',
}: CatalogImageProps) {
  const [failed, setFailed] = useState(false);

  if (!product.image || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F1F5F9] p-4 text-center">
        <Microscope className="h-8 w-8 text-slate-400" aria-hidden="true" />
        <span className="mt-2 font-mono text-[11px] text-slate-500 tabular-nums">
          {product.sku}
        </span>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.nama}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
