import type { Pdf } from "virtual:content";
import { useLang } from "../lib/i18n";

/** PDF를 페이지 안에서 보여준다. PDF 뷰어가 없는 브라우저(주로 휴대폰)에서는 열기 버튼만 나온다. */
export default function PdfView({ pdf, title }: { pdf: Pdf; title: string }) {
  const { t } = useLang();
  return (
    <div className="pdf">
      <a href={pdf.src} target="_blank" rel="noreferrer" className="pdf__open">
        {t("pdf_open")} ↗ <small className="num">{(pdf.size / 1024 / 1024).toFixed(1)} MB</small>
      </a>
      {navigator.pdfViewerEnabled ? <iframe src={pdf.src} title={title} loading="lazy" /> : null}
    </div>
  );
}
