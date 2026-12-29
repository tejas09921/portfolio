import { useEffect, useState, useCallback } from 'react';

interface TypeAnimationProps {
  strings: string[];
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

export function TypeAnimation({ strings, speed = 60, deleteSpeed = 40, pauseDuration = 2000 }: TypeAnimationProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentString = strings[currentIndex];

  const tick = useCallback(() => {
    if (isPaused) return;

    if (!isDeleting) {
      if (displayText.length < currentString.length) {
        setDisplayText(currentString.slice(0, displayText.length + 1));
      } else {
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % strings.length);
      }
    }
  }, [displayText, currentString, isDeleting, isPaused, pauseDuration, strings.length]);

  useEffect(() => {
    const timeout = setTimeout(tick, isDeleting ? deleteSpeed : speed);
    return () => clearTimeout(timeout);
  }, [tick, isDeleting, speed, deleteSpeed]);

  return (
    <span>
      {displayText}
      <span className="inline-block w-0.5 h-8 bg-primary ml-1 animate-pulse" />
    </span>
  );
}
