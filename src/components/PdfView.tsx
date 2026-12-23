import { useState } from "react";
import type { Pdf } from "virtual:content";
import { useLang } from "../lib/i18n";

/**
 * PDF 목록과 뷰어. 제목을 누르면 아래 뷰어에 그 PDF가 나온다.
 * PDF 뷰어가 없는 브라우저(주로 휴대폰)에서는 목록과 열기 링크만 나온다.
 */
export default function PdfView({ pdfs, title }: { pdfs: Pdf[]; title: string }) {
  const { t } = useLang();
  const [selected, setSelected] = useState(0);
  const canView = navigator.pdfViewerEnabled;
  const labelOf = (pdf: Pdf) => pdf.caption ?? title;
  const current = pdfs[selected];

  return (
    <div className="pdf">
      <ul className="pdf__list">
        {pdfs.map((pdf, index) => (
          <li key={pdf.name}>
            {canView && pdfs.length > 1 ? (
              <button type="button" className="pdf__title" aria-pressed={index === selected} onClick={() => setSelected(index)}>
                {labelOf(pdf)}
              </button>
            ) : (
              <span className="pdf__title">{labelOf(pdf)}</span>
            )}
            <a href={pdf.src} target="_blank" rel="noreferrer" className="pdf__open">
              {t("pdf_open")} ↗ <small className="num">{(pdf.size / 1024 / 1024).toFixed(1)} MB</small>
            </a>
          </li>
        ))}
      </ul>
      {canView ? <iframe key={current.src} src={current.src} title={labelOf(current)} loading="lazy" /> : null}
    </div>
  );
}
