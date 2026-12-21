import React from 'react';

/** A quote with one phrase marked by hand. The mark sweeps across, and follows line breaks. */
export const Marked: React.FC<{ text: string; mark?: string; line?: boolean }> = ({ text, mark, line }) => {
  const at = mark ? text.indexOf(mark) : -1;
  if (!mark || at < 0) return <>“{text}”</>;
  return <>“{text.slice(0, at)}<mark className={line ? 'mk line' : 'mk'}>{mark}</mark>{text.slice(at + mark.length)}”</>;
};
