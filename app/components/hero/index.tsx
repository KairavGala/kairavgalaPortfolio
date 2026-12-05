'use client';

import { SITE_CONTENT } from "@/app/content";
import { Text, useProgress } from "@react-three/drei";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";
import CloudContainer from "../models/Cloud";
import StarsContainer from "../models/Stars";
import WindowModel from "../models/WindowModel";
import TextWindow from "./TextWindow";

const Hero = () => {
  const titleRef = useRef<THREE.Group>(null);
  const { progress } = useProgress();

  useEffect(() => {
    if (progress === 100 && titleRef.current) {
      gsap.fromTo(titleRef.current.position, {
        y: -10,
        duration: 1,
        // delay: 1.5,
      }, {
        y: 0,
        duration: 3
      });
    }
  }, [progress]);

  const fontProps = {
    font: "./soria-font.ttf",
    fontSize: isMobile ? 0.9 : 1.2,
  };

  return (
    <>
      <group position={[0, 2, -10]} ref={titleRef}>
        <Text
          {...fontProps}
          anchorX="center"
          anchorY="middle"
          textAlign="center">
          {SITE_CONTENT.greeting}
        </Text>
        <Text
          font="./Vercetti-Regular.woff"
          fontSize={isMobile ? 0.28 : 0.34}
          maxWidth={isMobile ? 8.5 : 15}
          lineHeight={1.35}
          position={[0, isMobile ? -0.9 : -1.05, 0]}
          anchorX="center"
          anchorY="top"
          textAlign="center"
          color="white">
          {SITE_CONTENT.introduction}
        </Text>
      </group>
      <StarsContainer />
      <CloudContainer/>
      <group position={[0, -25, 5.69]}>
        <pointLight castShadow position={[1, 1, -2.5]} intensity={60} distance={10}/>
        <WindowModel receiveShadow/>
        <TextWindow/>
      </group>
    </>
  );
};

export default Hero;
