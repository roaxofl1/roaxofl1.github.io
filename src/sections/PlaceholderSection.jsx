import SectionTitle from '../components/SectionTitle.jsx';

export default function PlaceholderSection({ id, title, dark = false, note }) {
  return (
    <section id={id} className={`page-section ${dark ? 'page-section--dark' : 'page-section--light'}`} aria-label={title}>
      <div className="section-inner">
        <SectionTitle word={title} />
        <p className="section-placeholder">[임시 영역] {note} — 섹션 상세 디자인은 다음 단계에서 구현합니다.</p>
      </div>
    </section>
  );
}
