/**
 * Splits a line of text into masked words so each can rise into place.
 * Screen readers get the plain sentence; the word spans are hidden from them.
 */
const SplitWords = ({ text }: { text: string }) => {
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
              <span data-word className="inline-block will-change-transform">{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </>
  );
};

export default SplitWords;
