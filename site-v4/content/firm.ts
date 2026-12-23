/**
 * Verbatim firm content, sourced from docs/05-content-inventory.md.
 * Each value carries its inventory ID. DO NOT reword, translate or
 * "tidy" these strings without the firm's approval.
 */

export const brand = {
  name: "HTN LAWYERS", // B1
  nameDisplay: "HTN Lawyers", // B1 – same name, title case for running text
  tagline: ["Trust", "Excellence", "Service"], // B2 (from logo image)
  emblemSlogan: "WE STAND FOR RIGHT", // B3 (from emblem image)
  viFirmPrefix: "Công Ty Luật", // B4
  viFirmName: "HUỲNH THÀNH NHÂN", // B4
  viSlogan: "Tiên phong dẫn đầu chất lượng và dịch vụ", // B5
  email: "info@htnlawyers.com", // C4
  website: "www.htnlawyers.com", // C8
} as const;

export type OfficeId = "melbourne" | "southbank";

export interface Office {
  id: OfficeId;
  labelEn: string;
  labelVi: string;
  nameEn: string; // C2
  nameVi: string; // C1
  buildingEn: string; // C6
  buildingVi: string; // C5
  phone: string; // C3
  phoneHref: string;
  email: string; // C4
  address: string; // C7
  addressLines: [string, string];
  locality: string;
  postcode: string;
  mapEmbed: string; // C9 – same embed parameters as the existing site
  mapLink: string;
  photo: { src: string; width: number; height: number; altEn: string; altVi: string; position: string };
}

export const firmContact = {
  phone: "1800 866 888",
  phoneHref: "tel:1800866888",
  email: brand.email,
};

