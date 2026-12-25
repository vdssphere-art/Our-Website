"use client";

import { useMemo } from "react";
import DriftWall from "../DriftWall";

const SOURCE_PROJECTS = Array.from({ length: 6 }, (_, i) => ({
  image: `/images/projects/project-${i + 1}.jpg`,
  title: `VDS Sphere Selected Work ${String(i + 1).padStart(2, "0")}`,
  href: "/portfolio",
}));

export default function ProjectGallery() {
  const items = useMemo(
    () => [...SOURCE_PROJECTS, ...SOURCE_PROJECTS, ...SOURCE_PROJECTS],
    []
  );

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "700px",
        overflow: "hidden",
        background: "#000",
      }}
    >
      <DriftWall
        items={items}
        columns={5}
        tileWidth={220}
        tileHeight={140}
        gap={16}
        speed={35}
        direction="up"
        overlayColor="#000000"
        offsetX="-60px"
      />

      {/* OUR PROJECTS - Simple bold italics in orange */}
      <div className="absolute top-24 sm:top-28 left-6 sm:left-10 z-20 pointer-events-none select-none">
        <span className="text-[#FF9F1C] font-extrabold italic tracking-wider text-sm sm:text-base uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          OUR PROJECTS
        </span>
      </div>
    </section>
  );
}
