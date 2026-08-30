/**
 * Seed script cho dự án Bankng (Fintech Rate Comparison Platform)
 * Chạy: pnpm db:seed
 * Sử dụng upsert để idempotent - có thể chạy nhiều lần an toàn
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL || process.env.DATABASE_URL,
    },
  },
});

// ---------------------------------------------------------------------------
// Dữ liệu 33 Ngân hàng Việt Nam & Nước ngoài hoạt động tại VN
// ---------------------------------------------------------------------------

const BANKS = [
  // Big 4 (Ngân hàng TMCP Nhà nước)
  {
    slug: "vietcombank",
    name: "Ngân hàng TMCP Ngoại thương Việt Nam",
    shortName: "Vietcombank",
    websiteUrl: "https://vietcombank.com.vn",
    hotline: "1900 545413",
    description: "Ngân hàng thương mại hàng đầu Việt Nam với mạng lưới chi nhánh rộng khắp và dịch vụ ngân hàng số VCB Digibank hiện đại.",
    logoUrl: "https://cdn.bankng.vn/logos/vietcombank.png",
  },
  {
    slug: "vietinbank",
    name: "Ngân hàng TMCP Công thương Việt Nam",
    shortName: "VietinBank",
    websiteUrl: "https://vietinbank.vn",
    hotline: "1900 558868",
    description: "Trụ cột vững chắc của hệ thống ngân hàng Việt Nam, cung cấp giải pháp tài chính toàn diện cho cá nhân và doanh nghiệp.",
    logoUrl: "https://cdn.bankng.vn/logos/vietinbank.png",
  },
  {
    slug: "bidv",
    name: "Ngân hàng TMCP Đầu tư và Phát triển Việt Nam",
    shortName: "BIDV",
    websiteUrl: "https://bidv.com.vn",
    hotline: "1900 9247",
    description: "Ngân hàng có tổng tài sản hàng đầu Việt Nam, đi đầu về các gói tín dụng mua nhà và phục vụ dự án trọng điểm quốc gia.",
    logoUrl: "https://cdn.bankng.vn/logos/bidv.png",
  },
  {
    slug: "agribank",
    name: "Ngân hàng Nông nghiệp và Phát triển Nông thôn Việt Nam",
    shortName: "Agribank",
    websiteUrl: "https://agribank.com.vn",
    hotline: "1900 558818",
    description: "Ngân hàng 100% vốn nhà nước với mạng lưới chi nhánh và phòng giao dịch bao phủ rộng nhất toàn quốc.",
    logoUrl: "https://cdn.bankng.vn/logos/agribank.png",
  },

  // Ngân hàng TMCP tư nhân lớn & năng động
  {
    slug: "techcombank",
    name: "Ngân hàng TMCP Kỹ Thương Việt Nam",
    shortName: "Techcombank",
    websiteUrl: "https://techcombank.com.vn",
    hotline: "1800 588822",
    description: "Tiên phong giải pháp tài chính số, dẫn đầu thị phần cho vay mua nhà bất động sản cao cấp và quản lý gia sản.",
    logoUrl: "https://cdn.bankng.vn/logos/techcombank.png",
  },
  {
    slug: "vpbank",
    name: "Ngân hàng TMCP Việt Nam Thịnh Vượng",
    shortName: "VPBank",
    websiteUrl: "https://vpbank.com.vn",
    hotline: "1900 545415",
    description: "Ngân hàng bán lẻ năng động với quy mô vốn chủ sở hữu top đầu, đa dạng gói vay tiêu dùng, kinh doanh và thẻ tín dụng.",
    logoUrl: "https://cdn.bankng.vn/logos/vpbank.png",
  },
  {
    slug: "mbbank",
    name: "Ngân hàng TMCP Quân đội",
    shortName: "MBBank",
    websiteUrl: "https://mbbank.com.vn",
    hotline: "1900 545426",
    description: "Tập đoàn tài chính đa năng thuộc Bộ Quốc Phòng, dẫn đầu xu hướng chuyển đổi số với App MBBank triệu người dùng.",
    logoUrl: "https://cdn.bankng.vn/logos/mbbank.png",
  },
  {
    slug: "acb",
    name: "Ngân hàng TMCP Á Châu",
    shortName: "ACB",
    websiteUrl: "https://acb.com.vn",
    hotline: "1900 545486",
    description: "Ngân hàng bán lẻ chuẩn mực và bền vững hàng đầu với dịch vụ khách hàng chất lượng cao và quy trình phê duyệt minh bạch.",
    logoUrl: "https://cdn.bankng.vn/logos/acb.png",
  },
  {
    slug: "tpbank",
    name: "Ngân hàng TMCP Tiên Phong",
    shortName: "TPBank",
    websiteUrl: "https://tpbank.vn",
    hotline: "1900 585885",
    description: "Ngân hàng số tiên phong với hệ sinh thái LiveBank 24/7, phê duyệt vay mua nhà và xe siêu tốc.",
    logoUrl: "https://cdn.bankng.vn/logos/tpbank.png",
  },
  {
    slug: "vib",
    name: "Ngân hàng TMCP Quốc tế Việt Nam",
    shortName: "VIB",
    websiteUrl: "https://vib.com.vn",
    hotline: "1800 8180",
    description: "Ngân hàng dẫn đầu thị phần cho vay mua ô tô và phát hành thẻ tín dụng ưu đãi hoàn tiền vượt trội.",
    logoUrl: "https://cdn.bankng.vn/logos/vib.png",
  },
  {
    slug: "shb",
    name: "Ngân hàng TMCP Sài Gòn - Hà Nội",
    shortName: "SHB",
    websiteUrl: "https://shb.com.vn",
    hotline: "1900 2198",
    description: "Top ngân hàng TMCP lớn nhất Việt Nam, hỗ trợ mạnh mẽ dòng vốn cho doanh nghiệp và khách hàng cá nhân.",
    logoUrl: "https://cdn.bankng.vn/logos/shb.png",
  },
  {
    slug: "sacombank",
    name: "Ngân hàng TMCP Sài Gòn Thương Tín",
    shortName: "Sacombank",
    websiteUrl: "https://sacombank.com.vn",
    hotline: "1800 585888",
    description: "Mạng lưới phục vụ phủ sóng toàn diện khắp miền Nam và cả nước với nhiều gói vay linh hoạt.",
    logoUrl: "https://cdn.bankng.vn/logos/sacombank.png",
  },
  {
    slug: "hdbank",
    name: "Ngân hàng TMCP Phát triển TP. Hồ Chí Minh",
    shortName: "HDBank",
    websiteUrl: "https://hdbank.com.vn",
    hotline: "1900 6060",
    description: "Thành viên hệ sinh thái Sovico, tăng trưởng mạnh mẽ với các giải pháp tài chính xanh và tiêu dùng hiện đại.",
    logoUrl: "https://cdn.bankng.vn/logos/hdbank.png",
  },
  {
    slug: "lpbank",
    name: "Ngân hàng TMCP Lộc Phát Việt Nam",
    shortName: "LPBank",
    websiteUrl: "https://lpbank.com.vn",
    hotline: "1800 577758",
    description: "Mạng lưới bưu cục và phòng giao dịch rộng khắp cả nước, hỗ trợ đắc lực nguồn vốn cho nông thôn và đô thị.",
    logoUrl: "https://cdn.bankng.vn/logos/lpbank.png",
  },
  {
    slug: "msb",
    name: "Ngân hàng TMCP Hàng Hải Việt Nam",
    shortName: "MSB",
    websiteUrl: "https://msb.com.vn",
    hotline: "1800 599999",
    description: "Ngân hàng tiên phong mang đến trải nghiệm số vượt trội và gói giải pháp tài chính thông minh thuận ích.",
    logoUrl: "https://cdn.bankng.vn/logos/msb.png",
  },
  {
    slug: "seabank",
    name: "Ngân hàng TMCP Đông Nam Á",
    shortName: "SeABank",
    websiteUrl: "https://seabank.com.vn",
    hotline: "1900 555587",
    description: "Ngân hàng bán lẻ tiêu biểu với định hướng phát triển bền vững và sản phẩm tài chính thân thiện.",
    logoUrl: "https://cdn.bankng.vn/logos/seabank.png",
  },
  {
    slug: "ocb",
    name: "Ngân hàng TMCP Phương Đông",
    shortName: "OCB",
    websiteUrl: "https://ocb.com.vn",
    hotline: "1800 6678",
    description: "Ngân hàng hiệu quả với tốc độ tăng trưởng nhanh, tối ưu hóa quy trình cấp tín dụng trực tuyến OMNI.",
    logoUrl: "https://cdn.bankng.vn/logos/ocb.png",
  },
  {
    slug: "eximbank",
    name: "Ngân hàng TMCP Xuất Nhập Khẩu Việt Nam",
    shortName: "Eximbank",
    websiteUrl: "https://eximbank.com.vn",
    hotline: "1800 1199",
    description: "Thế mạnh lâu năm về tài trợ thương mại, xuất nhập khẩu và kinh doanh ngoại hối.",
    logoUrl: "https://cdn.bankng.vn/logos/eximbank.png",
  },
  {
    slug: "namabank",
    name: "Ngân hàng TMCP Nam Á",
    shortName: "Nam A Bank",
    websiteUrl: "https://namabank.com.vn",
    hotline: "1900 6679",
    description: "Tiên phong ứng dụng robot và không gian số ONEBANK 365+ phục vụ giao dịch không giới hạn.",
    logoUrl: "https://cdn.bankng.vn/logos/namabank.png",
  },
  {
    slug: "bacabank",
    name: "Ngân hàng TMCP Bắc Á",
    shortName: "BAC A BANK",
    websiteUrl: "https://bacabank.com.vn",
    hotline: "1800 585828",
    description: "Tư vấn và cấp tín dụng ưu đãi cho các dự án nông nghiệp công nghệ cao và an sinh xã hội.",
    logoUrl: "https://cdn.bankng.vn/logos/bacabank.png",
  },
  {
    slug: "vietcapitalbank",
    name: "Ngân hàng TMCP Bản Việt",
    shortName: "BVBank",
    websiteUrl: "https://bvbank.net.vn",
    hotline: "1900 555596",
    description: "Ngân hàng số Digimi năng động, linh hoạt với các gói vay thế chấp bất động sản lãi suất cạnh tranh.",
    logoUrl: "https://cdn.bankng.vn/logos/vietcapitalbank.png",
  },
  {
    slug: "baovietbank",
    name: "Ngân hàng TMCP Bảo Việt",
    shortName: "BAOVIET Bank",
    websiteUrl: "https://baovietbank.com.vn",
    hotline: "1900 558848",
    description: "Thành viên tập đoàn tài chính Bảo Việt, cung cấp gói bảo hiểm - ngân hàng tích hợp toàn diện.",
    logoUrl: "https://cdn.bankng.vn/logos/baovietbank.png",
  },
  {
    slug: "kienlongbank",
    name: "Ngân hàng TMCP Kiên Long",
    shortName: "KienlongBank",
    websiteUrl: "https://kienlongbank.com",
    hotline: "1900 6929",
    description: "Hiện đại hóa số toàn diện, hỗ trợ tối đa nhu cầu vay vốn cho hộ kinh doanh và cá nhân.",
    logoUrl: "https://cdn.bankng.vn/logos/kienlongbank.png",
  },
  {
    slug: "abbank",
    name: "Ngân hàng TMCP An Bình",
    shortName: "ABBANK",
    websiteUrl: "https://abbank.vn",
    hotline: "1800 1159",
    description: "Đối tác tài chính tin cậy chuyên sâu cho doanh nghiệp SME và khách hàng cá nhân đô thị.",
    logoUrl: "https://cdn.bankng.vn/logos/abbank.png",
  },
  {
    slug: "scb",
    name: "Ngân hàng TMCP Sài Gòn",
    shortName: "SCB",
    websiteUrl: "https://scb.com.vn",
    hotline: "1900 6538",
    description: "Đang trong lộ trình tái cơ cấu và đảm bảo quyền lợi tối đa cho người gửi tiền theo quy định pháp luật.",
    logoUrl: "https://cdn.bankng.vn/logos/scb.png",
  },

  // Ngân hàng Quốc tế & Liên doanh uy tín tại Việt Nam
  {
    slug: "shinhanbank",
    name: "Ngân hàng TNHH MTV Shinhan Việt Nam",
    shortName: "Shinhan Bank",
    websiteUrl: "https://shinhan.com.vn",
    hotline: "1900 1577",
    description: "Ngân hàng nước ngoài hàng đầu từ Hàn Quốc với các gói vay mua nhà và mua xe lãi suất cạnh tranh bậc nhất thị trường.",
    logoUrl: "https://cdn.bankng.vn/logos/shinhanbank.png",
  },
  {
    slug: "hsbc",
    name: "Ngân hàng TNHH MTV HSBC Việt Nam",
    shortName: "HSBC",
    websiteUrl: "https://hsbc.com.vn",
    hotline: "028 3724 7247",
    description: "Định chế tài chính toàn cầu với dịch vụ Premier đẳng cấp quốc tế, thẻ tín dụng cao cấp và giải pháp quản lý tài sản.",
    logoUrl: "https://cdn.bankng.vn/logos/hsbc.png",
  },
  {
    slug: "standardchartered",
    name: "Ngân hàng TNHH MTV Standard Chartered Việt Nam",
    shortName: "Standard Chartered",
    websiteUrl: "https://sc.com/vn",
    hotline: "028 7300 0730",
    description: "Ngân hàng quốc tế danh tiếng với sản phẩm thế chấp linh hoạt và kết nối tài chính xuyên biên giới.",
    logoUrl: "https://cdn.bankng.vn/logos/standardchartered.png",
  },
  {
    slug: "wooribank",
    name: "Ngân hàng TNHH MTV Woori Việt Nam",
    shortName: "Woori Bank",
    websiteUrl: "https://wooribank.com.vn",
    hotline: "1800 6003",
    description: "Ngân hàng lâu đời nhất Hàn Quốc với dịch vụ cho vay mua nhà gói ưu đãi cố định dài hạn rất hấp dẫn.",
    logoUrl: "https://cdn.bankng.vn/logos/wooribank.png",
  },
  {
    slug: "uob",
    name: "Ngân hàng TNHH MTV United Overseas Bank Việt Nam",
    shortName: "UOB",
    websiteUrl: "https://uob.com.vn",
    hotline: "1800 599921",
    description: "Ngân hàng hàng đầu Singapore, sau sáp nhập mảng bán lẻ Citi mang đến hệ sinh thái thẻ tín dụng và vay tiêu dùng vượt trội.",
    logoUrl: "https://cdn.bankng.vn/logos/uob.png",
  },
  {
    slug: "cimb",
    name: "Ngân hàng TNHH MTV CIMB Việt Nam",
    shortName: "CIMB",
    websiteUrl: "https://cimb.com.vn",
    hotline: "1900 969669",
    description: "Tập đoàn tài chính ASEAN cung cấp sản phẩm vay tín chấp và thẻ tín dụng số OCTO hoàn toàn 100% online.",
    logoUrl: "https://cdn.bankng.vn/logos/cimb.png",
  },
  {
    slug: "publicbank",
    name: "Ngân hàng TNHH MTV Public Bank Việt Nam",
    shortName: "Public Bank",
    websiteUrl: "https://publicbank.com.vn",
    hotline: "1800 599998",
    description: "Ngân hàng Malaysia với chính sách cấp tín dụng ổn định, vững chắc cho mua nhà và kinh doanh.",
    logoUrl: "https://cdn.bankng.vn/logos/publicbank.png",
  },
  {
    slug: "citibank",
    name: "Ngân hàng Citibank N.A. - Chi nhánh Việt Nam",
    shortName: "Citibank",
    websiteUrl: "https://citibank.com.vn",
    hotline: "028 3521 1111",
    description: "Phục vụ khách hàng doanh nghiệp đa quốc gia và dịch vụ tài chính tổ chức hàng đầu thế giới.",
    logoUrl: "https://cdn.bankng.vn/logos/citibank.png",
  },
];

const PRODUCT_CATEGORIES = [
  { slug: "tiet-kiem", name: "Tiết kiệm", description: "So sánh lãi suất gửi tiết kiệm có kỳ hạn, không kỳ hạn tại các ngân hàng", compareEnabled: true, isActive: true },
  { slug: "vay-mua-nha", name: "Vay mua nhà", description: "Các gói vay mua nhà phố, chung cư, đất nền với lãi suất ưu đãi cố định 12–36 tháng", compareEnabled: true, isActive: true },
  { slug: "vay-mua-xe", name: "Vay mua xe", description: "Gói vay mua ô tô mới và xe đã qua sử dụng, hạn mức tới 85% giá trị xe", compareEnabled: true, isActive: true },
  { slug: "vay-tin-chap", name: "Vay tín chấp", description: "Vay tiền mặt không cần tài sản đảm bảo theo lương hoặc hóa đơn tiện ích", compareEnabled: true, isActive: true },
  { slug: "the-tin-dung", name: "Thẻ tín dụng", description: "So sánh các dòng thẻ cashback, tích điểm đổi dặm bay và ưu đãi phí thường niên", compareEnabled: true, isActive: true },
  { slug: "vay-kinh-doanh", name: "Vay kinh doanh", description: "Bổ sung vốn lưu động và đầu tư tài sản cố định cho hộ kinh doanh và doanh nghiệp SME", compareEnabled: true, isActive: true },
];

const ARTICLE_CATEGORIES = [
  { slug: "tin-tuc", name: "Tin tức tài chính", sortOrder: 1 },
  { slug: "cam-nang", name: "Cẩm nang vay vốn", sortOrder: 2 },
  { slug: "phan-tich", name: "Phân tích thị trường", sortOrder: 3 },
  { slug: "khuyen-mai", name: "Ưu đãi & Khuyến mãi", sortOrder: 4 },
];

const RATE_MATRIX_2026 = [
  // Big 4
  { bankSlug: "vietcombank", savings: { m1: 3.1, m3: 3.4, m6: 4.5, m12: 5.2, m24: 5.3 }, homeLoan: { promoRate: 5.9, promoMonths: 24, floatingSpread: 3.0, maxLTV: 70, maxTermYear: 30 }, carLoan: { promoRate: 6.9, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "vietinbank",  savings: { m1: 3.2, m3: 3.5, m6: 4.6, m12: 5.3, m24: 5.4 }, homeLoan: { promoRate: 6.0, promoMonths: 24, floatingSpread: 3.2, maxLTV: 75, maxTermYear: 30 }, carLoan: { promoRate: 7.0, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "bidv",        savings: { m1: 3.2, m3: 3.5, m6: 4.6, m12: 5.3, m24: 5.4 }, homeLoan: { promoRate: 5.8, promoMonths: 24, floatingSpread: 3.1, maxLTV: 75, maxTermYear: 30 }, carLoan: { promoRate: 6.8, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "agribank",    savings: { m1: 3.0, m3: 3.3, m6: 4.4, m12: 5.1, m24: 5.2 }, homeLoan: { promoRate: 6.5, promoMonths: 12, floatingSpread: 3.5, maxLTV: 70, maxTermYear: 25 }, carLoan: { promoRate: 7.2, promoMonths: 12, maxLTV: 75, maxTermYear: 7 } },

  // TMCP
  { bankSlug: "techcombank", savings: { m1: 3.6, m3: 3.9, m6: 5.1, m12: 5.7, m24: 5.8 }, homeLoan: { promoRate: 5.5, promoMonths: 12, floatingSpread: 3.4, maxLTV: 80, maxTermYear: 35 }, carLoan: { promoRate: 7.5, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "vpbank",      savings: { m1: 3.8, m3: 4.2, m6: 5.4, m12: 6.0, m24: 6.1 }, homeLoan: { promoRate: 5.9, promoMonths: 12, floatingSpread: 3.8, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 7.9, promoMonths: 12, maxLTV: 85, maxTermYear: 8 } },
  { bankSlug: "mbbank",      savings: { m1: 3.5, m3: 3.8, m6: 4.9, m12: 5.6, m24: 5.7 }, homeLoan: { promoRate: 5.9, promoMonths: 18, floatingSpread: 3.3, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 7.2, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "acb",         savings: { m1: 3.5, m3: 3.8, m6: 4.8, m12: 5.5, m24: 5.6 }, homeLoan: { promoRate: 6.2, promoMonths: 24, floatingSpread: 3.0, maxLTV: 75, maxTermYear: 25 }, carLoan: { promoRate: 7.0, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "tpbank",      savings: { m1: 3.7, m3: 4.0, m6: 5.3, m12: 5.9, m24: 6.0 }, homeLoan: { promoRate: 5.6, promoMonths: 12, floatingSpread: 3.5, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 6.8, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "vib",         savings: { m1: 3.6, m3: 3.9, m6: 5.2, m12: 5.8, m24: 5.9 }, homeLoan: { promoRate: 6.5, promoMonths: 12, floatingSpread: 3.6, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 6.5, promoMonths: 12, maxLTV: 85, maxTermYear: 8 } },
  { bankSlug: "shb",         savings: { m1: 3.7, m3: 4.0, m6: 5.3, m12: 5.9, m24: 6.1 }, homeLoan: { promoRate: 6.3, promoMonths: 12, floatingSpread: 3.5, maxLTV: 75, maxTermYear: 25 }, carLoan: { promoRate: 7.5, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "sacombank",   savings: { m1: 3.6, m3: 3.9, m6: 5.1, m12: 5.7, m24: 5.8 }, homeLoan: { promoRate: 6.5, promoMonths: 12, floatingSpread: 3.5, maxLTV: 80, maxTermYear: 25 }, carLoan: { promoRate: 7.5, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "hdbank",      savings: { m1: 3.7, m3: 4.1, m6: 5.4, m12: 6.1, m24: 6.3 }, homeLoan: { promoRate: 6.0, promoMonths: 12, floatingSpread: 3.6, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 7.2, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "lpbank",      savings: { m1: 3.8, m3: 4.2, m6: 5.5, m12: 6.2, m24: 6.3 }, homeLoan: { promoRate: 6.5, promoMonths: 12, floatingSpread: 3.7, maxLTV: 75, maxTermYear: 25 }, carLoan: { promoRate: 7.6, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "msb",         savings: { m1: 3.8, m3: 4.1, m6: 5.3, m12: 5.9, m24: 6.0 }, homeLoan: { promoRate: 5.8, promoMonths: 12, floatingSpread: 3.5, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 7.0, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "seabank",     savings: { m1: 3.6, m3: 4.0, m6: 5.2, m12: 5.8, m24: 5.9 }, homeLoan: { promoRate: 6.2, promoMonths: 12, floatingSpread: 3.5, maxLTV: 75, maxTermYear: 25 }, carLoan: { promoRate: 7.3, promoMonths: 12, maxLTV: 80, maxTermYear: 7 } },
  { bankSlug: "ocb",         savings: { m1: 3.7, m3: 4.1, m6: 5.4, m12: 6.0, m24: 6.2 }, homeLoan: { promoRate: 5.9, promoMonths: 12, floatingSpread: 3.6, maxLTV: 80, maxTermYear: 30 }, carLoan: { promoRate: 7.1, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "namabank",    savings: { m1: 3.9, m3: 4.3, m6: 5.6, m12: 6.3, m24: 6.4 }, homeLoan: { promoRate: 6.4, promoMonths: 12, floatingSpread: 3.6, maxLTV: 75, maxTermYear: 25 }, carLoan: { promoRate: 7.6, promoMonths: 12, maxLTV: 80, maxTermYear: 7 } },
  { bankSlug: "bacabank",    savings: { m1: 3.8, m3: 4.2, m6: 5.5, m12: 6.1, m24: 6.2 }, homeLoan: { promoRate: 6.8, promoMonths: 12, floatingSpread: 3.5, maxLTV: 70, maxTermYear: 20 }, carLoan: { promoRate: 7.8, promoMonths: 12, maxLTV: 75, maxTermYear: 6 } },
  { bankSlug: "vietcapitalbank", savings: { m1: 3.9, m3: 4.3, m6: 5.7, m12: 6.3, m24: 6.5 }, homeLoan: { promoRate: 5.9, promoMonths: 12, floatingSpread: 3.7, maxLTV: 80, maxTermYear: 25 }, carLoan: { promoRate: 7.4, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },

  // Foreign
  { bankSlug: "shinhanbank", savings: { m1: 3.0, m3: 3.3, m6: 4.5, m12: 5.2, m24: 5.3 }, homeLoan: { promoRate: 5.2, promoMonths: 12, floatingSpread: 2.8, maxLTV: 70, maxTermYear: 30 }, carLoan: { promoRate: 6.2, promoMonths: 12, maxLTV: 80, maxTermYear: 8 } },
  { bankSlug: "hsbc",        savings: { m1: 2.8, m3: 3.0, m6: 4.0, m12: 4.8, m24: 4.9 }, homeLoan: { promoRate: 5.8, promoMonths: 24, floatingSpread: 2.9, maxLTV: 70, maxTermYear: 25 }, carLoan: { promoRate: 6.5, promoMonths: 12, maxLTV: 75, maxTermYear: 6 } },
  { bankSlug: "standardchartered", savings: { m1: 2.9, m3: 3.1, m6: 4.2, m12: 4.9, m24: 5.0 }, homeLoan: { promoRate: 5.9, promoMonths: 24, floatingSpread: 2.9, maxLTV: 75, maxTermYear: 25 }, carLoan: { promoRate: 6.6, promoMonths: 12, maxLTV: 75, maxTermYear: 6 } },
  { bankSlug: "wooribank",   savings: { m1: 3.1, m3: 3.4, m6: 4.6, m12: 5.3, m24: 5.4 }, homeLoan: { promoRate: 5.3, promoMonths: 12, floatingSpread: 2.8, maxLTV: 75, maxTermYear: 30 }, carLoan: { promoRate: 6.3, promoMonths: 12, maxLTV: 80, maxTermYear: 7 } },
  { bankSlug: "uob",         savings: { m1: 3.2, m3: 3.5, m6: 4.7, m12: 5.4, m24: 5.5 }, homeLoan: { promoRate: 5.7, promoMonths: 12, floatingSpread: 3.0, maxLTV: 75, maxTermYear: 30 }, carLoan: { promoRate: 6.9, promoMonths: 12, maxLTV: 80, maxTermYear: 7 } },
  { bankSlug: "cimb",        savings: { m1: 3.5, m3: 3.8, m6: 5.0, m12: 5.7, m24: 5.8 }, homeLoan: { promoRate: 6.2, promoMonths: 12, floatingSpread: 3.2, maxLTV: 70, maxTermYear: 25 }, carLoan: { promoRate: 7.2, promoMonths: 12, maxLTV: 75, maxTermYear: 6 } },
];

const VIP_BANKERS = [
  {
    email: "banker.tpbank@bankng.vn",
    fullName: "Nguyễn Văn Hùng",
    slug: "nguyen-van-hung-tpbank",
    bankSlug: "tpbank",
    title: "Chuyên viên Khách hàng Cao cấp",
    bio: "Hơn 7 năm kinh nghiệm tư vấn tín dụng mua nhà dự án & tái tài trợ. Cam kết phê duyệt hồ sơ trong 24h.",
    cityName: "Hà Nội",
    provinceCode: "HN",
    phonePublic: "0988 123 456",
    specialties: "Vay mua nhà, Vay mua ô tô, Tái tài trợ thế chấp",
    rating: 4.9,
    reviewCount: 48,
  },
  {
    email: "banker.vietcombank@bankng.vn",
    fullName: "Trần Thị Mai Phương",
    slug: "tran-thi-mai-phuong-vcb",
    bankSlug: "vietcombank",
    title: "Trưởng nhóm Tín dụng Bán lẻ",
    bio: "Chuyên gia hoạch định tài chính và hỗ trợ giải ngân các gói vay mua nhà ưu đãi lãi suất thấp nhất thị trường.",
    cityName: "Hồ Chí Minh",
    provinceCode: "HCM",
    phonePublic: "0912 345 678",
    specialties: "Vay mua nhà phố, Vay kinh doanh, Tiết kiệm VIP",
    rating: 5.0,
    reviewCount: 62,
  },
  {
    email: "banker.techcombank@bankng.vn",
    fullName: "Lê Hoàng Quân",
    slug: "le-hoang-quan-tcb",
    bankSlug: "techcombank",
    title: "Chuyên gia Tư vấn Quản lý Gia sản",
    bio: "Chuyên phụ trách các gói vay mua nhà Vinhomes, Masterise và gói thẻ tín dụng đặc quyền hoàn tiền cao.",
    cityName: "Hà Nội",
    provinceCode: "HN",
    phonePublic: "0934 567 890",
    specialties: "Vay mua nhà Vinhomes, Thẻ tín dụng Infinite, Vay vốn SME",
    rating: 4.9,
    reviewCount: 39,
  },
  {
    email: "banker.vpbank@bankng.vn",
    fullName: "Phạm Thúy Hằng",
    slug: "pham-thuy-hang-vpbank",
    bankSlug: "vpbank",
    title: "Chuyên viên Tín dụng Thế chấp",
    bio: "Hỗ trợ khách hàng chứng minh thu nhập linh hoạt, giải ngân nhanh các khoản vay mua đất nền và tiêu dùng.",
    cityName: "Đà Nẵng",
    provinceCode: "DN",
    phonePublic: "0905 678 901",
    specialties: "Vay mua đất nền, Vay kinh doanh hộ cá thể, Vay tín chấp",
    rating: 4.8,
    reviewCount: 31,
  },
  {
    email: "banker.shinhan@bankng.vn",
    fullName: "Vũ Đình Long",
    slug: "vu-dinh-long-shinhan",
    bankSlug: "shinhanbank",
    title: "Senior Mortgage Advisor",
    bio: "Tư vấn chuyên sâu các gói vay mua nhà lãi suất cố định siêu ưu đãi chuẩn quốc tế từ Shinhan Bank.",
    cityName: "Hồ Chí Minh",
    provinceCode: "HCM",
    phonePublic: "0977 889 900",
    specialties: "Vay mua nhà cố định 3 năm, Vay mua ô tô Hyundai/Kia",
    rating: 4.9,
    reviewCount: 45,
  },
];

async function main() {
  console.log("🌱 Bắt đầu seed toàn diện cơ sở dữ liệu Bankng 2026...\n");

  // 1. Admin User
  console.log("👤 1. Tạo/cập nhật Quản trị viên hệ thống (Admin)...");
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@bankng.vn" },
    update: { status: "active" },
    create: {
      email: "admin@bankng.vn",
      passwordHash: "$2b$10$K7L1OJ45/4Y2nIvhRVpCe.FSmYzZTEabu/sMsyGRFDvmsl7wHVpqG",
      status: "active",
      emailVerifiedAt: new Date(),
      profile: {
        create: { fullName: "Bankng Admin" },
      },
    },
    include: { profile: true },
  });
  console.log("   ✅ Admin: " + adminUser.email);

  // 2. Roles & Permissions
  console.log("🔑 2. Cấu hình Roles & Permissions...");
  const adminPermission = await prisma.permission.upsert({
    where: { code: "admin.all" },
    update: {},
    create: { code: "admin.all", name: "Quyền quản trị toàn bộ hệ thống" },
  });

  const adminRole = await prisma.role.upsert({
    where: { code: "admin" },
    update: {},
    create: {
      code: "admin",
      name: "Quản trị viên",
      permissions: { create: { permissionId: adminPermission.id } },
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: adminRole.id } },
    update: {},
    create: { userId: adminUser.id, roleId: adminRole.id },
  });
  console.log("   ✅ Roles đã được đồng bộ");

  // 3. Product Categories
  console.log("📂 3. Khởi tạo Danh mục Sản phẩm Tài chính...");
  const categoryMap = new Map();
  for (const cat of PRODUCT_CATEGORIES) {
    const record = await prisma.productCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, compareEnabled: cat.compareEnabled, isActive: cat.isActive },
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }
  console.log("   ✅ Đã nạp " + categoryMap.size + " danh mục sản phẩm");

  // 4. Article Categories
  console.log("📰 4. Khởi tạo Danh mục Bài viết...");
  const articleCatMap = new Map();
  for (const cat of ARTICLE_CATEGORIES) {
    const record = await prisma.articleCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: cat.sortOrder },
      create: cat,
    });
    articleCatMap.set(cat.slug, record.id);
  }
  console.log("   ✅ Đã nạp " + articleCatMap.size + " danh mục bài viết");

  // 5. Rate Source
  console.log("📡 5. Tạo Rate Source (Nguồn dữ liệu kiểm định)...");
  let rateSource = await prisma.rateSource.findFirst({
    where: { sourceName: "Bankng Financial Intelligence Editorial" },
  });
  if (!rateSource) {
    rateSource = await prisma.rateSource.create({
      data: {
        sourceName: "Bankng Financial Intelligence Editorial",
        sourceType: "verified_editorial",
        reliabilityScore: 99,
        sourceUrl: "https://bankng.vn/editorial-policy",
      },
    });
  }
  console.log("   ✅ Rate Source: " + rateSource.sourceName);

  // 6. Banks Seeding
  console.log("🏦 6. Khởi tạo danh sách " + BANKS.length + " Ngân hàng...");
  const bankMap = new Map();
  for (const bank of BANKS) {
    const bankRecord = await prisma.bank.upsert({
      where: { slug: bank.slug },
      update: {
        name: bank.name,
        shortName: bank.shortName,
        websiteUrl: bank.websiteUrl,
        hotline: bank.hotline,
        description: bank.description,
        logoUrl: bank.logoUrl,
        isActive: true,
      },
      create: {
        ...bank,
        isActive: true,
      },
    });
    bankMap.set(bank.slug, bankRecord);

    // Seed 2 default branches for each bank (Hà Nội & TP.HCM)
    const branches = [
      {
        branchName: "Hội Sở / Chi Nhánh Hà Nội - " + (bank.shortName ?? bank.name),
        provinceCode: "HN",
        districtCode: "HoanKiem",
        address: "Tòa nhà Hội Sở " + (bank.shortName ?? bank.name) + ", TP. Hà Nội",
        phone: bank.hotline ?? "1900 0000",
      },
      {
        branchName: "Chi Nhánh TP. Hồ Chí Minh - " + (bank.shortName ?? bank.name),
        provinceCode: "HCM",
        districtCode: "Quan1",
        address: "Chi nhánh " + (bank.shortName ?? bank.name) + ", Quận 1, TP. Hồ Chí Minh",
        phone: bank.hotline ?? "1900 0000",
      },
    ];

    for (const br of branches) {
      const existing = await prisma.bankBranch.findFirst({
        where: { bankId: bankRecord.id, branchName: br.branchName },
      });
      if (!existing) {
        await prisma.bankBranch.create({
          data: {
            bankId: bankRecord.id,
            ...br,
            isActive: true,
          },
        });
      }
    }
  }
  console.log("   ✅ Đã nạp thành công " + bankMap.size + " ngân hàng & chi nhánh");

  // 7. Products, Variants & Interest Rate Snapshots
  console.log("📈 7. Tạo Sản phẩm & Bản ghi Lãi suất Snapshots 2026...");
  const tietKiemCatId = categoryMap.get("tiet-kiem");
  const vayMuaNhaCatId = categoryMap.get("vay-mua-nha");
  const vayMuaXeCatId = categoryMap.get("vay-mua-xe");

  let productCount = 0;
  let rateCount = 0;

  for (const rateConfig of RATE_MATRIX_2026) {
    const bank = bankMap.get(rateConfig.bankSlug);
    if (!bank) continue;

    // A. Gói Tiết kiệm
    if (tietKiemCatId) {
      const pSlug = "tiet-kiem-" + bank.slug;
      const product = await prisma.financialProduct.upsert({
        where: { slug: pSlug },
        update: {
          name: "Tiết kiệm trực tuyến & tại quầy " + bank.shortName,
          shortDescription: "Gửi tiết kiệm sinh lời an toàn với lãi suất cao nhất tại " + bank.shortName,
          isPublic: true,
          status: "active",
        },
        create: {
          bankId: bank.id,
          categoryId: tietKiemCatId,
          slug: pSlug,
          name: "Tiết kiệm trực tuyến & tại quầy " + bank.shortName,
          shortDescription: "Gửi tiết kiệm sinh lời an toàn với lãi suất cao nhất tại " + bank.shortName,
          longDescription: "Sản phẩm tiết kiệm có kỳ hạn của " + bank.name + " với đa dạng hình thức nhận lãi, quản lý dễ dàng qua ứng dụng số.",
          isPublic: true,
          status: "active",
          rankingScore: rateConfig.savings.m12,
          featuredRank: 1,
        },
      });
      productCount++;

      const vSlug = "variant-tiet-kiem-" + bank.slug;
      const variant = await prisma.productVariant.upsert({
        where: { slug: vSlug },
        update: { variantName: "Tiết kiệm VND chuẩn" },
        create: {
          productId: product.id,
          slug: vSlug,
          variantName: "Tiết kiệm VND chuẩn",
          targetSegment: "Cá nhân",
          minAmount: 1000000,
          status: "active",
        },
      });

      const terms = [
        { term: 1, rate: rateConfig.savings.m1 },
        { term: 3, rate: rateConfig.savings.m3 },
        { term: 6, rate: rateConfig.savings.m6 },
        { term: 12, rate: rateConfig.savings.m12 },
        { term: 24, rate: rateConfig.savings.m24 },
      ];

      for (const t of terms) {
        const effectiveDate = new Date("2026-01-01T00:00:00Z");
        await prisma.interestRateSnapshot.upsert({
          where: {
            unique_rate_snapshot: {
              productVariantId: variant.id,
              rateType: "savings",
              termValue: t.term,
              termUnit: "month",
              effectiveFrom: effectiveDate,
              sourceId: rateSource.id,
            },
          },
          update: { rateValue: t.rate, status: "verified" },
          create: {
            productVariantId: variant.id,
            rateType: "savings",
            termValue: t.term,
            termUnit: "month",
            rateValue: t.rate,
            rateUnit: "percent_per_year",
            effectiveFrom: effectiveDate,
            sourceId: rateSource.id,
            status: "verified",
            createdById: adminUser.id,
          },
        });
        rateCount++;
      }
    }

    // B. Gói Vay mua nhà
    if (vayMuaNhaCatId) {
      const pSlug = "vay-mua-nha-" + bank.slug;
      const product = await prisma.financialProduct.upsert({
        where: { slug: pSlug },
        update: {
          name: "Vay mua nhà, đất nền & căn hộ " + bank.shortName,
          shortDescription: "Lãi suất ưu đãi từ " + rateConfig.homeLoan.promoRate + "%/năm, hạn mức vay tới " + rateConfig.homeLoan.maxLTV + "% giá trị tài sản.",
          isPublic: true,
          status: "active",
        },
        create: {
          bankId: bank.id,
          categoryId: vayMuaNhaCatId,
          slug: pSlug,
          name: "Vay mua nhà, đất nền & căn hộ " + bank.shortName,
          shortDescription: "Lãi suất ưu đãi từ " + rateConfig.homeLoan.promoRate + "%/năm, hạn mức vay tới " + rateConfig.homeLoan.maxLTV + "% giá trị tài sản.",
          longDescription: "Giải pháp an cư lý tưởng cùng " + bank.name + ". Thời hạn vay linh hoạt đến " + rateConfig.homeLoan.maxTermYear + " năm, thủ tục thẩm định tài sản nhanh chóng.",
          isPublic: true,
          status: "active",
          rankingScore: rateConfig.homeLoan.promoRate,
          featuredRank: 1,
        },
      });
      productCount++;

      const vSlug = "variant-vay-mua-nha-" + bank.slug;
      const variant = await prisma.productVariant.upsert({
        where: { slug: vSlug },
        update: {
          variantName: "Gói ưu đãi cố định " + rateConfig.homeLoan.promoMonths + " tháng",
          maxAmount: 20000000000,
          minTermMonth: 12,
          maxTermMonth: rateConfig.homeLoan.maxTermYear * 12,
        },
        create: {
          productId: product.id,
          slug: vSlug,
          variantName: "Gói ưu đãi cố định " + rateConfig.homeLoan.promoMonths + " tháng",
          targetSegment: "Cá nhân mua nhà",
          minAmount: 100000000,
          maxAmount: 20000000000,
          minTermMonth: 12,
          maxTermMonth: rateConfig.homeLoan.maxTermYear * 12,
          collateralRequired: true,
          incomeRequirement: "Từ 10 triệu VND/tháng",
          status: "active",
        },
      });

      const effectiveDate = new Date("2026-01-01T00:00:00Z");
      await prisma.interestRateSnapshot.upsert({
        where: {
          unique_rate_snapshot: {
            productVariantId: variant.id,
            rateType: "loan",
            termValue: rateConfig.homeLoan.promoMonths,
            termUnit: "month",
            effectiveFrom: effectiveDate,
            sourceId: rateSource.id,
          },
        },
        update: { rateValue: rateConfig.homeLoan.promoRate, status: "verified" },
        create: {
          productVariantId: variant.id,
          rateType: "loan",
          termValue: rateConfig.homeLoan.promoMonths,
          termUnit: "month",
          rateValue: rateConfig.homeLoan.promoRate,
          rateUnit: "percent_per_year",
          effectiveFrom: effectiveDate,
          sourceId: rateSource.id,
          status: "verified",
          createdById: adminUser.id,
        },
      });
      rateCount++;
    }

    // C. Gói Vay mua xe
    if (vayMuaXeCatId) {
      const pSlug = "vay-mua-xe-" + bank.slug;
      const product = await prisma.financialProduct.upsert({
        where: { slug: pSlug },
        update: {
          name: "Vay mua ô tô " + bank.shortName,
          shortDescription: "Hỗ trợ vay đến " + rateConfig.carLoan.maxLTV + "% giá trị xe, lãi suất từ " + rateConfig.carLoan.promoRate + "%/năm.",
          isPublic: true,
          status: "active",
        },
        create: {
          bankId: bank.id,
          categoryId: vayMuaXeCatId,
          slug: pSlug,
          name: "Vay mua ô tô " + bank.shortName,
          shortDescription: "Hỗ trợ vay đến " + rateConfig.carLoan.maxLTV + "% giá trị xe, lãi suất từ " + rateConfig.carLoan.promoRate + "%/năm.",
          longDescription: "Sở hữu chiếc xe mơ ước dễ dàng với gói tín dụng ưu đãi từ " + bank.name + ". Thời hạn vay đến " + rateConfig.carLoan.maxTermYear + " năm.",
          isPublic: true,
          status: "active",
          rankingScore: rateConfig.carLoan.promoRate,
          featuredRank: 2,
        },
      });
      productCount++;

      const vSlug = "variant-vay-mua-xe-" + bank.slug;
      const variant = await prisma.productVariant.upsert({
        where: { slug: vSlug },
        update: {
          variantName: "Gói ưu đãi cố định " + rateConfig.carLoan.promoMonths + " tháng",
          maxAmount: 5000000000,
          minTermMonth: 12,
          maxTermMonth: rateConfig.carLoan.maxTermYear * 12,
        },
        create: {
          productId: product.id,
          slug: vSlug,
          variantName: "Gói ưu đãi cố định " + rateConfig.carLoan.promoMonths + " tháng",
          targetSegment: "Cá nhân mua xe",
          minAmount: 50000000,
          maxAmount: 5000000000,
          minTermMonth: 12,
          maxTermMonth: rateConfig.carLoan.maxTermYear * 12,
          collateralRequired: true,
          status: "active",
        },
      });

      const effectiveDate = new Date("2026-01-01T00:00:00Z");
      await prisma.interestRateSnapshot.upsert({
        where: {
          unique_rate_snapshot: {
            productVariantId: variant.id,
            rateType: "loan",
            termValue: rateConfig.carLoan.promoMonths,
            termUnit: "month",
            effectiveFrom: effectiveDate,
            sourceId: rateSource.id,
          },
        },
        update: { rateValue: rateConfig.carLoan.promoRate, status: "verified" },
        create: {
          productVariantId: variant.id,
          rateType: "loan",
          termValue: rateConfig.carLoan.promoMonths,
          termUnit: "month",
          rateValue: rateConfig.carLoan.promoRate,
          rateUnit: "percent_per_year",
          effectiveFrom: effectiveDate,
          sourceId: rateSource.id,
          status: "verified",
          createdById: adminUser.id,
        },
      });
      rateCount++;
    }
  }
  console.log("   ✅ Đã tạo " + productCount + " sản phẩm tài chính & " + rateCount + " snapshots lãi suất");

  // 8. VIP Verified Bankers & Sample Reviews
  console.log("👔 8. Khởi tạo Hồ sơ Chuyên viên Banker VIP...");
  for (const b of VIP_BANKERS) {
    const bank = bankMap.get(b.bankSlug);
    const user = await prisma.user.upsert({
      where: { email: b.email },
      update: { status: "active" },
      create: {
        email: b.email,
        passwordHash: "$2b$10$K7L1OJ45/4Y2nIvhRVpCe.FSmYzZTEabu/sMsyGRFDvmsl7wHVpqG",
        status: "active",
        emailVerifiedAt: new Date(),
        profile: {
          create: { fullName: b.fullName, provinceCode: b.provinceCode },
        },
      },
    });

    const banker = await prisma.banker.upsert({
      where: { slug: b.slug },
      update: {
        userId: user.id,
        bankId: bank?.id,
        title: b.title,
        bio: b.bio,
        cityName: b.cityName,
        provinceCode: b.provinceCode,
        phonePublic: b.phonePublic,
        specialties: b.specialties,
        rating: b.rating,
        reviewCount: b.reviewCount,
        isVerified: true,
        isActive: true,
      },
      create: {
        slug: b.slug,
        userId: user.id,
        bankId: bank?.id,
        title: b.title,
        bio: b.bio,
        cityName: b.cityName,
        provinceCode: b.provinceCode,
        phonePublic: b.phonePublic,
        specialties: b.specialties,
        rating: b.rating,
        reviewCount: b.reviewCount,
        isVerified: true,
        isActive: true,
      },
    });

    const existingReview = await prisma.bankerReview.findFirst({
      where: { bankerId: banker.id },
    });
    if (!existingReview) {
      await prisma.bankerReview.create({
        data: {
          bankerId: banker.id,
          rating: 5,
          comment: "Chuyên viên tư vấn cực kỳ nhiệt tình, tính toán phương án trả nợ rõ ràng và hỗ trợ giải ngân hồ sơ rất nhanh!",
        },
      });
    }
  }
  console.log("   ✅ Đã khởi tạo " + VIP_BANKERS.length + " hồ sơ Banker VIP xác thực");

  // 9. Sample Articles
  console.log("📝 9. Tạo Bài viết Phân tích & Cẩm nang Tài chính...");
  const tinTucId = articleCatMap.get("tin-tuc");
  const camNangId = articleCatMap.get("cam-nang");

  if (tinTucId) {
    await prisma.article.upsert({
      where: { slug: "xu-huong-lai-suat-ngan-hang-2026" },
      update: {},
      create: {
        slug: "xu-huong-lai-suat-ngan-hang-2026",
        title: "Dự báo Xu hướng Lãi suất Tiết kiệm và Vay vốn 2026: Cơ hội nào cho người mua nhà?",
        excerpt: "Phân tích chi tiết định hướng chính sách tiền tệ của Ngân hàng Nhà nước và mặt bằng lãi suất các ngân hàng trong năm 2026.",
        content: "Mặt bằng lãi suất năm 2026 đang ghi nhận sự ổn định với các gói kích cầu tín dụng mua nhà ở xã hội và bất động sản thương mại. Các ngân hàng thương mại lớn tiếp tục duy trì mức lãi suất ưu đãi cố định 12-24 tháng đầu nhằm tạo điều kiện thuận lợi nhất cho người dân tiếp cận nguồn vốn an cư.",
        categoryId: tinTucId,
        authorName: "Hội đồng Chuyên gia Bankng",
        readTimeMin: 6,
        status: "active",
        isFeatured: true,
      },
    });
  }

  if (camNangId) {
    await prisma.article.upsert({
      where: { slug: "kinh-nghiem-vay-mua-nha-lan-dau" },
      update: {},
      create: {
        slug: "kinh-nghiem-vay-mua-nha-lan-dau",
        title: "Cẩm nang 5 Bước Vay Mua Nhà Lần Đầu: Tránh bẫy lãi suất thả nổi",
        excerpt: "Những kinh nghiệm thực chiến giúp bạn cân đối thu nhập, lựa chọn ngân hàng có biên độ lãi suất sau ưu đãi tốt nhất.",
        content: "Khi vay mua nhà, người mua cần chú ý không chỉ lãi suất ưu đãi ban đầu mà phải xem xét kỹ biên độ thả nổi (thường là lãi suất cơ sở + biên độ 3.0% - 3.5%). Hãy sử dụng công cụ tính toán của Bankng để lập kế hoạch tài chính tối ưu.",
        categoryId: camNangId,
        authorName: "Đội ngũ Biên tập Bankng",
        readTimeMin: 8,
        status: "active",
        isFeatured: true,
      },
    });
  }
  console.log("   ✅ Đã nạp bài viết mẫu");

  // Summary
  const [uCount, bCount, pCount, rCount, bankerCount] = await Promise.all([
    prisma.user.count(),
    prisma.bank.count(),
    prisma.financialProduct.count(),
    prisma.interestRateSnapshot.count(),
    prisma.banker.count(),
  ]);

  console.log("\n═════════════════════════════════════════════════════════");
  console.log("🎉 SEED DỮ LIỆU PHASE 13 HOÀN TẤT THÀNH CÔNG RỰC RỠ!");
  console.log("   🏦 Ngân hàng đối tác:     " + bCount);
  console.log("   📊 Sản phẩm tài chính:    " + pCount);
  console.log("   📈 Snapshots lãi suất:    " + rCount);
  console.log("   👔 Hồ sơ Banker VIP:      " + bankerCount);
  console.log("   👥 Tổng Users hệ thống:   " + uCount);
  console.log("═════════════════════════════════════════════════════════\n");
}

main()
  .catch((e) => {
    console.error("❌ Lỗi khi seed dữ liệu:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
