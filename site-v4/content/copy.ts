/**
 * Language-specific firm content (verbatim, with inventory IDs) and
 * interface labels.
 *
 * - `firm` blocks are ORIGINAL website content. Never edit without approval.
 * - `ui` blocks are interface/navigation labels written for the new site.
 *   They make no legal or marketing claims.
 */

export type Locale = "en" | "vi";

/* ------------------------------------------------------------------ */
/* Original content                                                    */
/* ------------------------------------------------------------------ */

/** I-EN-1 – English services statement (P2) */
export const enServicesStatement =
  "At HTN Lawyers, we provide legal services, legal advice, legal documents drafting, legal representation, litigation and advocacy, dispute resolution, appeal intervention and prosecution services, service of legal documents, debts recovery, injunction applications and court orders execution.";

/**
 * I-EN-1 shown as an index. Each fragment is a verbatim slice of the
 * sentence above (capitalisation of the first letter is visual only, via CSS).
 */
export const enServiceFragments = [
  "legal services",
  "legal advice",
  "legal documents drafting",
  "legal representation",
  "litigation and advocacy",
  "dispute resolution",
  "appeal intervention and prosecution services",
  "service of legal documents",
  "debts recovery",
  "injunction applications",
  "court orders execution",
];

/** I-EN-2 – English technology statement (P2) */
export const enTechnologyStatement =
  "HTN Lawyers invests and implements digitalisation technologies, blockchain technology, artificial intelligence technology, small data technology, cloud storage, electronic signatures and smart contracts to help save the environment, reduce costs, ensure security, maximise convenience, timely and best quality services for our clients.";

/** I-VI-1..3 – Vietnamese firm statements (P1) */
export const viStatements = [
  "Công ty Luật Huỳnh Thành Nhân đầu tư công nghệ chuyển đổi số, công nghệ chuỗi khối và trí tuệ nhân tạo giúp bảo vệ môi trường, giảm thiểu chi phí, đảm bảo an ninh, bảo mật, tiện lợi, nhanh chóng và hiệu quả cho Quý khách hàng.",
  "Quý khách hàng của Công ty có thể gặp mặt với Luật sư, nhận tư vấn dịch vụ, ký kết thỏa thuận hợp đồng, truy cập thông tin tài liệu cá nhân hoàn toàn bằng các giao diện số, mọi lúc mọi nơi.",
  "Công ty Luật Huỳnh Thành Nhân sử dụng công nghệ dữ liệu lớn, dữ liệu nhỏ, kết nối trực tiếp các nền tảng số từ các cơ quan chức năng như Tòa án Bang Victoria, Sở địa chính, Văn phòng Đăng ký đất đai, Trung tâm đo đạc bản đồ, Sở tài chính chứng khoán, vv nhằm nâng cao năng lực dịch vụ.",
];

/** S-VI-1..5 – Vietnamese legal service types (P1) */
export const viServices = [
  "Dịch vụ Pháp lý",
  "Kiện tụng Bào chữa",
  "Can thiệp Pháp chế",
  "Tống đạt Thu hồi",
  "Cưỡng chế Thi hành án",
];

/** Original section headings */
export const headings = {
  enPracticeAreas: "OUR AREAS OF PRACTICE", // P2
  viPracticeAreas: "Các lĩnh vực hoạt động", // P1
  contactUs: "Contact Us", // P1, P4
  ourTeam: "Our Team", // nav label P1–P4
};

/** A-EN-1..15 (P2) */
export const enPracticeAreas = [
  "Criminal law",
  "Civil law",
  "Property law",
  "Immigration law",
  "Family and divorce law",
  "Wills and estate law",
  "Consumer and Commercial law",
  "Company law",
  "Taxation law",
  "Human Rights law",
  "Employment law",
  "WorkCover law",
  "Transport Accident law",
  "Personal Injury law",
  "Administrative law",
];

/** A-VI-1..12 (P1); three translated companion topics follow. */
export const viPracticeAreas = [
  "Luật hình sự",
  "Luật dân sự",
  "Luật tài sản nhà đất/ trí tuệ",
  "Luật di trú quốc tịch",
  "Luật hôn nhân gia đình",
  "Luật di chúc thừa kế",
  "Luật thương mại tiêu dùng",
  "Luật công ty doanh nghiệp",
  "Luật thuế/ quỹ hưu trí",
  "Luật nhân quyền",
  "Luật lao động",
  "Luật bảo hiểm tai nạn lao động",
  "Luật tai nạn giao thông",
  "Luật về thương tích cá nhân",
  "Luật hành chính",
];

/* ------------------------------------------------------------------ */
/* Interface labels (new, non-substantive)                             */
/* ------------------------------------------------------------------ */

