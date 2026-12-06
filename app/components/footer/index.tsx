import { Svg, Text, useCursor, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";
import { SOCIAL_LINKS } from "@/app/content";
import { usePortalStore } from "@stores";
import { SocialLink } from "@types";

const isEmailLink = (link: SocialLink) =>
  link.kind === 'email' || link.url.startsWith('mailto:');

const ACCESSIBLE_LINK_CLASS =
  "sr-only focus:not-sr-only focus:fixed focus:bottom-6 focus:left-1/2 focus:-translate-x-1/2 focus:z-50 focus:rounded focus:border focus:border-white/80 focus:bg-black/80 focus:px-4 focus:py-1.5 focus:font-sans focus:text-xs focus:tracking-widest focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

const FooterLinkItem = ({
  link,
  focused,
}: {
  link: SocialLink;
  focused: boolean;
}) => {
  const textRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const active = hovered || focused;
  const onPointerOver = () => setHovered(true);
  const onPointerOut = () => setHovered(false);

  const onClick = () => {
    if (isEmailLink(link)) {
      window.location.href = link.url;
      return;
    }
    window.open(link.url, '_blank', 'noopener,noreferrer');
  };

  const onPointerMove = (e: MouseEvent) => {
    if (isMobile) return;
    const hoverDiv = document.getElementById(`footer-link-${link.name}`);
    gsap.to(hoverDiv, {
      top: `${e.clientY + 14}px`,
      left: `${e.clientX}px`,
      duration: 0.6,
    });
  };

  const fontProps = {
    font: "./Vercetti-Regular.woff",
    fontSize: 0.2,
    color: 'white',
    onPointerOver,
    onPointerMove,
    onPointerOut,
    onClick,
  };

  useEffect(() => {
    const id = `footer-link-${link.name}`;
    let hoverDiv = document.getElementById(id);
    if (!hoverDiv) {
      hoverDiv = document.createElement('div');
      hoverDiv.id = id;
      hoverDiv.textContent = link.hoverText ?? link.name.toUpperCase();
      hoverDiv.style.position = 'fixed';
      hoverDiv.style.zIndex = '2';
      hoverDiv.style.bottom = '0';
      hoverDiv.style.opacity = '0';
      hoverDiv.style.left = window.innerWidth / 2 + 'px';
      hoverDiv.style.fontSize = '0.8rem';
      hoverDiv.style.pointerEvents = 'none';
      document.body.appendChild(hoverDiv);
    }

    return () => {
      hoverDiv?.remove();
    };
  }, [link.hoverText, link.name]);

  useEffect(() => {
    if (isMobile) return;

    const hoverDiv = document.getElementById(`footer-link-${link.name}`);

    if (hovered) {
      gsap.fromTo(hoverDiv, { opacity: 0 }, { opacity: 0.5, delay: 0.2 });
    } else {
      gsap.to(hoverDiv, { opacity: 0 });
    }

    gsap.to(textRef.current, {
      letterSpacing: active ? 0.3 : 0,
      duration: 0.3,
    });

    return () => {
      gsap.killTweensOf(hoverDiv);
      gsap.killTweensOf(textRef.current);
    };
  }, [active, hovered, link.name]);

  useCursor(hovered);

  if (isMobile) {
    return <Svg onClick={onClick} scale={0.0015} position={[0.1, 0.25, 0]} src={link.icon} />;
  }

  return (
    <Text ref={textRef} {...fontProps}>
      {link.name.toUpperCase()}
    </Text>
  );
};

const Footer = () => {
  const groupRef = useRef<THREE.Group>(null);
  const visibleRef = useRef(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [focusedName, setFocusedName] = useState<string | null>(null);
  const isPortalActive = usePortalStore((state) => !!state.activePortalId);
  const data = useScroll();

  useFrame(() => {
    const d = data.range(0.8, 0.2);
    if (groupRef.current) {
      groupRef.current.visible = d > 0;
    }
    const nextVisible = d > 0 && !isPortalActive;
    if (visibleRef.current !== nextVisible) {
      visibleRef.current = nextVisible;
      setFooterVisible(nextVisible);
    }
  });

  useEffect(() => {
    if (!footerVisible) {
      return;
    }

    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Footer links');

    SOCIAL_LINKS.forEach((link) => {
      const anchor = document.createElement('a');
      anchor.href = link.url;
      anchor.textContent = link.name.toUpperCase();
      anchor.className = ACCESSIBLE_LINK_CLASS;

      if (!isEmailLink(link)) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
      }

      anchor.addEventListener('focus', () => setFocusedName(link.name));
      anchor.addEventListener('blur', () =>
        setFocusedName((prev) => (prev === link.name ? null : prev))
      );

      nav.appendChild(anchor);
    });

    document.body.appendChild(nav);

    return () => {
      nav.remove();
      setFocusedName(null);
    };
  }, [footerVisible]);

  const step = isMobile ? 1.1 : 2;
  const centerOffset = isMobile
    ? -((SOCIAL_LINKS.length - 1) * step) / 2 - 0.3
    : -((SOCIAL_LINKS.length - 1) * step) / 2;

  const getLinks = () => {
    return SOCIAL_LINKS.map((link, i) => {
      return (
        <group key={link.name} position={[i * step, 0, 0]}>
          <FooterLinkItem link={link} focused={focusedName === link.name} />
        </group>
      );
    });
  };

  return (
    <group position={[0, -44, 18]} rotation={[-Math.PI / 2, 0, 0]} ref={groupRef}>
      <group position={[centerOffset, 0, 0]}>
        {getLinks()}
      </group>
    </group>
  );
};

export default Footer;
