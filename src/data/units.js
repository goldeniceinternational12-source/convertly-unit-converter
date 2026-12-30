
export const unitCategories = [
  {
    id: "temperature",
    name: "Temperature",
    description: "Convert between temperature scales",
    icon: "thermometer",
    units: [
      { id: "celsius", name: "Celsius", symbol: "°C" },
      { id: "fahrenheit", name: "Fahrenheit", symbol: "°F" },
      { id: "kelvin", name: "Kelvin", symbol: "K" },
    ],
    defaultFrom: "celsius",
    defaultTo: "fahrenheit",
  },
  {
    id: "length",
    name: "Length",
    description: "Convert distance and measurements",
    icon: "ruler",
    units: [
      { id: "millimeter", name: "Millimeter", symbol: "mm" },
      { id: "centimeter", name: "Centimeter", symbol: "cm" },
      { id: "meter", name: "Meter", symbol: "m" },
      { id: "kilometer", name: "Kilometer", symbol: "km" },
      { id: "inch", name: "Inch", symbol: "in" },
      { id: "foot", name: "Foot", symbol: "ft" },
      { id: "yard", name: "Yard", symbol: "yd" },
      { id: "mile", name: "Mile", symbol: "mi" },
    ],
    defaultFrom: "meter",
    defaultTo: "kilometer",
  },
  {
    id: "weight",
    name: "Weight",
    description: "Convert weight and mass measurements",
    icon: "weight",
    units: [
      { id: "milligram", name: "Milligram", symbol: "mg" },
      { id: "gram", name: "Gram", symbol: "g" },
      { id: "kilogram", name: "Kilogram", symbol: "kg" },
      { id: "ounce", name: "Ounce", symbol: "oz" },
      { id: "pound", name: "Pound", symbol: "lb" },
      { id: "tonne", name: "Tonne", symbol: "t" },
    ],
    defaultFrom: "kilogram",
    defaultTo: "pound",
  },
];

export const getCategoryById = (categoryId) => {
  return unitCategories.find((category) => category.id === categoryId);
};

export const getUnitById = (categoryId, unitId) => {
  const category = getCategoryById(categoryId);

  return category?.units.find((unit) => unit.id === unitId);
};
