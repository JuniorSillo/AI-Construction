"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UnitSystem, UnitConfig, UNIT_CONFIGS } from "@/lib/units";

interface UnitContextType {
  unitSystem: UnitSystem;
  setUnitSystem: (system: UnitSystem) => void;
  config: UnitConfig;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

const STORAGE_KEY = "sillocore-unit-system";

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unitSystem, setUnitSystemState] = useState<UnitSystem>("metric");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(STORAGE_KEY) as UnitSystem | null;
    if (stored && (stored === "metric" || stored === "imperial")) {
      setUnitSystemState(stored);
    }
  }, []);

  const setUnitSystem = (system: UnitSystem) => {
    setUnitSystemState(system);
    localStorage.setItem(STORAGE_KEY, system);
  };

  const config = UNIT_CONFIGS[unitSystem];

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <UnitContext.Provider
        value={{
          unitSystem: "metric",
          setUnitSystem,
          config: UNIT_CONFIGS.metric,
        }}
      >
        {children}
      </UnitContext.Provider>
    );
  }

  return (
    <UnitContext.Provider value={{ unitSystem, setUnitSystem, config }}>
      {children}
    </UnitContext.Provider>
  );
}

export function useUnits() {
  const context = useContext(UnitContext);
  if (context === undefined) {
    throw new Error("useUnits must be used within a UnitProvider");
  }
  return context;
}
