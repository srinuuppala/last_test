import { authorById } from "@/data/blog";

// Deterministic gradient initials avatar — no network image, on-brand.
export function AuthorAvatar({
  authorId,
  size = 40,
  className = "",
}: {
  authorId: string;
  size?: number;
  className?: string;
}) {
  const author = authorById(authorId);
  const initials = author?.initials ?? "GT";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary-deep/40 font-semibold text-primary ring-1 ring-primary/20 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

export default AuthorAvatar;
