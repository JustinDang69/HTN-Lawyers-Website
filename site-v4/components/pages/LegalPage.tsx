import { ui, type Locale } from "@/content/copy";
import { brand } from "@/content/firm";
import { PageHero, Shell } from "../ui";

const copy = {
  privacy: {
    en: "For questions about how HTN Lawyers handles personal information, or to ask about access to or correction of information you have provided, contact the firm by email.",
    vi: "Để hỏi về cách HTN Lawyers xử lý thông tin cá nhân, hoặc để yêu cầu xem hoặc chỉnh sửa thông tin đã cung cấp, vui lòng liên hệ hãng luật qua email.",
  },
  disclaimer: {
    en: "The information on this website is general information only. It does not constitute legal advice. Seek advice about your individual circumstances before acting on it.",
    vi: "Thông tin trên website này chỉ mang tính tổng quát và không phải là tư vấn pháp lý. Quý khách nên xin tư vấn về hoàn cảnh cụ thể của mình trước khi dựa vào thông tin này để hành động.",
  },
};

export function LegalPage({ locale, kind }: { locale: Locale; kind: "privacy" | "disclaimer" }) {
  const t = ui[locale];
  return (
    <Shell locale={locale} page={kind}>
      <PageHero label="HTN Lawyers" title={t.nav[kind]} />
      <section className="bg-stone text-text">
        <div className="container-site max-w-3xl py-24 md:py-28">
          <p className="text-lg leading-relaxed text-muted">{copy[kind][locale]}</p>
          <p className="mt-6 text-lg">
            <a href={`mailto:${brand.email}`} className="link-quiet underline">
              {brand.email}
            </a>
          </p>
          {kind === "disclaimer" && (
            <section id="organisation-marks" aria-label={locale === "en" ? "Third-party marks" : "Nhãn hiệu bên thứ ba"} className="mt-12 scroll-mt-24 border-t border-line pt-8">
              <p className="leading-relaxed text-muted">
                {locale === "en"
                  ? "The organisations and marks shown on the About page are referenced in connection with working relationships. Their inclusion does not imply a formal partnership, sponsorship or endorsement."
                  : "Trang Giới thiệu đề cập các tổ chức và biểu trưng trong bối cảnh quan hệ công tác. Việc hiển thị không hàm ý quan hệ đối tác chính thức, tài trợ hoặc bảo chứng."}
              </p>
              <p className="mt-3 text-sm text-muted">{locale === "en" ? "PEXA is a trade mark of Property Exchange Australia Ltd." : "PEXA là nhãn hiệu của Property Exchange Australia Ltd."}</p>
            </section>
          )}
        </div>
      </section>
    </Shell>
  );
}
