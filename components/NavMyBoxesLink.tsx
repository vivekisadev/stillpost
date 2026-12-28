"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  getSavedBoxes,
  SAVED_BOXES_EVENT,
  SavedBoxEntry,
} from "@/lib/saved-boxes";

export function NavMyBoxesLink() {
  const [boxes, setBoxes] = useState<SavedBoxEntry[]>([]);

  useEffect(() => {
    const sync = () => setBoxes(getSavedBoxes());
    sync();
    window.addEventListener(SAVED_BOXES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SAVED_BOXES_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (boxes.length === 0) return null;

  const href =
    boxes.length === 1 ? `/open/${boxes[0].privateKey}` : "/#my-letterboxes";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#731920]/25 bg-[#FBF8F1] px-3 py-1 text-xs font-medium text-[#731920] hover:bg-[#731920] hover:text-[#FBF8F1] transition-colors"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#9E2B25]" />
      <span>
        {boxes.length === 1
          ? `${boxes[0].name}'s inbox`
          : `My boxes (${boxes.length})`}
      </span>
    </Link>
  );
}
