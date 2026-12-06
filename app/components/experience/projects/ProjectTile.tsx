import { Edges, Line, Text, TextProps } from "@react-three/drei";
import { ThreeEvent } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef, useState } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";

import { usePortalStore } from "@stores";
import { ProjectEntry } from "@types";

interface ProjectTileProps {
  project: ProjectEntry;
  index: number;
  position: [number, number, number];
  rotation: [number, number, number];
  activeId: number | null;
  onClick: () => void;
  datePosition: 'top' | 'bottom';
}

const ProjectTile = ({ project, index, position, rotation, activeId, onClick, datePosition }: ProjectTileProps) => {
  const projectRef = useRef<THREE.Group>(null);
  const hoverAnimRef = useRef<gsap.core.Timeline | null>(null);
  const [desktopHovered, setDesktopHovered] = useState(false);
  const isProjectSectionActive = usePortalStore((state) => state.activePortalId === "projects");
  const hovered = isMobile ? activeId === index : desktopHovered;
  const isTop = datePosition === 'top';
  const hasActions = Boolean(project.liveUrl || project.githubUrl);
  const badgeText = (project.tagline || project.period || project.status || '').toUpperCase();
  const descriptionText = project.techStack?.length
    ? `${project.description}\n\n${project.techStack.join(' · ')}`
    : project.description;

  const titleProps = useMemo(() => ({
    font: "./soria-font.ttf",
    color: "black",
  }), []);

  const subtitleProps: Partial<TextProps> = useMemo(() => ({
    font: "./Vercetti-Regular.woff",
    color: "black",
    anchorX: "left",
    anchorY: "top",
  }), []);

  useEffect(() => {
    if (!projectRef.current) return;
    hoverAnimRef.current?.kill();

    const [mesh, title, dateGroup, textBox, button] = projectRef.current.children;

    hoverAnimRef.current = gsap.timeline();
    hoverAnimRef.current
      .to(projectRef.current.position, { z: hovered ? 1 : 0, duration: 0.2 }, 0)
      .to(projectRef.current.position, { y: hovered ? isTop ? -2 : 0 : 0 }, 0)
      .to(projectRef.current.scale, {
        x: hovered ? 1.3 : 1,
        y: hovered ? 1.3 : 1,
        z: hovered ? 1.3 : 1,
      }, 0)
      .to(title.position, { y: hovered ? 1.65 : -0.8 }, 0)
      .to(textBox.position, { y: hovered ? 1.48 : 0 }, 0)
      .to(textBox, { fillOpacity: hovered ? 1 : 0, duration: 0.4 }, 0)
      .to(dateGroup.position, { y: hovered ? 2.7 : isTop ? 1.35 : -1.35 }, 0)
      .to(mesh.scale, { y: hovered ? 2 : 1 }, 0)
      .to((mesh as THREE.Mesh).material, { opacity: hovered ? 0.95 : 0.3 }, 0)
      .to(mesh.position, { y: hovered ? 1 : 0 }, 0);

    if (hasActions && button) {
      hoverAnimRef.current
        .to(button.scale, { y: hovered ? 1 : 0, x: hovered ? 1 : 0 }, 0)
        .to(button.position, { z: hovered ? 0.3 : -1 }, 0);
    }
  }, [hovered, hasActions, isTop]);

  useEffect(() => {
    if (projectRef.current) {
      gsap.to(projectRef.current.position, {
        y: isProjectSectionActive ? 0 : -11,
        duration: 1,
        delay: isProjectSectionActive ? index * 0.1 : 0,
      });
    }
  }, [isProjectSectionActive, index]);

  const openExternalUrl = (e: ThreeEvent<MouseEvent>, targetUrl?: string) => {
    e.stopPropagation();
    if (!targetUrl) return;
    const button = e.eventObject;
    gsap.to(button.position, { z: -0.08, duration: 0.1 })
      .then(() => gsap.to(button.position, { z: 0, duration: 0.3 }));
    setTimeout(() => window.open(targetUrl, '_blank', 'noopener,noreferrer'), 50);
  };

  const handlePointerOver = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!isMobile && isProjectSectionActive) {
      setDesktopHovered(true);
    }
  };

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={onClick}
      onPointerOver={handlePointerOver}
      onPointerOut={() => !isMobile && isProjectSectionActive && setDesktopHovered(false)}>
      <group ref={projectRef}>
        <mesh>
          <planeGeometry args={[4.2, 2, 1]} />
          <meshBasicMaterial color="#FFF" transparent opacity={0.3}/>
          { project.featured && <Edges color="black" lineWidth={2} /> }

          { !project.featured && <Line
            points={[
              [-2.1, -1, 0.11],
              [2.1, -1, 0.11],
              [2.1, 1, 0.11],
              [-2.1, 1, 0.11],
              [-2.1, -1, 0.11],
            ]}
            color="#777"
            lineWidth={1.5}
            dashed
            dashSize={0.12}
            gapSize={0.08}
          />}
        </mesh>
        <Text
          {...titleProps}
          position={[-1.9, -0.8, 0.101]}
          anchorX="left"
          anchorY="bottom"
          maxWidth={3.8}
          fontSize={0.62}>
          {project.name}
        </Text>
        <group position={[0, 1.35, 0.01]} visible={badgeText.length > 0}>
          <mesh>
            <planeGeometry args={[3.8, 0.36, 1]} />
            <meshBasicMaterial color="#777" opacity={0} transparent wireframe />
            <Edges color="black" lineWidth={1} />
          </mesh>
          <Text
            {...subtitleProps}
            anchorX="center"
            anchorY="middle"
            position={[0, 0, 0.01]}
            maxWidth={3.6}
            fontSize={0.16}>
            {badgeText}
          </Text>
        </group>
        <Text
          {...subtitleProps}
          fillOpacity={0}
          maxWidth={3.8}
          lineHeight={1.25}
          position={[-1.9, 1.48, 0.1]}
          fontSize={0.168}>
          {descriptionText}
        </Text>
        {hasActions && (
          <group
            position={[0, -0.6, -1]}
            scale={[0, 0, 1]}>
            {project.liveUrl && (
              <group
                position={[project.githubUrl ? -0.1 : 1.15, 0, 0]}
                onClick={(e) => openExternalUrl(e, project.liveUrl)}
                onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
                onPointerOut={() => { document.body.style.cursor = 'auto'; }}>
                <mesh>
                  <boxGeometry args={[1.45, 0.38, 0.18]} />
                  <meshBasicMaterial color="#18181b" />
                  <Edges color="white" lineWidth={1} />
                </mesh>
                <Text
                  {...subtitleProps}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                  position={[0, 0, 0.12]}
                  fontSize={0.18}>
                  LIVE DEMO ↗
                </Text>
              </group>
            )}
            {project.githubUrl && (
              <group
                position={[1.35, 0, 0]}
                onClick={(e) => openExternalUrl(e, project.githubUrl)}
                onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
                onPointerOut={() => { document.body.style.cursor = 'auto'; }}>
                <mesh>
                  <boxGeometry args={[1.15, 0.38, 0.18]} />
                  <meshBasicMaterial color="#ffffff" />
                  <Edges color="black" lineWidth={1} />
                </mesh>
                <Text
                  {...subtitleProps}
                  color="black"
                  anchorX="center"
                  anchorY="middle"
                  position={[0, 0, 0.12]}
                  fontSize={0.18}>
                  GITHUB ↗
                </Text>
              </group>
            )}
          </group>
        )}
      </group>
    </group>
  );
};

export default ProjectTile;
