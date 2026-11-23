import "./ListRow.css";

type ListRowProps = {
  year: string;
  title: string;
  detail?: string;
};

export function ListRow({ year, title, detail }: ListRowProps) {
  return (
    <div className="list-row">
      <span className="list-row__year">{year}</span>
      <span className="list-row__title">{title}</span>
      <span className="list-row__detail">{detail}</span>
    </div>
  );
}
