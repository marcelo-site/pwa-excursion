import { useContext } from "react";
import { ExcursionContext } from "../contexts/ExcursionContext";

export const useExcursion = () => useContext(ExcursionContext);
