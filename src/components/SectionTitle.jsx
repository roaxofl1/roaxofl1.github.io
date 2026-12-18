export default function SectionTitle({ word }) {
  const endsWithT = word.endsWith('T');
  return <h2 className="section-heading" aria-label={word}>{endsWithT ? <>{word.slice(0, -1)}<span className="section-heading__accent" aria-hidden="true">T</span></> : word}</h2>;
}
