import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        borderRadius: 13,
        backgroundColor: "#047857",
        color: "#ffffff",
        fontSize: 42,
        fontWeight: 700,
      }}
    >
      F
    </div>,
    size,
  );
}
