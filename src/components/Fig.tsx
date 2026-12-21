import type { Figure } from "virtual:content";

type FigProps = {
  figure?: Figure;
  alt: string;
  eager?: boolean;
};

/** 작업 이미지. 누르면 원본이 열리고, 이미지가 없으면 회색 자리 표시를 보여준다. */
export default function Fig({ figure, alt, eager = false }: FigProps) {
  return (
    <figure className="fig">
      {figure ? (
        <a className="fig__frame" href={figure.src} target="_blank" rel="noreferrer" title="원본 크기로 보기">
          <img
            src={figure.src}
            alt={figure.caption ?? alt}
            width={figure.width}
            height={figure.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        </a>
      ) : (
        <div className="fig__frame placeholder" role="img" aria-label={`${alt} 이미지 준비 중`}>
          <span>이미지 준비 중</span>
        </div>
      )}
      {figure?.caption ? <figcaption>{figure.caption}</figcaption> : null}
    </figure>
  );
}
