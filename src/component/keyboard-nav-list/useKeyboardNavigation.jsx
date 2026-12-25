
import { useEffect, useState } from "react";

export default function useKeyboardNavigation(length, setControlMode) {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    setActiveIndex(prev => {
      if (length === 0) return -1;
      if (prev === -1) return 0;
      return prev;
    });
  }, [length]);

useEffect(() => {
  const handleKeyDown = (e) => {
    if (length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") setControlMode("keyboard");
    if (e.key === "ArrowDown") setActiveIndex(prev => (prev < length - 1 ? prev + 1 : 0));
    if (e.key === "ArrowUp") setActiveIndex(prev => (prev > 0 ? prev - 1 : length - 1));
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, [length, setControlMode]);

  return { activeIndex, setActiveIndex };
};
