"use client";

import { supportingProjects } from "@/data/Featured";
import FeaturedCard from "../card/Featured/FeaturedCard";
import { cn } from "@/lib/utils";
import { useState } from "react";

const ExpandableFeatured = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full grid lg:flex lg:justify-between lg:gap-x-4">
      {supportingProjects.map((featured, i) => (
        <div
          key={featured.title}
          className={cn(
            "relative h-[420px] sm:h-[520px] lg:h-[640px]",
            // Basis zero plus flex-grow keeps the four cards sharing the row
            // exactly. The old 1/3 + 40% widths summed past 100% and leaned on
            // flex-shrink to hide the overflow.
            "lg:basis-0 lg:transition-[flex-grow] lg:duration-300 lg:ease-in-out",
            i === hoveredIndex ? "lg:grow-[1.35]" : "lg:grow"
          )}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}
          onFocus={() => setHoveredIndex(i)}
          onBlur={() => setHoveredIndex(null)}
        >
          <FeaturedCard
            active={i === hoveredIndex}
            title={featured.title}
            tag={featured.tag}
            video={featured.video}
            poster={featured.poster}
            link={featured.link}
          />
        </div>
      ))}
    </div>
  );
};

export default ExpandableFeatured;
