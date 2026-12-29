import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.title} at TheLayman.AI`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "src/assets/og-portrait.png"), "base64");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        background: "linear-gradient(90deg, #f8f4f1 60%, #c5a1ff 60%)",
        color: "#000000",
        paddingLeft: 72,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", paddingBottom: 72 }}>
        <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>Jyotsna</div>
        <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>Jha</div>
        <div style={{ fontSize: 34, marginTop: 40, color: "#000000" }}>
          {`${profile.title} at TheLayman.AI`}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/png;base64,${portrait}`} width={580} height={550} style={{ marginRight: -36, flexShrink: 0 }} />
    </div>,
    size,
  );
}
