import { useEffect } from "react";
import "../styles/fireCursor.css";

export default function FireCursor() {
  useEffect(() => {
    const container = document.createElement("div");
    container.className = "fire-cursor-container";
    document.body.appendChild(container);

    const createParticle = (x, y) => {
      const p = document.createElement("span");
      p.className = "fire-particle";
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;

      p.style.setProperty("--x", `${(Math.random() - 0.5) * 60}px`);
      p.style.setProperty("--y", `${-Math.random() * 80}px`);
      p.style.animationDuration = `${600 + Math.random() * 400}ms`;

      container.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    };

    const move = (e) => {
      createParticle(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
      container.remove();
    };
  }, []);

  return null;
}
