export default function SectionTitle({ eyebrow, title, accent, description, id }) {
  return <div className="section-heading" id={id}><div><div className="eyebrow"><span />{eyebrow}</div><h2>{title} <span>{accent}</span></h2></div>{description && <p>{description}</p>}</div>;
}
