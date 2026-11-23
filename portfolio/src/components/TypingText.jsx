import { useEffect, useState } from "react";

export default function TypingText({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  pause = 1500,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const finishedTyping = !isDeleting && text === current;
    const finishedDeleting = isDeleting && text === "";

    let delay = isDeleting ? deletingSpeed : typingSpeed;
    if (finishedTyping) delay = pause;

    const timer = setTimeout(() => {
      if (finishedTyping) {
        setIsDeleting(true);
      } else if (finishedDeleting) {
        setIsDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      } else {
        const nextLength = text.length + (isDeleting ? -1 : 1);
        setText(current.slice(0, nextLength));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span className="text-accent">
      {text}
      <span className="ml-1 inline-block h-[1em] w-[3px] translate-y-[3px] animate-blink bg-accent" />
    </span>
  );
}
