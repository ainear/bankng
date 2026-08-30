import Link from "next/link";
import { PublicBadge } from "./public-badge";

export function ProductCard({
  product,
}: {
  product: {
    slug: string;
    name: string;
    shortDescription: string | null;
    bank: { slug: string; name: string };
    variants: Array<{ rates: Array<{ rateValue: number | string | { toString(): string } }> }>;
  };
}) {
  const topRate = product.variants.flatMap((variant) => variant.rates)[0];

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/15 bg-white/85 p-5 backdrop-blur-xl shadow-md shadow-emerald-500/5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/10">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-700 border border-slate-200/60">
            🏦 {product.bank.name}
          </span>
          {topRate && (
            <span className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-2.5 py-0.5 text-[11px] font-black text-white shadow-xs">
              {`${topRate.rateValue.toString()}%/năm`}
            </span>
          )}
        </div>

        {/* Product Title */}
        <h3 className="mt-3 text-base font-black text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mt-2 text-xs text-slate-500 font-medium leading-relaxed line-clamp-2">
          {product.shortDescription ?? "Gói sản phẩm tài chính ưu đãi với thủ tục xét duyệt hồ sơ nhanh gọn."}
        </p>
      </div>

      {/* Action links */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <Link
          className="font-extrabold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
          href={`/product/${product.slug}`}
        >
          <span>Xem chi tiết gói</span>
          <span>→</span>
        </Link>
        <Link
          className="font-bold text-slate-400 hover:text-slate-600 transition-colors"
          href={`/bank/${product.bank.slug}`}
        >
          Hồ sơ Ngân hàng
        </Link>
      </div>
    </div>
  );
}

