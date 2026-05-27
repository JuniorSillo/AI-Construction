"use client";

import { useUnits } from "@/components/unit-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Ruler } from "lucide-react";
import { UnitSystem } from "@/lib/units";

export function UnitSelector() {
  const { unitSystem, setUnitSystem, config } = useUnits();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Ruler className="h-4 w-4" />
          <span className="hidden sm:inline">{config.area}</span>
          <span className="sm:hidden">{unitSystem === "metric" ? "m" : "ft"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Measurement Units</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={unitSystem}
          onValueChange={(value) => setUnitSystem(value as UnitSystem)}
        >
          <DropdownMenuRadioItem value="metric" className="cursor-pointer">
            <div className="flex flex-col">
              <span>Metric</span>
              <span className="text-xs text-muted-foreground">meters, m²</span>
            </div>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="imperial" className="cursor-pointer">
            <div className="flex flex-col">
              <span>Imperial</span>
              <span className="text-xs text-muted-foreground">feet, ft²</span>
            </div>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
