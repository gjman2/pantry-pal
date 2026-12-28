export default function SummaryCard({
  title,
  value,
  textColour,
  icon: Icon,
  iconColor,
  iconBgColor,
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Summary Information */}
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className={`mt-3 text-3xl font-bold ${textColour}`}>{value}</h2>
        </div>

        {/* Summary Icon */}
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBgColor}`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}
