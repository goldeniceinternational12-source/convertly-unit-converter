
const temperatureToCelsius = (value, unit) => {
  switch (unit) {
    case "celsius":
      return value;
    case "fahrenheit":
      return (value - 32) * (5 / 9);
    case "kelvin":
      return value - 273.15;
    default:
      return value;
  }
};

const celsiusToTemperature = (value, unit) => {
  switch (unit) {
    case "celsius":
      return value;
    case "fahrenheit":
      return (value * 9) / 5 + 32;
    case "kelvin":
      return value + 273.15;
    default:
      return value;
  }
};

const lengthFactors = {
  millimeter: 0.001,
  centimeter: 0.01,
  meter: 1,
  kilometer: 1000,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.344,
};

const weightFactors = {
  milligram: 0.000001,
  gram: 0.001,
  kilogram: 1,
  ounce: 0.028349523125,
  pound: 0.45359237,
  tonne: 1000,
};

export function convertTemperature(value, from, to) {
  const celsius = temperatureToCelsius(value, from);
  return celsiusToTemperature(celsius, to);
}

export function convertLength(value, from, to) {
  return (value * lengthFactors[from]) / lengthFactors[to];
}

export function convertWeight(value, from, to) {
  return (value * weightFactors[from]) / weightFactors[to];
}

export function convertUnits(value, category, from, to) {
  if (!Number.isFinite(value)) return null;

  switch (category) {
    case "temperature":
      if (from === "kelvin" && value < 0) return null;
      if (from === "celsius" && value < -273.15) return null;
      if (from === "fahrenheit" && value < -459.67) return null;
      return convertTemperature(value, from, to);

    case "length":
      return convertLength(value, from, to);

    case "weight":
      return convertWeight(value, from, to);

    default:
      return null;
  }
}

export function formatResult(value) {
  if (value === null || !Number.isFinite(value)) return "";

  return Number(value.toPrecision(10)).toLocaleString("en-US", {
    maximumFractionDigits: 8,
  });
}
