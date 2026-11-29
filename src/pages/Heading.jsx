export default function Heading({ small, title, sub }) {
  return (
    <div className="heading">
      <p className="heading-small">{small}</p>
      <h2 className="heading-title">{title}</h2>
      {sub && <p className="heading-sub">{sub}</p>}
    </div>
  );
}
