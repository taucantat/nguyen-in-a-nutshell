/**
 * Chữ phản ứng khi con trỏ tới gần (CursorEffects đặt biến --near cho từng mảnh).
 * Trình đọc màn hình đọc bản liền mạch; bản tách mảnh chỉ để nhìn.
 */
export function NearText({ text, by = "char" }: { text: string; by?: "char" | "word" }) {
  const words = text.normalize("NFC").split(" ");

  return (
    <span data-near-group>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {by === "word" ? (
                <span data-near className="near near-word">
                  {word}
                </span>
              ) : (
                Array.from(word).map((char, charIndex) => (
                  <span key={charIndex} data-near className="near">
                    {char}
                  </span>
                ))
              )}
            </span>
            {wordIndex < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}
