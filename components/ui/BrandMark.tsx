import { cn } from "@/lib/utils";

/** Clean, high-contrast Flash 4K squircle mark (play silhouette). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("brand-mark-svg", className)}
    >
      <rect
        x="0.5"
        y="0.5"
        width="63"
        height="63"
        rx="16"
        fill="#f5f5f7"
        stroke="#fff"
        strokeOpacity="0.75"
      />
      <path
        d="M24.5 17.6c0-1.9 2.1-3.1 3.8-2l18.1 12.5c1.5 1 1.5 3.3 0 4.3L28.3 44.9c-1.7 1.1-3.8-.1-3.8-2V17.6Z"
        fill="#0b0b0d"
      />
    </svg>
  );
}
