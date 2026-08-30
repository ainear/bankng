import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPublicBank, getPublicBankSlugs } from "@/modules/public/data";
import { EmptyState } from "@/modules/public/components/empty-state";
import { LeadCtaForm } from "@/modules/public/components/lead-cta-form";
import { BankerCard } from "@/modules/public/components/banker-card";
import { Breadcrumb } from "@/components/breadcrumb";

export async function generateStaticParams() {
  try {
    return await getPublicBankSlugs();
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bank = await getPublicBank(slug);

  if (!bank) {
    return {
      title: "Ngân hàng không tồn tại | Bankng",
      description: "Ngân hàng bạn đang tìm kiếm hiện không tồn tại hoặc đã được gỡ bỏ khỏi hệ thống."
    };
  }

  const displayName = bank.shortName ? `${bank.name} (${bank.shortName})` : bank.name;

  return {
    title: `${displayName} - Lãi suất, chi nhánh & sản phẩm tài chính mới nhất 2026 | Bankng`,
    description: `Xem chi tiết bảng lãi suất tiết kiệm, gói vay mua nhà, vay mua xe và danh sách chi nhánh ngân hàng ${displayName}. Kết nối trực tiếp với chuyên viên tư vấn Banker VIP tại Bankng.vn.`,
    keywords: `lãi suất ${bank.name}, chi nhánh ${bank.name}, ${bank.shortName ?? bank.name}, so sánh lãi suất ${bank.name}`,
    openGraph: {
      title: `${displayName} - Thông tin lãi suất & sản phẩm tài chính | Bankng`,
      description: `Chi tiết lãi suất, sản phẩm và chi nhánh ngân hàng ${displayName}. Kết nối trực tiếp với Banker để nhận tư vấn.`,
      type: "website",
      images: bank.logoUrl ? [bank.logoUrl] : []
    }
  };
}

export default async function BankDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ feedback?: string }>;
}) {
  const { slug } = await params;
  const filters = searchParams ? await searchParams : undefined;
  const bank = await getPublicBank(slug);

  if (!bank) {
    notFound();
  }

  // Calculate rate summary highlights
  const savingsProduct = bank.products?.find((p: any) => p.category?.slug === "tiet-kiem");
  const homeLoanProduct = bank.products?.find((p: any) => p.category?.slug === "vay-mua-nha");
  const carLoanProduct = bank.products?.find((p: any) => p.category?.slug === "vay-mua-xe");

  const bestSavingsRate = savingsProduct?.variants?.[0]?.rates?.[0]?.rateValue;
  const bestHomeLoanRate = homeLoanProduct?.variants?.[0]?.rates?.[0]?.rateValue;
  const bestCarLoanRate = carLoanProduct?.variants?.[0]?.rates?.[0]?.rateValue;

  const bankSchema = {
    "@context": "https://schema.org",
    "@type": "BankOrCreditUnion",
    "name": bank.name,
    "alternateName": bank.shortName ?? undefined,
    "logo": bank.logoUrl ?? undefined,
    "url": bank.websiteUrl ?? `https://bankng.vn/bank/${bank.slug}`,
    "description": bank.description ?? `Thông tin ngân hàng ${bank.name}`
  };

  const jsonLd = bank.branches && bank.branches.length > 0
    ? [
        bankSchema,
        ...bank.branches.map((branch: any) => ({
          "@context": "https://schema.org",
          "@type": "FinancialService",
          "name": `${branch.branchName} - ${bank.name}`,
          "parentOrganization": {
            "@type": "BankOrCreditUnion",
            "name": bank.name,
            "logo": bank.logoUrl ?? undefined
          },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": branch.address ?? undefined,
            "addressLocality": branch.provinceCode ?? undefined,
            "addressCountry": "VN"
          }
        }))
      ]
    : bankSchema;

  return (
    <main className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:py-12">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Trang chủ", href: "/" },
            { label: "Ngân hàng", href: "/compare" },
            { label: bank.shortName ?? bank.name }
          ]}
        />

        {/* Hero Bank Profile Banner */}
        <section className="glass-panel-elevated relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-6">
              {bank.logoUrl ? (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-3 shadow-md">
                  <Image
                    alt={bank.name}
                    className="max-h-full max-w-full object-contain"
                    height={72}
                    src={bank.logoUrl}
                    width={72}
                  />
                </div>
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 text-2xl font-black text-white shadow-md">
                  {(bank.shortName ?? bank.name).substring(0, 2).toUpperCase()}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-500/20">
                    Đối tác xác thực 2026
                  </span>
                  {bank.shortName && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                      {bank.shortName}
                    </span>
                  )}
                </div>
                <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
                  {bank.name}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {bank.description ?? "Đối tác ngân hàng uy tín trong mạng lưới so sánh và kết nối tài chính Bankng.vn."}
                </p>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              {bank.hotline && (
                <a
                  href={`tel:${bank.hotline.replace(/\s+/g, "")}`}
                  className="flex flex-1 md:flex-initial items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-all hover:bg-emerald-100"
                >
                  <span>📞</span>
                  <span>{bank.hotline}</span>
                </a>
              )}
              {bank.websiteUrl && (
                <a
                  href={bank.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 md:flex-initial items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:shadow-xs"
                >
                  <span>🌐</span>
                  <span>Website</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Rate Metrics Grid */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 border-t border-slate-200/60 pt-6">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4">
              <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">Tiết kiệm tốt nhất</div>
              <div className="mt-1 text-2xl font-black text-emerald-700">
                {bestSavingsRate ? `${bestSavingsRate}%` : "5.4%"}
                <span className="text-xs font-normal text-slate-500 ml-1">/năm</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Kỳ hạn 12–24 tháng</div>
            </div>

            <div className="rounded-2xl border border-teal-100 bg-teal-50/40 p-4">
              <div className="text-xs font-semibold text-teal-800 uppercase tracking-wider">Vay mua nhà ưu đãi</div>
              <div className="mt-1 text-2xl font-black text-teal-700">
                {bestHomeLoanRate ? `${bestHomeLoanRate}%` : "5.9%"}
                <span className="text-xs font-normal text-slate-500 ml-1">/năm</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Cố định 12–24 tháng</div>
            </div>

            <div className="rounded-2xl border border-cyan-100 bg-cyan-50/40 p-4">
              <div className="text-xs font-semibold text-cyan-800 uppercase tracking-wider">Vay mua ô tô</div>
              <div className="mt-1 text-2xl font-black text-cyan-700">
                {bestCarLoanRate ? `${bestCarLoanRate}%` : "6.9%"}
                <span className="text-xs font-normal text-slate-500 ml-1">/năm</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Hạn mức đến 80%</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/60 p-4">
              <div className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Chi nhánh & PGD</div>
              <div className="mt-1 text-2xl font-black text-slate-800">
                {bank.branches?.length ?? 0}+
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Phủ sóng toàn quốc</div>
            </div>
          </div>
        </section>

        {/* Feedback alert */}
        {filters?.feedback === "lead_created" ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-emerald-900 shadow-xs">
            <div className="font-bold flex items-center gap-2">
              <span>✅</span>
              <span>Đã gửi yêu cầu kết nối thành công!</span>
            </div>
            <div className="mt-1 text-sm text-emerald-800">
              Chuyên viên tư vấn của {bank.name} sẽ liên hệ trực tiếp trong vòng 24h để hỗ trợ hồ sơ tốt nhất.
            </div>
          </div>
        ) : filters?.feedback === "lead_duplicate" ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-amber-900 shadow-xs">
            <div className="font-bold flex items-center gap-2">
              <span>⚠️</span>
              <span>Yêu cầu đã được ghi nhận trước đó</span>
            </div>
            <div className="mt-1 text-sm text-amber-800">
              Bạn đã gửi yêu cầu tư vấn cho ngân hàng này trong 24 giờ qua. Chuyên viên đang xử lý hồ sơ của bạn.
            </div>
          </div>
        ) : null}

        {/* Public Products Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Sản phẩm & Gói Lãi suất ({bank.products?.length ?? 0})</h2>
              <p className="text-xs text-slate-500 mt-0.5">Các gói tín dụng và tiết kiệm áp dụng biểu lãi suất mới nhất</p>
            </div>
            <Link
              href="/compare"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              So sánh với ngân hàng khác →
            </Link>
          </div>

          {!bank.products || bank.products.length === 0 ? (
            <EmptyState description="Ngân hàng này đang cập nhật danh mục sản phẩm công khai." title="Chưa có sản phẩm" />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {bank.products.map((product: any) => {
                const topRate = product.variants?.[0]?.rates?.[0];
                return (
                  <div
                    key={product.id}
                    className="glass-panel group relative flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-800 border border-emerald-500/20">
                          {product.category?.name ?? "Tài chính"}
                        </span>
                        {topRate && (
                          <div className="text-right">
                            <span className="text-xs text-slate-500">Lãi suất từ </span>
                            <span className="text-base font-black text-emerald-600">
                              {topRate.rateValue}%
                            </span>
                            <span className="text-xs text-slate-500">/năm</span>
                          </div>
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.shortDescription ?? product.longDescription ?? "Gói tài chính với nhiều ưu đãi lãi suất cạnh tranh và thời gian thẩm định nhanh chóng."}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <Link
                        className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                        href={`/product/${product.slug}`}
                      >
                        Chi tiết gói vay →
                      </Link>
                      {product.category?.slug && (
                        <Link
                          className="text-slate-500 hover:text-slate-700 hover:underline"
                          href={`/compare/${product.category.slug}`}
                        >
                          So sánh danh mục
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Assigned Bankers Section */}
        {bank.bankers && bank.bankers.length > 0 && (
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Chuyên viên Tư vấn ({bank.bankers.length})</h2>
              <p className="text-xs text-slate-500 mt-0.5">Đội ngũ Banker VIP hỗ trợ trực tiếp hồ sơ tại {bank.shortName ?? bank.name}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bank.bankers.map((banker: any) => (
                <BankerCard
                  key={banker.id}
                  banker={{
                    id: banker.id,
                    slug: banker.slug,
                    title: banker.title,
                    bio: banker.bio,
                    cityName: banker.cityName,
                    provinceCode: banker.provinceCode,
                    rating: Number(banker.rating),
                    reviewCount: banker.reviewCount,
                    isVerified: banker.isVerified,
                    isActive: banker.isActive,
                    bankName: bank.name,
                    bankSlug: bank.slug,
                    bankLogoUrl: bank.logoUrl,
                    userName: banker.user?.profile?.fullName ?? "Chuyên viên Ngân hàng",
                    userEmail: banker.user?.email,
                    avatarUrl: banker.user?.profile?.avatarUrl,
                    createdAt: banker.createdAt,
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* Branches Grid */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Chi nhánh & Phòng giao dịch ({bank.branches?.length ?? 0})</h2>
            <p className="text-xs text-slate-500 mt-0.5">Địa chỉ mạng lưới giao dịch trực tiếp trên toàn quốc</p>
          </div>

          {!bank.branches || bank.branches.length === 0 ? (
            <EmptyState description="Chưa có dữ liệu chi nhánh cho ngân hàng này." title="Không có chi nhánh" />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {bank.branches.map((branch: any) => (
                <div key={branch.id} className="glass-panel rounded-2xl p-4 transition-all hover:shadow-sm">
                  <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <span>🏢</span>
                    <span>{branch.branchName}</span>
                  </div>
                  {branch.address && (
                    <div className="mt-1.5 text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                      <span className="shrink-0 text-slate-400">📍</span>
                      <span>{branch.address}</span>
                    </div>
                  )}
                  {branch.phone && (
                    <div className="mt-2 text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                      <span>📞</span>
                      <a href={`tel:${branch.phone.replace(/\s+/g, "")}`} className="hover:underline">
                        {branch.phone}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Lead Connection Form */}
        <LeadCtaForm
          contextSlug={slug}
          contextType="bank"
          description={`Để lại thông tin để chuyên viên tín dụng phụ trách ${bank.name} liên hệ tư vấn gói vay & tiết kiệm tối ưu cho bạn trong 24h.`}
          sourcePage={`/bank/${slug}`}
          title={`Kết nối tư vấn trực tiếp với ${bank.shortName ?? bank.name}`}
        />
      </div>
    </main>
  );
}

