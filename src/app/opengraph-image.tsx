import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared on social media or in chat apps. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fbfbfa",
          color: "#1d1d22",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect x="6" y="4" width="7" height="24" rx="2.25" fill="#1d1d22" />
            <rect x="6" y="4" width="20" height="7" rx="2.25" fill="#1d1d22" />
            <circle cx="20.5" cy="18.5" r="3.75" fill="#e8562a" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{profile.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, maxWidth: 980 }}>
            {profile.headline}
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#6b6b76" }}>
            {`${profile.role} · React and Next.js · ${profile.location}`}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#45454f" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#2f9e6a" }} />
          {profile.availability}
        </div>
      </div>
    ),
    size,
  );
}
