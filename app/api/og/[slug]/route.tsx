import { ImageResponse } from "next/og";
import { getPublicBoxBySlug } from "@/lib/db";
import { PAPER_COLORS } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const box = await getPublicBoxBySlug(slug);

  const name = box?.name ?? "Friend";
  const prompt = box?.prompt ?? "Tell me one thing from our year";
  const paper = box
    ? PAPER_COLORS[box.paper] ?? PAPER_COLORS.sky
    : PAPER_COLORS.sky;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#F7F3EA",
          color: "#23201C",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            maxWidth: "560px",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "20px",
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
              fontSize: "56px",
              fontStyle: "italic",
              lineHeight: 1.1,
              color: "#731920",
            }}
          >
            {`Leave ${name} a note`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              color: "rgba(35, 32, 28, 0.78)",
              lineHeight: 1.4,
            }}
          >
            {`“${prompt}”`}
          </div>
        </div>

        <div
          style={{
            width: "430px",
            height: "290px",
            borderRadius: "8px",
            backgroundColor: paper.hex,
            border: `2px solid ${paper.border}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 20px 45px rgba(35,32,28,0.16)",
            gap: "14px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontStyle: "italic",
              color: "#23201C",
            }}
          >
            {`For ${name}`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "rgba(35,32,28,0.65)",
            }}
          >
            Sealed until 31 Dec
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
