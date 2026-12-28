"use client";

import React, { useEffect, useRef } from "react";
import type { PostmarkWallElement } from "@/types/postmark";

interface PublicWallClientProps {
  count: number;
  unlockAt: string;
}

export function PublicWallClient({ count, unlockAt }: PublicWallClientProps) {
  const wallRef = useRef<PostmarkWallElement>(null);

  useEffect(() => {
    let active = true;
    customElements.whenDefined("postmark-wall").then(() => {
      if (!active || !wallRef.current) return;
      wallRef.current.count = count;
    });
    return () => {
      active = false;
    };
  }, [count]);

  return <postmark-wall ref={wallRef} until={unlockAt} />;
}
