import { useEffect, useState } from "react";

export default function BackgroundLight() {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setAngle(window.scrollY * 0.05);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="bg-light"
      style={{ transform: `rotate(${angle}deg)` }}
    />
  );
}
