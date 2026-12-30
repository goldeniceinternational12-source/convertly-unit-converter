
import {
  ArrowLeftRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import useConverter from "../hooks/useConverter";
import UnitSelect from "./UnitSelect";
import ConversionResult from "./ConversionResult";

export default function ConverterPanel() {
  const {
    currentCategory,
    inputValue,
    fromUnit,
    toUnit,
    result,
    handleInputChange,
    handleFromUnitChange,
    handleToUnitChange,
    swapUnits,
    clearInput,
  } = useConverter();

  const isTemperature = currentCategory.id === "temperature";

  const inputNumber =
    inputValue.trim() === "" ? null : Number(inputValue);

  const invalidTemperature =
    isTemperature &&
    inputNumber !== null &&
    Number.isFinite(inputNumber) &&
    ((fromUnit === "kelvin" && inputNumber < 0) ||
      (fromUnit === "celsius" && inputNumber < -273.15) ||
      (fromUnit === "fahrenheit" && inputNumber < -459.67));

  const handleInput = (value) => {
    if (value === "" || /^-?\d*\.?\d*$/.test(value)) {
      handleInputChange(value);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-7 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Convert units
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {currentCategory.description}
            </p>
          </div>

          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Sparkles size={21} />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="converter-value"
                className="text-xs font-bold uppercase tracking-wider text-slate-400"
              >
                Enter value
              </label>

              <button
                onClick={clearInput}
                className="flex items-center gap-1 text-xs font-semibold text-slate-400 transition hover:text-red-500"
              >
                <RotateCcw size={13} />
                Clear
              </button>
            </div>

            <input
              id="converter-value"
              type="text"
              inputMode="decimal"
              value={inputValue}
              onChange={(event) => handleInput(event.target.value)}
              placeholder="Enter a number..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-5 text-3xl font-black text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />

            {invalidTemperature && (
              <p className="mt-2 text-xs font-semibold text-red-500">
                Temperature cannot be below absolute zero.
              </p>
            )}

            {inputValue.trim() !== "" &&
              !Number.isFinite(inputNumber) && (
                <p className="mt-2 text-xs font-semibold text-red-500">
                  Please enter a valid number.
                </p>
              )}
          </div>

          <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-end">
            <UnitSelect
              label="From"
              units={currentCategory.units}
              value={fromUnit}
              onChange={handleFromUnitChange}
            />

            <button
              onClick={swapUnits}
              aria-label="Swap units"
              title="Swap units"
              className="flex h-12 w-12 shrink-0 items-center justify-center self-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition hover:rotate-180 hover:bg-indigo-600 hover:text-white"
            >
              <ArrowLeftRight size={20} />
            </button>

            <UnitSelect
              label="To"
              units={currentCategory.units}
              value={toUnit}
              onChange={handleToUnitChange}
            />
          </div>

          <div className="border-t border-slate-100 pt-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold text-slate-700">
                Conversion preview
              </p>

              <span className="rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-600">
                Live
              </span>
            </div>

            <ConversionResult />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h3 className="text-lg font-black text-slate-900">
          Conversion details
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Your conversion updates automatically whenever you change the
          value or either measurement unit.
        </p>

        <div className="mt-7 space-y-4">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Conversion type
            </p>

            <p className="mt-2 text-base font-bold capitalize text-slate-800">
              {currentCategory.name}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Current result
            </p>

            <p className="mt-2 break-all text-xl font-black text-indigo-600">
              {result === null ? "—" : result.toPrecision(8).replace(/\.?0+$/, "")}
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
            <div className="mb-2 flex items-center gap-2 text-indigo-600">
              <Sparkles size={17} />
              <span className="text-sm font-bold">Conversion tip</span>
            </div>

            <p className="text-sm leading-6 text-indigo-700">
              Select any available units to instantly calculate their
              equivalent measurement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
