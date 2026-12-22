/**
 * The picture box at the left of a row.
 * `full` is an optional larger figure that opens when the picture is clicked.
 */
export function Thumb({
  src,
  alt,
  photo,
  pos,
  full,
}: {
  src?: string;
  alt?: string;
  photo?: boolean; // fill the box, cropping the edges
  pos?: string; // which part of a photo to keep, e.g. "50% 60%"
  full?: string;
}) {
  if (!src) return null;
  return (
    <div className={photo ? "thumb photo" : "thumb"}>
      <img
        src={src}
        alt={alt || ""}
        loading="lazy"
        data-full={full}
        style={pos ? { objectPosition: pos } : undefined}
      />
    </div>
  );
}
