import { ImageResponse } from "next/og";
import { PERSONAL_INFO } from "@/data/personal";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          backgroundColor: "#0a0c10",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          border: "1px solid #222836",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                border: "1px solid #323b4e",
                backgroundColor: "#11151d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                color: "#2dd4bf",
              }}
            >
              {PERSONAL_INFO.monogram}
            </div>
            <span
              style={{
                fontSize: "20px",
                color: "#8b94a7",
                letterSpacing: "0.06em",
              }}
            >
              PORTFOLIO
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "8px",
              border: "1px solid rgba(45, 212, 191, 0.32)",
              backgroundColor: "rgba(45, 212, 191, 0.12)",
              color: "#2dd4bf",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {PERSONAL_INFO.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#f4f4f5",
            }}
          >
            {PERSONAL_INFO.name}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#c5cbd6",
            }}
          >
            Python · AI Agents · LangChain &amp; LangGraph · ML &amp; DL · AWS
            Serverless · REST APIs
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #222836",
            paddingTop: "26px",
            fontSize: "20px",
            color: "#8b94a7",
          }}
        >
          <span>{PERSONAL_INFO.location}</span>
          <span style={{ color: "#2dd4bf" }}>{PERSONAL_INFO.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
