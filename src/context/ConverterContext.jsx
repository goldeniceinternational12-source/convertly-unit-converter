
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { unitCategories } from "../data/units";

import {
  convertUnits,
  formatResult,
} from "../utils/conversionUtils";

const ConverterContext = createContext(null);

export function ConverterProvider({ children }) {
  const [activeCategory, setActiveCategory] = useState("temperature");
  const [inputValue, setInputValue] = useState("100");
  const [fromUnit, setFromUnit] = useState("celsius");
  const [toUnit, setToUnit] = useState("fahrenheit");

  const currentCategory = unitCategories.find(
    (category) => category.id === activeCategory
  );

  const handleCategoryChange = useCallback((categoryId) => {
    const category = unitCategories.find(
      (item) => item.id === categoryId
    );

    if (!category) return;

    setActiveCategory(categoryId);
    setInputValue("");
    setFromUnit(category.defaultFrom);
    setToUnit(category.defaultTo);
  }, []);

  const handleInputChange = useCallback((value) => {
    setInputValue(value);
  }, []);

  const handleFromUnitChange = useCallback((unitId) => {
    setFromUnit(unitId);
  }, []);

  const handleToUnitChange = useCallback((unitId) => {
    setToUnit(unitId);
  }, []);

  const swapUnits = useCallback(() => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  }, [fromUnit, toUnit]);

  const clearInput = useCallback(() => {
    setInputValue("");
  }, []);

  const numericValue =
    inputValue.trim() === "" ? null : Number(inputValue);

  const result = useMemo(() => {
    if (
      numericValue === null ||
      !Number.isFinite(numericValue)
    ) {
      return null;
    }

    return convertUnits(
      numericValue,
      activeCategory,
      fromUnit,
      toUnit
    );
  }, [numericValue, activeCategory, fromUnit, toUnit]);

  const formattedResult = useMemo(
    () => (result === null ? "" : formatResult(result)),
    [result]
  );

  const value = {
    unitCategories,
    activeCategory,
    currentCategory,
    inputValue,
    fromUnit,
    toUnit,
    result,
    formattedResult,
    handleCategoryChange,
    handleInputChange,
    handleFromUnitChange,
    handleToUnitChange,
    swapUnits,
    clearInput,
  };

  return (
    <ConverterContext.Provider value={value}>
      {children}
    </ConverterContext.Provider>
  );
}

export function useConverterContext() {
  const context = useContext(ConverterContext);

  if (!context) {
    throw new Error(
      "useConverterContext must be used inside ConverterProvider"
    );
  }

  return context;
}
