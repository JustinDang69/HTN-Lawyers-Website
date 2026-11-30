import { enServiceFragments, viServices, type Locale } from "./copy";

const topics = [
  ["advice", "Tư vấn pháp lý", "Advice on legal rights, obligations and available options.", "Tư vấn về quyền, nghĩa vụ và các hướng xử lý."],
  ["documents", "Soạn thảo văn bản pháp lý", "Drafting legal documents relevant to a matter or transaction.", "Soạn thảo văn bản pháp lý phù hợp với vụ việc hoặc giao dịch."],
  ["representation", "Đại diện pháp lý", "Acting on a client’s behalf in legal matters.", "Thay mặt khách hàng trong các vấn đề pháp lý."],
  ["litigation", "Kiện tụng và bào chữa", "Representation and advocacy in legal proceedings.", "Đại diện, tranh tụng và bào chữa trong quá trình tố tụng."],
  ["dispute-resolution", "Giải quyết tranh chấp", "Assistance with resolving legal disputes.", "Hỗ trợ giải quyết tranh chấp pháp lý."],
  ["appeals", "Can thiệp trong thủ tục kháng cáo và công tố", "Assistance in matters involving appeals, intervention and prosecution proceedings.", "Hỗ trợ các vấn đề liên quan đến kháng cáo, can thiệp tố tụng và thủ tục công tố."],
  ["service-of-documents", "Tống đạt văn bản pháp lý", "Arranging service of legal documents.", "Hỗ trợ tống đạt văn bản pháp lý."],
  ["debt-recovery", "Thu hồi nợ", "Assistance with steps to recover outstanding debts.", "Hỗ trợ thực hiện các bước thu hồi khoản nợ chưa thanh toán."],
  ["injunctions", "Yêu cầu tòa án ban hành lệnh", "Assistance with applications for injunctions.", "Hỗ trợ xin lệnh của tòa để yêu cầu thực hiện hoặc ngăn chặn một hành vi."],
  ["enforcement", "Thi hành lệnh của tòa án", "Assistance with enforcing court orders.", "Hỗ trợ thi hành lệnh và quyết định của tòa án."],
] as const;

// The original generic first item is the page heading. The four remaining
// Vietnamese headings are categories for the ten specific English entries.
export const serviceGroups = [
  { title: { en: "Advice and documents", vi: "Tư vấn và văn bản pháp lý" }, start: 0, end: 2 },
  { title: { en: "Litigation and advocacy", vi: viServices[1] }, start: 2, end: 5 },
  { title: { en: "Intervention and court applications", vi: viServices[2] }, start: 5, end: 6 },
  { title: { en: "Service and recovery", vi: viServices[3] }, start: 6, end: 8 },
  { title: { en: "Court orders and enforcement", vi: viServices[4] }, start: 8, end: 10 },
] as const;

export function legalServices(locale: Locale) {
  return topics.map(([slug, titleVi, descriptionEn, descriptionVi], index) => ({
    slug,
    title: locale === "en" ? enServiceFragments[index + 1] : titleVi,
    description: locale === "en" ? descriptionEn : descriptionVi,
  }));
}
