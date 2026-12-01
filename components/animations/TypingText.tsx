"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TypingTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export default function TypingText({
  words,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseDuration = 1800,
}: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const reducedMotion = useReducedMotion();

  const currentWord = words[wordIndex % words.length] ?? "";

  useEffect(() => {
    if (reducedMotion || words.length === 0) return;

    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex === currentWord.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && charIndex === 0) {
      timer = setTimeout(() => {
        setIsDeleting(false);

        setWordIndex((previous) => (previous + 1) % words.length);
      }, 200);
    } else {
      timer = setTimeout(
        () => {
          setCharIndex((previous) =>
            isDeleting ? previous - 1 : previous + 1,
          );
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timer);
  }, [
    charIndex,
    isDeleting,
    currentWord,
    words.length,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    reducedMotion,
  ]);

  return (
    <span>
      <span className="sr-only">{words[0]}</span>

      <span aria-hidden="true">
        {reducedMotion ? words[0] : currentWord.slice(0, charIndex)}

        {!reducedMotion && (
          <span className="ml-1 animate-pulse text-cyan-400">|</span>
        )}
      </span>
    </span>
  );
}
