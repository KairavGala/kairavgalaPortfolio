import { useMemo, useState } from "react";
import { isMobile } from "react-device-detect";
import ProjectTile from "./ProjectTile";

import { PROJECTS_CONTENT } from "@/app/content";
import { usePortalStore } from "@stores";

const ProjectsCarousel = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const isActive = usePortalStore((state) => state.activePortalId === "projects");
  const activeId = isActive ? selectedId : null;

  const onClick = (id: number) => {
    if (!isMobile) return;
    setSelectedId(id === selectedId ? null : id);
  };

  const tiles = useMemo(() => {
    const distance = 11;
    const columns = Math.ceil(PROJECTS_CONTENT.length / 2);
    const arcSpan = columns <= 1 ? 0 : Math.min(Math.PI * 0.72, (columns - 1) * 0.54);
    const startAngle = (Math.PI - arcSpan) / 2;

    return PROJECTS_CONTENT.map((project, i) => {
      const row = i % 2; // 0 or 1
      const column = Math.floor(i / 2);

      const angle = columns <= 1
        ? Math.PI / 2
        : startAngle + (arcSpan / (columns - 1)) * column;

      const z = -distance * Math.sin(angle);
      const x = -distance * Math.cos(angle);

      const rotY = Math.PI / 2 - angle;

      // vertical stacking
      const y = row === 0 ? 3.25 : 1;
      const datePosition = row === 0 ? 'top' : 'bottom';
      return (
        <ProjectTile
          key={project.id ?? i}
          datePosition={datePosition}
          project={project}
          index={i}
          position={[x, y, z]}
          rotation={[0, rotY, 0]}
          activeId={activeId}
          onClick={() => onClick(i)}
        />
      );
    });
  }, [activeId, isActive]);

  return (
    <group rotation={[0, -Math.PI / 18, 0]}>
      {tiles}
    </group>
  );
};

export default ProjectsCarousel;
