
import useConverter from "../hooks/useConverter";

const examples = {
  temperature: [
    { value: "0", from: "celsius", to: "fahrenheit", label: "Freezing point" },
    { value: "100", from: "celsius", to: "fahrenheit", label: "Boiling point" },
    { value: "37", from: "celsius", to: "fahrenheit", label: "Body temperature" },
  ],
  length: [
    { value: "1", from: "kilometer", to: "mile", label: "Kilometer to mile" },
    { value: "1", from: "meter", to: "foot", label: "Meter to foot" },
    { value: "12", from: "inch", to: "centimeter", label: "Inch to centimeter" },
  ],
  weight: [
    { value: "1", from: "kilogram", to: "pound", label: "Kilogram to pound" },
    { value: "1", from: "pound", to: "gram", label: "Pound to gram" },
    { value: "1", from: "tonne", to: "kilogram", label: "Tonne to kilogram" },
  ],
};

export default function QuickConversions() {
  const {
    activeCategory,
    handleInputChange,
    handleFromUnitChange,
    handleToUnitChange,
  } = useConverter();

  const currentExamples = examples[activeCategory];

  return (
    <section className="mt-8">
      <div className="mb-4">
        <h3 className="text-lg font-black text-slate-900">
          Quick conversions
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Try one of these popular conversions.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {currentExamples.map((example) => (
          <button
            key={example.label}
            onClick={() => {
              handleInputChange(example.value);
              handleFromUnitChange(example.from);
              handleToUnitChange(example.to);
            }}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100"
          >
            <p className="text-xs font-semibold text-slate-400">
              {example.label}
            </p>

            <p className="mt-3 text-lg font-black text-slate-800">
              {example.value}
            </p>

            <p className="mt-1 text-xs text-indigo-600">
              Click to convert
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
