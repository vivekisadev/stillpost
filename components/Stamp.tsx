import React from "react";
import { StampId } from "@/lib/constants";

interface StampProps {
  stamp: StampId;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "w-10 h-12",
  md: "w-13 h-15",
  lg: "w-16 h-19",
};

function StampIllustration({ stamp }: { stamp: StampId }) {
  switch (stamp) {
    case "marigold":
      // Botanical citrus/oranges branch like reference
      return (
        <svg viewBox="0 0 44 50" className="w-full h-full" fill="none">
          <rect x="2" y="2" width="40" height="46" fill="#F4EFE4" />
          <path
            d="M11 40C15 31 20 23 29 14"
            stroke="#4B5D42"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse cx="17" cy="20" rx="5.5" ry="2.8" transform="rotate(-35 17 20)" fill="#6C825E" />
          <ellipse cx="29" cy="28" rx="5.5" ry="2.8" transform="rotate(20 29 28)" fill="#586E4B" />
          <ellipse cx="14" cy="31" rx="4.5" ry="2.3" transform="rotate(-15 14 31)" fill="#7A916B" />
          <circle cx="24" cy="20" r="5.5" fill="#D97B29" />
          <circle cx="22.5" cy="18.5" r="1.4" fill="#F2AA5E" fillOpacity="0.7" />
          <circle cx="19" cy="32" r="4.8" fill="#E38A35" />
          <circle cx="30" cy="15" r="4.2" fill="#CE6D20" />
        </svg>
      );
    case "chai":
      // Songbird on a twig like reference
      return (
        <svg viewBox="0 0 44 50" className="w-full h-full" fill="none">
          <rect x="2" y="2" width="40" height="46" fill="#F4EFE4" />
          <path d="M7 39L36 28" stroke="#5A4634" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="33" cy="25" rx="3.2" ry="1.6" transform="rotate(-25 33 25)" fill="#7A916B" />
          {/* Bird body */}
          <path
            d="M15 31C15 24 20 18 27 18C30 18 32 19.5 32 22C32 26 27 32 20 33L11 36L15 31Z"
            fill="#8D6E53"
          />
          <path d="M21 22C24 20 28 21 29 24C27 28 22 30 19 29" fill="#D9C3A3" />
          <circle cx="28" cy="20.5" r="1.1" fill="#23201C" />
          <path d="M32 20.5L36 21.5L32 22.5Z" fill="#C39A55" />
          <path d="M22 32L21 35M25 31L25 34" stroke="#23201C" strokeWidth="1" />
        </svg>
      );
    case "boat":
      // Sailboat on calm sea like reference
      return (
        <svg viewBox="0 0 44 50" className="w-full h-full" fill="none">
          <rect x="2" y="2" width="40" height="46" fill="#E6EEF2" />
          <rect x="2" y="33" width="40" height="15" fill="#7D9FB3" />
          <path d="M22 10V33" stroke="#3D362F" strokeWidth="1.2" />
          <path d="M22 11L34 30H22V11Z" fill="#FAF6EE" stroke="#3D362F" strokeWidth="0.9" />
          <path d="M21 15L12 30H21V15Z" fill="#EFE7D6" stroke="#3D362F" strokeWidth="0.9" />
          <path d="M11 32H34L30 36H15L11 32Z" fill="#4A3C31" />
          <path d="M8 40C14 39 18 41 24 40C30 39 34 41 38 40" stroke="#FAF6EE" strokeWidth="0.9" strokeOpacity="0.7" />
        </svg>
      );
    case "diya":
      // Botanical red poppy / flower like reference
      return (
        <svg viewBox="0 0 44 50" className="w-full h-full" fill="none">
          <rect x="2" y="2" width="40" height="46" fill="#F4EFE4" />
          <path d="M22 44C21 36 22 29 22 23" stroke="#586E4B" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="17" cy="35" rx="4.5" ry="2" transform="rotate(-30 17 35)" fill="#6C825E" />
          <ellipse cx="27" cy="37" rx="4.5" ry="2" transform="rotate(25 27 37)" fill="#6C825E" />
          <circle cx="17" cy="19" r="6" fill="#C94A38" />
          <circle cx="27" cy="19" r="6" fill="#D95B48" />
          <circle cx="22" cy="15" r="6" fill="#B83B2B" />
          <circle cx="22" cy="22" r="5.5" fill="#DF6956" />
          <circle cx="22" cy="19" r="2.6" fill="#2B241E" />
        </svg>
      );
    case "kite":
      return (
        <svg viewBox="0 0 44 50" className="w-full h-full" fill="none">
          <rect x="2" y="2" width="40" height="46" fill="#F4EFE4" />
          <path d="M23 9L34 20L21 31L12 19L23 9Z" fill="#B84B3E" stroke="#23201C" strokeWidth="1" />
          <path d="M23 9L21 31M12 19L34 20" stroke="#F7F3EA" strokeWidth="0.9" />
          <path d="M21 31C19 36 14 37 11 42" stroke="#23201C" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "moon":
    default:
      return (
        <svg viewBox="0 0 44 50" className="w-full h-full" fill="none">
          <rect x="2" y="2" width="40" height="46" fill="#222B45" />
          <path
            d="M25 13C19.5 13.8 15.5 18.4 15.5 24C15.5 29.8 20.2 34.5 26 34.5C27.8 34.5 29.5 34 31 33.1C26.5 32.8 23 29 23 24.5C23 20.3 25.8 16.6 29.8 15.5C28.3 14 26.7 13 25 13Z"
            fill="#F4EFE4"
          />
          <circle cx="12" cy="14" r="1.2" fill="#E8D8A6" />
          <circle cx="31" cy="12" r="1" fill="#E8D8A6" />
        </svg>
      );
  }
}

export function Stamp({ stamp, size = "md", className = "" }: StampProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center bg-[#FBF8F1] p-[3px] select-none shadow-[0_1px_3px_rgba(35,32,28,0.22)] ${SIZE_MAP[size]} ${className}`}
      style={{
        border: "1px dashed rgba(35, 32, 28, 0.28)",
      }}
      aria-label={`${stamp} postage stamp`}
    >
      <div className="w-full h-full overflow-hidden border border-[#23201C]/15">
        <StampIllustration stamp={stamp} />
      </div>
    </div>
  );
}
