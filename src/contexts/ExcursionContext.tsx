"use client";

import { FieldType as ExcursionTypeForm } from "../components/form-excursion/validation";
import { ExcursionType } from "../type/ExcursionType";
import { createContext, useEffect, useState } from "react";
import { RoutesType } from "../type/RoutesType";

interface AuthContextsProps {
  children: React.ReactNode;
}

interface DataType {
  excursion: ExcursionTypeForm;
  handleExcursion: (data: ExcursionTypeForm) => void;
  routes: RoutesType[];
  handleRoutes: (data: RoutesType) => void;
  removeRoute: (index: number) => void;
  excursionData: ExcursionType[] | [];
  handleExcursionData: (data: ExcursionType[] | []) => void;
  getExcursion: () => Promise<void>;
}

export const ExcursionContext = createContext({} as DataType);

export function ExcursionProvider({ children }: AuthContextsProps) {
  const [excursionData, setExcursionData] = useState<ExcursionType[] | []>([]);
  const [excursion, setExcurssion] = useState({} as ExcursionTypeForm);
  const [routes, setRoutes] = useState<RoutesType[]>([]);

  const handleExcursion = (data: ExcursionTypeForm) => setExcurssion(data);

  const handleExcursionData = (data: ExcursionType[]) => setExcursionData(data);

  const getExcursion = async () => {
    if (excursionData.length === 0) {
      try {
        const res = await fetch(`${process.env.REACT_APP_API}`);
        if (!res) return;
        const json = await res.json();

        if (!json.data) return;

        setExcursionData(json.data);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleRoutes = (data: RoutesType) => {
    setRoutes((prev) => [...prev, data]);
  };

  const removeRoute = (index: number) => {
    const arr = [...routes];
    arr.splice(index, 1);
    setRoutes(arr);
  };

  return (
    <ExcursionContext.Provider
      value={{
        excursion,
        handleExcursion,
        routes,
        handleRoutes,
        removeRoute,
        excursionData,
        handleExcursionData,
        getExcursion,
      }}
    >
      {children}
    </ExcursionContext.Provider>
  );
}
