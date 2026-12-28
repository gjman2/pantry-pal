import { Package } from "lucide-react";
import { CATEGORY_ICONS } from "../constants/categoryIcons";

export default function CategoryIcon({ code }) {
  const Icon = CATEGORY_ICONS[code] || Package;

  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50">
      <Icon className="h-5 w-5 text-green-700" />
    </div>
  );
}
