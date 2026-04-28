import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { searchProducts } from "../redux/slices/productsSlice";

export const useSearchSuggestions = (value) => {
  const dispatch = useAppDispatch();
  const { suggestions } = useAppSelector((state) => state.products.search);
  const [debouncedValue, setDebouncedValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), 250);
    return () => clearTimeout(timer);
  }, [value]);

  useEffect(() => {
    if (debouncedValue.trim()) {
      dispatch(searchProducts(debouncedValue));
    }
  }, [debouncedValue, dispatch]);

  return suggestions;
};
