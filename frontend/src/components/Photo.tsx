// Set a single filename here to replace any photo without editing the sheet.
// Example: 4: "/amara.webp"
const replacements: Record<number, string> = {};
// Each number selects a photograph from the three-by-three editorial sheet.
export const Photo = ({
  number,
  alt = "",
  className = "",
}: {
  number: number;
  alt?: string;
  className?: string;
}) => (
  <span
    className={
      "cf-photo " +
      (replacements[number] ? "custom-photo" : "shot-" + number) +
      " " +
      className
    }
    aria-hidden={!alt}
  >
    <img
      src={replacements[number] || "/people.webp"}
      alt={alt}
      width="1254"
      height="1254"
      loading="lazy"
      decoding="async"
    />
  </span>
);
