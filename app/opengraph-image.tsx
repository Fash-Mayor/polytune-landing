import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "PolyTune — Your playlist is the syllabus.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [outfitBold, outfitMedium] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Outfit-Bold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Outfit-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0B0A",
          color: "#F3EFE6",
          padding: "56px 64px",
          fontFamily: "Outfit",
          position: "relative",
        }}
      >
        {/* Top studio bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #292824",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#22C55E",
              }}
            />
            <span
              style={{
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              PolyTune
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#4ADE80",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            FM 88.3 — 105.9 · 10 LANGUAGES
          </span>
        </div>

        {/* Center hero headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "24px",
          }}
        >
          <div
            style={{
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Your playlist is</span>
            <span style={{ color: "#4ADE80" }}>the syllabus.</span>
          </div>
          <p
            style={{
              fontSize: "26px",
              fontWeight: 500,
              color: "#A6A094",
              maxWidth: "820px",
              margin: 0,
              lineHeight: 1.35,
            }}
          >
            Musical AI language learning — word breakdowns, pronunciation
            scoring, 60-second song quizzes, and FSRS flashcards.
          </p>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #292824",
            paddingTop: "22px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["JA", "KO", "ZH", "ES", "FR", "PT", "DE", "HI", "AR", "EN"].map(
              (code) => (
                <span
                  key={code}
                  style={{
                    border: "1px solid #292824",
                    backgroundColor: "#151513",
                    color: "#D8D3C8",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  {code}
                </span>
              ),
            )}
          </div>
          <span
            style={{
              backgroundColor: "#22C55E",
              color: "#0B0B0A",
              padding: "10px 22px",
              borderRadius: "9999px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Join Waitlist ↗
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: outfitBold, weight: 700, style: "normal" },
        { name: "Outfit", data: outfitMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
