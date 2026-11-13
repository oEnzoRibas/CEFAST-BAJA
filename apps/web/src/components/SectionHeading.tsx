type Props = { number: string; eyebrow: string; title: string };

export function SectionHeading({ number, eyebrow, title }: Props) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span>{number}</span> / {eyebrow}
      </p>
      <h2>{title}</h2>
    </div>
  );
}
