
import {
  Thermometer,
  Ruler,
  Weight,
} from "lucide-react";

import useConverter from "../hooks/useConverter";

const icons = {
  temperature: Thermometer,
  length: Ruler,
  weight: Weight,
};

export default function ConverterTabs() {
  const {
    unitCategories,
    activeCategory,
    handleCategoryChange,
  } = useConverter();

  return (
    <div className="grid grid-cols-3 gap-3">
      {unitCategories.map((category) => {
        const Icon = icons[category.id];
        const active = activeCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => handleCategoryChange(category.id)}
            className={`flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 transition duration-200 sm:flex-row sm:gap-3 sm:p-5 ${
              active
                ? "border-indigo-600 bg-indigo-600 text-white shadow-xl shadow-indigo-200"
                : "border-slate-200 bg-white text-slate-500 hover:border-indigo-300 hover:bg-indigo-50"
            }`}
          >
            <Icon size={22} />

            <span className="text-xs font-bold sm:text-sm">
              {category.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
