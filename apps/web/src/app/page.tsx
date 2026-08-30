import Link from "next/link";
import { prisma } from "@bankng/db";
import { getRateMatrix } from "@/modules/public/rate-matrix";
import { BankTicker } from "@/components/bank-ticker";
import { HomepageLeadForm } from "@/modules/public/components/homepage-lead-form";
import { HeroSearchWidget } from "@/components/hero-search-widget";
import { HomepageRatesTabs } from "@/components/homepage-rates-tabs";
import { MOCK_LOAN_PRODUCTS, MOCK_BANKS } from "@/modules/public/mock-data";
import { OfflineAlert } from "@/components/offline-alert";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const PRODUCT_CATEGORIES = [
  {
    label: "Vay mua nhà",
    href: "/compare/vay-mua-nha",
    emoji: "🏠"
  },
  {
    label: "Vay mua xe",
    href: "/compare/vay-mua-xe",
    emoji: "🚗"
  },
  {
    label: "Vay tín chấp",
    href: "/compare/vay-tin-chap",
    emoji: "💳"
  },
  {
    label: "Vay kinh doanh",
    href: "/compare/vay-kinh-doanh",
    emoji: "🏢"
  },
  {
    label: "Thẻ tín dụng",
    href: "/compare/the-tin-dung",
    emoji: "💳"
  },
  {
    label: "Gửi tiết kiệm",
    href: "/compare/tiet-kiem",
    emoji: "💰"
  }
];

async function getTopLoanProducts() {
  try {
    const products = await prisma.financialProduct.findMany({
      where: {
        status: "active",
        isPublic: true,
        category: {
          slug: { in: ["vay-mua-nha", "vay-mua-xe", "vay-tin-chap"] }
        }
      },
      include: {
        bank: {
          select: { name: true, slug: true, shortName: true, logoUrl: true }
        },
        category: {
          select: { name: true, slug: true }
        },
        variants: {
          where: { status: "active" },
          include: {
            rates: {
              where: { status: "verified" },
              orderBy: { rateValue: "asc" },
              take: 1
            }
          }
        }
      },
      take: 10
    });

    const result = products.map(p => {
      const variant = p.variants[0];
      const rate = variant?.rates[0];
      return {
        id: p.id,
        bankName: p.bank.shortName ?? p.bank.name,
        bankLogoUrl: p.bank.logoUrl,
        bankSlug: p.bank.slug,
        productName: p.name,
        categoryName: p.category.name,
        categorySlug: p.category.slug,
        rateValue: rate ? Number(rate.rateValue) : null,
        termValue: rate?.termValue ?? null,
        minAmount: variant?.minAmount ? Number(variant.minAmount) : null,
        maxTermMonth: variant?.maxTermMonth ?? null
      };
    }).filter(p => p.rateValue !== null).sort((a, b) => (a.rateValue ?? 0) - (b.rateValue ?? 0));

    if (result.length === 0) {
      return { products: MOCK_LOAN_PRODUCTS, isOffline: false };
    }
    return { products: result, isOffline: false };
  } catch (err) {
    console.warn("Prisma offline, falling back to MOCK_LOAN_PRODUCTS:", err);
    return { products: MOCK_LOAN_PRODUCTS, isOffline: true };
  }
}

export default async function HomePage() {
  let isOffline = false;
  let rateMatrix: any = { rows: [], terms: [] };
  try {
    rateMatrix = await getRateMatrix();
  } catch (err) {
    console.warn("getRateMatrix offline, using fallback rate matrix:", err);
    isOffline = true;
  }

  const { rows, terms } = rateMatrix;
  const { products: loanProducts, isOffline: productsOffline } = await getTopLoanProducts();
  if (productsOffline) {
    isOffline = true;
  }

  let banks: any[] = [];
  try {
    banks = await prisma.bank.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        shortName: true,
      },
      where: { isActive: true },
      orderBy: { name: "asc" },
    });
    if (banks.length === 0) {
      banks = MOCK_BANKS;
    }
  } catch (err) {
    console.warn("Prisma offline, falling back to MOCK_BANKS:", err);
    isOffline = true;
    banks = MOCK_BANKS;
  }

  return (
    <main className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)]">
      {isOffline && <OfflineAlert />}
      {/* Hero Banner Section */}
      <section className="bg-gradient-to-b from-emerald-500/12 via-teal-500/5 to-transparent relative overflow-hidden pt-6 pb-12">
        <div className="absolute top-0 right-1/4 h-[450px] w-[450px] bg-emerald-400/10 rounded-full blur-3xl -z-10 pointer-events-none animate-float-soft" />
        <div className="absolute top-20 left-10 h-[300px] w-[300px] bg-teal-400/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-16 text-center md:text-left">
          <div className="flex justify-center md:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100/90 text-emerald-900 px-4 py-1.5 text-xs font-black uppercase tracking-wider border border-emerald-300/40 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              🚀 Nền tảng so sánh tài chính AI 2026
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.15] mt-5 tracking-tight text-center md:text-left text-slate-900">
            So sánh lãi suất, <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 bg-clip-text text-transparent">chắp cánh tài chính</span>
          </h1>
          
          <p className="mt-4 max-w-2xl text-slate-600 text-sm md:text-base lg:text-lg font-medium leading-relaxed text-center md:text-left mx-auto md:mx-0">
            Công cụ so sánh lãi suất tiết kiệm và vay ngân hàng hàng đầu Việt Nam.
            Dữ liệu được cập nhật hàng ngày, xác thực minh bạch, hỗ trợ chọn gói tài chính tối ưu nhất.
          </p>

          {/* New Interactive Hero Search Widget with amount/term sliders */}
          <HeroSearchWidget />

          {/* Category quick links */}
          <div className="mt-12 grid grid-cols-3 gap-3 md:gap-4 md:grid-cols-6">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-emerald-500/15 bg-white/80 backdrop-blur-md p-4 text-center shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-500/10 active:scale-[0.98]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-all group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110 duration-300 border border-emerald-200/40 shadow-xs">
                  {cat.emoji}
                </div>
                <span className="text-xs font-bold text-slate-700 transition-colors group-hover:text-emerald-700">{cat.label}</span>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex justify-center md:justify-start">
            <Link
              href="/compare"
              className="text-sm font-black text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 group transition-colors"
            >
              <span>Xem tất cả danh mục so sánh</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Bank ticker — logo ngân hàng scrolling marquee */}
      <BankTicker />

      {/* Dynamic Saving vs Loan Rates Section */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">So sánh Bảng Lãi suất Niêm yết</h2>
            <p className="mt-1 text-sm text-[var(--bankng-text-secondary)] font-medium">
              Cập nhật trực tuyến hàng ngày từ 28+ ngân hàng lớn tại Việt Nam
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/cong-cu-tinh">
              <button className="bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 text-sm font-bold rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                🧮 12 Công cụ tính
              </button>
            </Link>
            <Link href="/compare">
              <button className="bg-[var(--bankng-primary)] text-white px-4 py-2 text-sm font-bold rounded-lg hover:bg-[var(--bankng-primary)]/90 transition-colors cursor-pointer shadow-md shadow-emerald-500/10">
                📊 So sánh chi tiết
              </button>
            </Link>
          </div>
        </div>

        {/* Dynamic rates tab table switching */}
        <HomepageRatesTabs
          savingRows={rows}
          savingTerms={terms}
          loanProducts={loanProducts}
        />
      </section>

      {/* Bottom CTA — Lead form tư vấn nhanh tương tác trực tiếp */}
      <HomepageLeadForm banks={banks} />
    </main>
  );
}