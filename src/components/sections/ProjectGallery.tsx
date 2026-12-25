"use client";

import { useMemo } from "react";
import DriftWall from "../DriftWall";

const SOURCE_PROJECTS = Array.from({ length: 6 }, (_, i) => ({
  image: `/images/projects/project-${i + 1}.jpg`,
  title: `VDS Sphere Selected Work ${String(i + 1).padStart(2, '0')}`,
  href: '/portfolio',
}));

export default function ProjectGallery() {
  const items = useMemo(
    () => [
      ...SOURCE_PROJECTS,
      ...SOURCE_PROJECTS,
      ...SOURCE_PROJECTS,
    ],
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

      <div
        style={{
          position: "absolute",
          zIndex: 10,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "100%",
          textAlign: "center",
          pointerEvents: "none",
          color: "#fff",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: "Georgia, serif",
            fontSize: "clamp(12px, 1.2vw, 24px)",
            fontWeight: 100,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          Made with
          <br />
          VDS Sphere
        </h2>
      </div>

      <div
        style={{
          position: "absolute",
          top: "25px",
          left: "25px",
          color: "#fff",
          fontSize: "10px",
          letterSpacing: "0.18em",
          opacity: 0.5,
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        OUR PROJECTS
      </div>

      <div
        style={{
          position: "absolute",
          right: "25px",
          bottom: "25px",
          color: "#fff",
          fontSize: "10px",
          letterSpacing: "0.18em",
          opacity: 0.5,
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        06 / 06
      </div>
    </section>
  );
}