import { ImageResponse } from "next/og";
import { getPublicBoxBySlug } from "@/lib/db";
import { PAPER_COLORS } from "@/lib/constants";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode");
  const box = await getPublicBoxBySlug(slug);

  const name = box?.name ?? "Friend";
  const paper = box
    ? PAPER_COLORS[box.paper] ?? PAPER_COLORS.sky
    : PAPER_COLORS.sky;
  const count = box?.count ?? 0;

  const headline =
    mode === "waiting"
      ? `I have ${count} ${count === 1 ? "note" : "notes"} waiting`
      : "Leave me a note for midnight";

  const subline =
    mode === "waiting"
      ? "Sealed until midnight on 31 December"
      : box?.prompt ?? "Tell me one thing from our year";

  const origin = new URL(request.url).origin;
  const shortLink = `${origin.replace(/^https?:\/\//, "")}/u/${slug}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1080px",
          height: "1920px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#F7F3EA",
          color: "#23201C",
          padding: "270px 90px 290px 90px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top brand + headline (below 250px safe zone) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#6C655D",
            }}
          >
            STILLPOST • POSTMARK
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "64px",
              fontStyle: "italic",
              textAlign: "center",
              lineHeight: 1.12,
              maxWidth: "820px",
              color: "#731920",
            }}
          >
            {headline}
          </div>
        </div>

        {/* Center pastel envelope */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "780px",
            height: "510px",
            backgroundColor: paper.hex,
            borderRadius: "10px",
            border: `3px solid ${paper.border}`,
            boxShadow: "0 24px 55px rgba(35,32,28,0.18)",
            padding: "48px",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "48px",
              fontStyle: "italic",
              color: "#23201C",
              textAlign: "center",
            }}
          >
            {`For ${name}`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "rgba(35, 32, 28, 0.72)",
              textAlign: "center",
              maxWidth: "620px",
              lineHeight: 1.4,
            }}
          >
            {`“${subline}”`}
          </div>
        </div>

        {/* Bottom link sticker space (above 250px safe zone) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "18px 40px",
              borderRadius: "9999px",
              backgroundColor: "#731920",
              fontSize: "30px",
              color: "#FBF8F1",
            }}
          >
            {shortLink}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#6C655D",
            }}
          >
            Sealed until midnight • Drop a note in under a minute
          </div>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1920,
    }
  );
}
