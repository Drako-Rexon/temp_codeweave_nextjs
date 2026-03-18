"use client";

import { generateAnimatedGradient } from "@/ai/flows/gradient-generator";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function HeroBackground() {
  const [gradient, setGradient] = useState("");

  useEffect(() => {
    async function getGradient() {
      try {
        const result = await generateAnimatedGradient({
          colors: ["#ed2c87", "#972094", "#a282ef", "#3c1a96"],
        });
        setGradient(result.gradient);
      } catch (error) {
        console.error("Failed to generate gradient:", error);
        // Fallback gradient in case of an error
        setGradient("linear-gradient(45deg, #ed2c87, #972094, #a282ef, #3c1a96)");
      }
    }
    getGradient();
  }, []);

  if (!gradient) {
    return <Skeleton className="absolute inset-0 -z-10" />;
  }

  return (
    <div
      className="absolute inset-0 -z-10 opacity-70 dark:opacity-50 gradient-background"
      style={{
        backgroundImage: gradient,
      }}
    />
  );
}
