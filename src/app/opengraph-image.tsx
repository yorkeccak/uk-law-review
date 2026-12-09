import { ImageResponse } from "next/og";
import { loadAuditData } from "@/lib/data";

export const alt = "AI Review of UK Law";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const INK = "#17141a";
const PLUM = "#5e3454";
const PLUM_MUTED = "#7d4a6f";
const LINE = "#e2dee5";
const LIME = "#c7e04a";

export default async function Image() {
  const { summary, stats } = loadAuditData();
  const total = summary.totalFindings.toLocaleString("en-GB");

  const cells = [
    { x: 0, y: 1, fill: PLUM },
    { x: 2, y: 0, fill: LIME },
    { x: 1, y: 3, fill: PLUM },
    { x: 3, y: 2, fill: INK },
    { x: 0, y: 4, fill: LIME },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: INK,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 0 56px 72px",
            width: 820,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              color: PLUM_MUTED,
              textTransform: "uppercase",
            }}
          >
            UK Statute Audit · December 2026
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 1.0, letterSpacing: -3 }}>
              <div style={{ display: "flex" }}>AI Review</div>
              <div style={{ display: "flex", color: PLUM }}>of UK Law</div>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 32,
                lineHeight: 1.35,
                color: "#4a4550",
                maxWidth: 680,
              }}
            >
              {`${total} verified errors in laws in force and ${stats.bills.bills_linted} Bills before Parliament.`}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: PLUM }}>
            <div style={{ display: "flex", width: 14, height: 14, background: LIME, marginRight: 14 }} />
            Researched with Valyu
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            borderLeft: `2px solid ${LINE}`,
            position: "relative",
          }}
        >
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} style={{ display: "flex", flex: 1, borderBottom: row < 4 ? `2px solid ${LINE}` : "none" }}>
              {[0, 1, 2, 3].map((col) => {
                const cell = cells.find((c) => c.x === col && c.y === row);
                return (
                  <div
                    key={col}
                    style={{
                      display: "flex",
                      flex: 1,
                      borderRight: col < 3 ? `2px solid ${LINE}` : "none",
                      background: cell ? cell.fill : "transparent",
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
