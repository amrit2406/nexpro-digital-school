// src/hooks/useTypingEffect.js (Not a required file structure, but good practice)
import { useState, useEffect } from 'react';

const useTypingEffect = (words, typingSpeed = 150, deletingSpeed = 80, delay = 2000) => {
  const [index, setIndex] = useState(0); // Index of the current word
  const [text, setText] = useState(''); // The text currently displayed
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[index];
    let timeout;

    if (isDeleting) {
      // Deleting phase
      timeout = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      // Typing phase
      timeout = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
      }, typingSpeed);
    }

    // Phase transition checks
    if (!isDeleting && text === currentWord) {
      // Wait at the end of the word
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && text === '') {
      // Start typing the next word
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [index, text, isDeleting, words, typingSpeed, deletingSpeed, delay]);

  return text;
};

export default useTypingEffect;