export const ui = {
  en: {
    skip: "Skip to main content",
    nav: {
      home: "Home",
      services: "Legal Services",
      practiceAreas: "Practice Areas",
      team: "Our Team",
      about: "About",
      contact: "Contact",
      privacy: "Privacy",
      disclaimer: "Disclaimer",
    },
    menu: "Menu",
    close: "Close",
    languageLabel: "Language",
    switchTo: "Tiếng Việt",
    switchShort: "VI",
    currentShort: "EN",
    callUs: "Call",
    emailUs: "Email",
    getDirections: "Get directions",
    loadMap: "Show map",
    mapTitle: (name: string) => `Map showing ${name}`,
    offices: "Offices",
    viewAll: "View all",
    meetTeam: "Meet the team",
    allPracticeAreas: "All practice areas",
    contactCta: "Contact the firm",
    servicesLabel: "Legal services",
    ourServices: "Our services",
    firmLabel: "The firm",
    teamLabel: "People",
    officesLabel: "Offices",
    practiceLabel: "Practice",
    technology: "Technology",
    brandValues: "Our values",
    qualifications: "Qualifications",
    legalPractitioners: "Legal practitioners",
    supportTeam: "Conveyancing, business and administration",
    portraitPending: "Portrait to be supplied",
    generalEnquiries: "General enquiries",
    phone: "Phone",
    email: "Email",
    address: "Address",
    building: "Building",
    notFoundTitle: "Page not found",
    notFoundBody: "The page you are looking for does not exist or has moved.",
    backHome: "Return to the homepage",
    rights: "All rights reserved.",
    demoNotice: "Review demo — not the live website.",
    secFirm: "The firm",
    secPractice: "Practice areas",
    secServices: "Legal services",
    secTeam: "Our team",
    secContact: "Contact",
    secValues: "Values",
    secTechnology: "Technology",
    viewPractice: "View practice",
    allAreas: (n: number) => `All ${n} practice areas`,
    aboutFirm: "About the firm",
    speakWithUs: "Speak with us.",
    office: "Office",
    statAreas: "Practice areas",
    statTeam: "Team members",
    statPractitioners: "Legal practitioners",
    meetFull: "Meet the full team",
    heroLabel: "HTN Lawyers / Melbourne",
    reserved: "Reserved page",
  },
  vi: {
    skip: "Chuyển đến nội dung chính",
    nav: {
      home: "Trang chủ",
      services: "Dịch vụ Pháp lý",
      practiceAreas: "Lĩnh vực hoạt động",
      team: "Đội ngũ",
      about: "Giới thiệu",
      contact: "Liên hệ",
      privacy: "Chính sách bảo mật",
      disclaimer: "Miễn trừ trách nhiệm",
    },
    menu: "Menu",
    close: "Đóng",
    languageLabel: "Ngôn ngữ",
    switchTo: "English",
    switchShort: "EN",
    currentShort: "VI",
    callUs: "Gọi",
    emailUs: "Email",
    getDirections: "Chỉ đường",
    loadMap: "Hiển thị bản đồ",
    mapTitle: (name: string) => `Bản đồ ${name}`,
    offices: "Văn phòng",
    viewAll: "Xem tất cả",
    meetTeam: "Gặp gỡ đội ngũ",
    allPracticeAreas: "Tất cả lĩnh vực",
    contactCta: "Liên hệ với chúng tôi",
    servicesLabel: "Dịch vụ",
    ourServices: "Dịch vụ của chúng tôi",
    firmLabel: "Công ty",
    teamLabel: "Đội ngũ",
    officesLabel: "Văn phòng",
    practiceLabel: "Lĩnh vực",
    technology: "Công nghệ",
    brandValues: "Giá trị",
    qualifications: "Bằng cấp",
    legalPractitioners: "Luật sư",
    supportTeam: "Chuyển nhượng, kinh doanh và hành chính",
    portraitPending: "Ảnh chân dung sẽ được bổ sung",
    generalEnquiries: "Liên hệ chung",
    phone: "Điện thoại",
    email: "Email",
    address: "Địa chỉ",
    building: "Tòa nhà",
    notFoundTitle: "Không tìm thấy trang",
    notFoundBody: "Trang bạn tìm không tồn tại hoặc đã được di chuyển.",
    backHome: "Quay lại trang chủ",
    rights: "Bảo lưu mọi quyền.",
    demoNotice: "Bản demo để duyệt — không phải trang web chính thức.",
    secFirm: "Công ty",
    secPractice: "Lĩnh vực hoạt động",
    secServices: "Dịch vụ pháp lý",
    secTeam: "Đội ngũ",
    secContact: "Liên hệ",
    secValues: "Giá trị",
    secTechnology: "Công nghệ",
    viewPractice: "Xem lĩnh vực",
    allAreas: (n: number) => `Tất cả ${n} lĩnh vực`,
    aboutFirm: "Giới thiệu công ty",
    speakWithUs: "Liên hệ với chúng tôi.",
    office: "Văn phòng",
    statAreas: "Lĩnh vực hoạt động",
    statTeam: "Thành viên",
    statPractitioners: "Luật sư",
    meetFull: "Xem toàn bộ đội ngũ",
    heroLabel: "HTN Lawyers / Melbourne",
    reserved: "Trang dành sẵn",
  },
} as const;

export type UI = (typeof ui)["en"] | (typeof ui)["vi"];
