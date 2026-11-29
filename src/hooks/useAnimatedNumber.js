import { useEffect, useRef, useState } from "react";

// Hook que anima un numero: en vez de saltar de golpe al valor nuevo,
// "rueda" suavemente desde el valor anterior hasta el nuevo (como un
// odometro / contador de taxi).
export const useAnimatedNumber = (value, duration = 600) => {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValue = useRef(value);
  const rafRef = useRef(null);

  useEffect(() => {
    const start = prevValue.current;
    const end = value;

    if (start === end) return;

    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easing "ease-out": arranca rapido y frena suave al final
      const eased = 1 - Math.pow(1 - progress, 3);

      const current = start + (end - start) * eased;
      setDisplayValue(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        prevValue.current = end;
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafRef.current);
  }, [value, duration]);

  return displayValue;
};