function mapDirections(address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

export const offices: Office[] = [
  {
    id: "melbourne",
    labelEn: "Head office",
    labelVi: "Trụ sở chính",
    nameEn: "HTN Lawyers Melbourne",
    nameVi: "Văn phòng HTN Lawyers Melbourne",
    buildingEn: "St Kilda Road Towers",
    buildingVi: "Tòa nhà St Kilda Road Towers",
    // Official public hotline (principal, V5). Replaced the previous 0426 389 839.
    ...firmContact,
    address: "Suite 601, 1 Queens Rd, Melbourne VIC 3004",
    addressLines: ["Suite 601, 1 Queens Rd", "Melbourne VIC 3004"],
    locality: "Melbourne",
    postcode: "3004",
    mapEmbed:
      "https://maps.google.com/maps?hl=en&ll=-37.835891,144.973816&q=-37.835768,144.973876&z=17&output=embed",
    mapLink: mapDirections("St Kilda Road Towers, 1 Queens Rd, Melbourne VIC 3004"),
    photo: {
      src: "/images/offices/skr-office-1920.webp",
      width: 1920,
      height: 945,
      position: "object-[30%_50%]",
      altEn: "Entrance of St Kilda Road Towers, 1 Queens Road, Melbourne",
      altVi: "Lối vào tòa nhà St Kilda Road Towers, 1 Queens Road, Melbourne",
    },
  },
  {
    id: "southbank",
    labelEn: "Office",
    labelVi: "Văn phòng",
    nameEn: "HTN Lawyers Southbank",
    nameVi: "Văn phòng HTN Lawyers Southbank",
    buildingEn: "Southbank",
    buildingVi: "Southbank",
    ...firmContact,
    address: "Level 9, 308–320 City Rd, Southbank VIC 3006",
    addressLines: ["Level 9, 308–320 City Rd", "Southbank VIC 3006"],
    locality: "Southbank",
    postcode: "3006",
    mapEmbed: "https://maps.google.com/maps?hl=en&ll=-37.827165,144.958478&q=308+City+Rd,+Southbank+VIC+3006&z=17&output=embed",
    mapLink: mapDirections("308 City Rd, Southbank VIC 3006"),
    photo: {
      src: "/images/offices/southbank-city-road.webp",
      width: 1280,
      height: 670,
      position: "object-center",
      altEn: "The Southbank office building at 308–320 City Road",
      altVi: "Tòa nhà văn phòng Southbank tại 308–320 City Road",
    },
  },
];

export interface Person {
  id: string; // inventory T1–T6
  slug: string;
  name: string;
  nameEn?: string;
  titleEn: string;
  credentialsEn: string;
  titleVi: string;
  credentialsVi: string[];
  photo: string | null; // null = original not yet supplied
  initials: string;
  practitioner: boolean;
}

/** Order preserved from the existing homepage (Q12). */
export const team: Person[] = [
  {
    id: "T1",
    slug: "huynh-thanh-nhan",
    name: "LS Huỳnh Thành Nhân",
    nameEn: "Nhan Thanh Huynh",
    titleEn: "Director/ Principal Solicitor",
    credentialsEn: "BCom MCom JD GDLP",
    titleVi: "Giám đốc/ Chánh Văn phòng",
    credentialsVi: [
      "Cử nhân Thương mại",
      "Thạc sĩ Thương mại",
      "Tiến sĩ Luật sư",
      "Cao học Đào tạo Hành nghề Luật sư",
    ],
    photo: "huynh-thanh-nhan",
    initials: "HTN",
    practitioner: true,
  },
  {
    id: "T2",
    slug: "george-g-ghobrial",
    name: "George G Ghobrial",
    titleEn: "Solicitor",
    credentialsEn: "BCom MCom LLB GDLP",
    titleVi: "Luật sư",
    credentialsVi: [
      "Cử nhân Thương mại",
      "Thạc sĩ Thương mại",
      "Cử nhân Luật",
      "Cao học Đào tạo Hành nghề Luật sư",
    ],
    photo: "george-g-ghobrial",
    initials: "GG",
    practitioner: true,
  },
  {
    id: "T3",
    slug: "mike-tran",
    name: "Mike Tran",
    titleEn: "Solicitor",
    credentialsEn: "BArts LLB",
    titleVi: "Luật sư",
    credentialsVi: ["Cử nhân KH XHNV", "Cử nhân Luật"],
    photo: "mike-tran",
    initials: "MT",
    practitioner: true,
  },
  {
    id: "T4",
    slug: "christopher-huynh",
    name: "Christopher Huynh",
    titleEn: "Conveyancer",
    credentialsEn: "Adv Dip Conveyancing",
    titleVi: "Chuyển nhượng viên",
    credentialsVi: ["Cao đẳng Nâng cao Luật Công chứng"],
    photo: "christopher-huynh", // original photo from htnlawyers.com/home/our-team
    initials: "CH",
    practitioner: false,
  },
  {
    id: "T5",
    slug: "henry-nguyen",
    name: "Henry Nguyen", // corrected from "Huy T Nguyen" (10 Dec 2026)
    titleEn: "Business Development Manager",
    credentialsEn: "BBus",
    titleVi: "Quản lý Phát triển Kinh doanh",
    credentialsVi: ["Cử nhân QTKD"],
    photo: "henry-nguyen",
    initials: "HN",
    practitioner: false,
  },
  // Added 10 Dec 2026 with a firm-approved portrait. Title only: no invented
  // qualifications, and no "LS" prefix (not presented as a Solicitor).
  {
    id: "T9",
    slug: "vincent-duong",
    name: "Vincent Duong",
    titleEn: "Law Clerk",
    credentialsEn: "",
    titleVi: "Trợ lý Pháp lý",
    credentialsVi: [],
    photo: "vincent-duong",
    initials: "VD",
    practitioner: false,
  },
  {
    id: "T10",
    slug: "lee-tran",
    name: "Lee Tran",
    titleEn: "Law Clerk",
    credentialsEn: "",
    titleVi: "Trợ lý Pháp lý",
    credentialsVi: [],
    photo: "lee-tran",
    initials: "LT",
    practitioner: false,
  },
  {
    id: "T11",
    slug: "queenie-doan",
    name: "Queenie Doan",
    titleEn: "Law Clerk",
    credentialsEn: "",
    titleVi: "Trợ lý Pháp lý",
    credentialsVi: [],
    photo: "queenie-doan",
    initials: "QD",
    practitioner: false,
  },
  {
    id: "T6",
    slug: "justin-dang",
    name: "Justin Dang",
    titleEn: "Legal Solutions Engineer",
    credentialsEn: "DipBus",
    titleVi: "Kỹ sư Giải pháp Pháp lý",
    credentialsVi: ["Cao đẳng Kinh doanh"],
    photo: "justin-dang-v2",
    initials: "JD",
    practitioner: false,
  },
  // Added 1 Dec 2026 with firm-approved portraits. Names only for now:
  // titles added 10 Dec 2026 (empty credential fields are not rendered).
  {
    id: "T7",
    slug: "alan-le",
    name: "Alan Le",
    titleEn: "Legal Solutions Engineer",
    credentialsEn: "",
    titleVi: "Kỹ sư Giải pháp Pháp lý",
    credentialsVi: [],
    photo: "alan-le",
    initials: "AL",
    practitioner: false,
  },
  {
    id: "T8",
    slug: "tristan-tran",
    name: "Tristan Tran",
    titleEn: "Legal Solutions Engineer",
    credentialsEn: "",
    titleVi: "Kỹ sư Giải pháp Pháp lý",
    credentialsVi: [],
    photo: "tristan-tran",
    initials: "TT",
    practitioner: false,
  },
  {
    id: "T12",
    slug: "tim-nguyen",
    name: "Tim Nguyen",
    titleEn: "Solutions Engineer Intern",
    credentialsEn: "",
    titleVi: "Thực tập sinh Kỹ sư Giải pháp",
    credentialsVi: [],
    photo: "tim-nguyen-v2",
    initials: "TN",
    practitioner: false,
  },
];

/** Head office, also used by existing callers of the shared business contact details. */
export const office = offices[0];

/**
 * Display name per language. "LS" (Luật sư) is a Vietnamese professional
 * prefix: shown on Vietnamese pages only. English pages show the name alone.
 */
export function personName(p: Person, locale: "en" | "vi"): string {
  return locale === "vi" ? p.name : p.nameEn ?? p.name.replace(/^LS\s+/, "");
}
