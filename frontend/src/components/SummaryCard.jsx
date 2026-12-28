export default function SummaryCard({ title, value, textColour }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className={`mt-3 text-3xl font-bold ${textColour}`}>{value}</h2>
    </div>
  );
}
