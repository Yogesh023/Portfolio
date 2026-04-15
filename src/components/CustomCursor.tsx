"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ("ontouchstart" in window) return;

    setVisible(true);

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });

    const onEnter = () => setHovering(true);
    const onLeave = () => setHovering(false);

    window.addEventListener("mousemove", onMove);

    const interactives = document.querySelectorAll("a, button, [role='button']");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <motion.div
        animate={{ x: pos.x - 6, y: pos.y - 6, scale: hovering ? 1.5 : 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="custom-cursor hidden md:block"
      />
      <motion.div
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          width: hovering ? 60 : 40,
          height: hovering ? 60 : 40,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="cursor-ring hidden md:block"
        style={{ marginLeft: hovering ? -10 : 0, marginTop: hovering ? -10 : 0 }}
      />
    </>
  );
}
