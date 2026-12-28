"use client";

import React, { useEffect, useRef } from "react";
import type { PostmarkReaderElement } from "@/types/postmark";

export function HomeSampleEnvelope() {
  const readerRef = useRef<PostmarkReaderElement>(null);

  useEffect(() => {
    let active = true;
    customElements.whenDefined("postmark-reader").then(() => {
      if (!active || !readerRef.current) return;
      readerRef.current.notes = [
        {
          text: "Thank you for staying on the call even when we had nothing to say. Being around you made my whole year lighter.\n\n— Meera",
          theme: 0,
        },
        {
          text: "You made my first day at college feel easy. I still have that playlist you made me.\n\n— Kabir",
          theme: 1,
        },
      ];
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full max-w-[520px] mx-auto">
      <postmark-reader ref={readerRef} recipient="Aarav" />
    </div>
  );
}
