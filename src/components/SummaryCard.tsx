
interface SummaryCardProps {
  title: string;
  value: string | number;
}

function SummaryCard(props: SummaryCardProps) {
  return (
    <div className="card">
      <h3>{props.title}</h3>
      <h2>{props.value}</h2>
    </div>
  );
}

export default SummaryCard;
