import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Video,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import shots from "./shots.json";
import footage from "./footage.json";

/* =========================================================
   Palet satu-ground (krem), aksen terakota — mengikuti tren
   "One Ground" + "Flat Build" + "Real Screen" pada riset
   motion design 2026, dengan HUD & kinetic type ala showreel.
   ========================================================= */
const CREAM = "#F3EADA";
const CREAM_D = "#E7DAC6";
const INK = "#171310";
const TERRA = "#BF4E23";
const SAFFRON = "#DFA43A";
const GREEN = "#20594A";
const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const MONO = '"SF Mono", Menlo, Monaco, "Courier New", monospace';

const hasShot = (n?: string) => !!n && (shots.available as string[]).includes(n);
const hasClip = (n?: string) => !!n && (footage.available as string[]).includes(n);

/* ---------- butir film + vignette ---------- */
const Grain: React.FC = () => {
  return (
    <>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(120% 90% at 50% 45%, transparent 42%, rgba(23,19,15,0.18) 100%)`,
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("grain/g1.png")})`,
          backgroundSize: "960px 540px",
          opacity: 0.028,
          pointerEvents: "none",
        }}
      />
    </>
  );
};

/* ---------- HUD ala viewfinder ---------- */
const Corner: React.FC<{ x: number; y: number; dx: number; dy: number }> = ({ x, y, dx, dy }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 34, height: 34 }}>
    <div style={{ position: "absolute", left: dx < 0 ? 0 : undefined, right: dx > 0 ? 0 : undefined, top: 0, width: 34, height: 1, background: `${INK}55` }} />
    <div style={{ position: "absolute", left: dx < 0 ? 0 : undefined, right: dx > 0 ? 0 : undefined, top: 0, width: 1, height: 34, background: `${INK}55` }} />
  </div>
);

const HUD: React.FC<{ scene: number; label: string; base?: number; total?: number }> = ({
  scene,
  label,
  base = 0,
  total = 13,
}) => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = local + base;
  const t = frame / fps;
  const mm = Math.floor(t / 60);
  const ss = Math.floor(t % 60);
  const ff = Math.floor(frame % fps);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Corner x={44} y={40} dx={-1} dy={-1} />
      <Corner x={1920 - 78} y={40} dx={1} dy={-1} />
      <Corner x={44} y={1080 - 74} dx={-1} dy={1} />
      <Corner x={1920 - 78} y={1080 - 74} dx={1} dy={1} />

      <div
        style={{
          position: "absolute",
          top: 46,
          right: 96,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: MONO,
          fontSize: 13,
          letterSpacing: 2,
          color: `${INK}88`,
        }}
      >
        <div style={{ width: 6, height: 6, borderRadius: 99, background: TERRA }} />
        SCENE {pad(scene)} / {pad(total)}
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 52,
          fontFamily: MONO,
          fontSize: 13,
          letterSpacing: 3,
          color: `${INK}A6`,
        }}
      >
        {label.toUpperCase()}
      </div>

      <div
        style={{
          position: "absolute",
          right: 96,
          bottom: 52,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: MONO,
          fontSize: 12,
          letterSpacing: 1.5,
          color: `${INK}88`,
        }}
      >
        <div style={{ width: 5, height: 5, borderRadius: 99, background: "#C0392B" }} />
        {pad(mm)}:{pad(ss)}:{pad(ff)}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- transisi: panel yang menyapu (objek, bukan cut) ---------- */
const Wipe: React.FC<{ color?: string }> = ({ color = TERRA }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 11], [0, 1], { extrapolateRight: "clamp" });
  if (p >= 1) return null;
  const ease = p * p * (3 - 2 * p); // smoothstep
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          transform: `translateX(${ease * 100}%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${ease * 100}%`,
          width: 2,
          background: INK,
          opacity: 0.35,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- latar krem berlapis ---------- */
const Ground: React.FC<{ photo?: string; strength?: number; baseColor?: string }> = ({
  photo,
  strength = 0.14,
  baseColor = CREAM,
}) => (
  <AbsoluteFill style={{ backgroundColor: baseColor }}>
    {photo ? (
      <AbsoluteFill>
        <Img
          src={staticFile(`food/${photo}`)}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: strength }}
        />
      </AbsoluteFill>
    ) : null}
    <AbsoluteFill
      style={{
        backgroundImage:
          baseColor === CREAM
            ? `radial-gradient(circle at 88% 8%, ${TERRA}1a 0%, transparent 40%), radial-gradient(circle at 4% 96%, ${SAFFRON}1f 0%, transparent 38%)`
            : `radial-gradient(circle at 88% 8%, #00000014 0%, transparent 42%), radial-gradient(circle at 4% 96%, #00000010 0%, transparent 40%)`,
      }}
    />
  </AbsoluteFill>
);

/* ---------- kinetic type: kata per kata muncul dari mask ---------- */
const MaskWords: React.FC<{ text: string; size: number; color?: string; delay?: number; weight?: number }> = ({
  text,
  size,
  color = INK,
  delay = 0,
  weight = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: size * 0.24, rowGap: 0 }}>
      {words.map((w, i) => {
        const d = delay + i * 2.2;
        const e = spring({ frame: frame - d, fps, config: { damping: 200 }, durationInFrames: 16 });
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: size * 0.06 }}>
            <div
              style={{
                fontSize: size,
                lineHeight: 1.02,
                fontWeight: weight,
                letterSpacing: -size * 0.028,
                color,
                transform: `translateY(${(1 - e) * 105}%)`,
              }}
            >
              {w}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- bingkai perangkat datar (tanpa 3D) ---------- */
const Phone: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 455 }) => (
  <div
    style={{
      width,
      height: width * 2.06,
      borderRadius: width * 0.12,
      background: "#0C0A08",
      padding: width * 0.026,
      boxShadow: "0 34px 60px rgba(23,19,15,.28)",
      position: "relative",
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: width * 0.1, overflow: "hidden", background: "#000" }}>
      {children}
    </div>
    <div
      style={{
        position: "absolute",
        top: width * 0.042,
        left: "50%",
        transform: "translateX(-50%)",
        width: width * 0.24,
        height: width * 0.05,
        borderRadius: 999,
        background: "#0C0A08",
        zIndex: 5,
      }}
    />
  </div>
);

const Tablet: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 700 }) => (
  <div
    style={{
      width,
      height: width * 0.75,
      borderRadius: 22,
      background: "#0C0A08",
      padding: 14,
      boxShadow: "0 34px 60px rgba(23,19,15,.28)",
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: 10, overflow: "hidden", background: "#000" }}>
      {children}
    </div>
  </div>
);

const Laptop: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 1060 }) => (
  <div style={{ width, filter: "drop-shadow(0 34px 44px rgba(23,19,15,.24))" }}>
    <div
      style={{
        width: "100%",
        aspectRatio: "16 / 10",
        borderRadius: 14,
        background: "#0C0A08",
        padding: 12,
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: 6, overflow: "hidden", background: "#000" }}>
        {children}
      </div>
    </div>
    <div
      style={{
        height: 13,
        marginLeft: "-3.6%",
        width: "107.2%",
        background: "#171310",
        borderRadius: "0 0 10px 10px",
      }}
    />
  </div>
);

const ScreenContent: React.FC<{ clip?: string; shot?: string; label: string; fit?: "cover" | "contain" }> = ({
  clip,
  shot,
  label,
  fit = "cover",
}) => {
  if (hasClip(clip)) {
    return (
      <Video
        src={staticFile(`footage/${clip}`)}
        muted
        loop
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  }
  if (hasShot(shot)) {
    return (
      <AbsoluteFill style={{ background: "#0C0A08" }}>
        <Img
          src={staticFile(`shots/${shot}.png`)}
          style={{ width: "100%", height: "100%", objectFit: fit }}
        />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#14100C", justifyContent: "center", alignItems: "center", padding: 30 }}>
      <div style={{ width: 46, height: 3, background: TERRA, marginBottom: 16 }} />
      <div style={{ fontSize: 20, color: CREAM, textAlign: "center", lineHeight: 1.4, fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ marginTop: 12, fontFamily: MONO, fontSize: 11, letterSpacing: 3, color: `${CREAM}55` }}>
        REKAMAN MENYUSUL
      </div>
    </AbsoluteFill>
  );
};

/* ---------- rel alur ---------- */
const FLOW = ["Smart Tag", "Pesan", "Bayar", "Dapur", "Sajikan"];
const FlowRail: React.FC<{ phase: number }> = ({ phase }) => (
  <div style={{ display: "flex", width: "100%", alignItems: "flex-end" }}>
    {FLOW.map((label, i) => {
      const active = i === phase;
      const done = i < phase;
      return (
        <div key={label} style={{ flex: 1, paddingRight: 16 }}>
          <div style={{ height: 2, width: "100%", background: active ? TERRA : done ? `${TERRA}77` : `${INK}22` }} />
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 9 }}>
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1, color: active ? TERRA : `${INK}55` }}>
              0{i + 1}
            </div>
            <div
              style={{
                fontSize: active ? 18 : 16,
                fontWeight: active ? 700 : 500,
                color: active ? INK : `${INK}66`,
              }}
            >
              {label}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

/* ---------- panggung demo ---------- */
const Stage: React.FC<{
  device: "phone" | "tablet" | "laptop" | "card" | "real";
  clip?: string;
  shot?: string;
  img?: string;
  kicker: string;
  title: string;
  bullets?: string[];
  side?: "left" | "right";
  photo?: string;
  scene: number;
  phase: number;
  deviceLabel: string;
  base: number;
}> = ({ device, clip, shot, kicker, title, bullets = [], side = "right", photo, scene, phase, deviceLabel, base }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const devEnter = spring({ frame: frame - 4, fps, config: { damping: 200 }, durationInFrames: 22 });
  const screen = <ScreenContent clip={clip} shot={shot} label={title} />;
  const deviceEl =
    device === "phone" ? (
      <Phone>{screen}</Phone>
    ) : device === "tablet" ? (
      <Tablet>
        <ScreenContent clip={clip} shot={shot} label={title} fit={hasClip(clip) ? "cover" : "contain"} />
      </Tablet>
    ) : (
      <Laptop>{screen}</Laptop>
    );

  return (
    <AbsoluteFill>
      <Ground photo={photo} />
      <Wipe />
      <AbsoluteFill style={{ padding: "58px 96px 98px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: TERRA, color: CREAM, fontFamily: MONO, fontSize: 12, padding: "5px 9px", letterSpacing: 1 }}>
              {String(scene).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>
              {kicker.toUpperCase()}
            </div>
          </div>
          <div
            style={{
              border: `1px solid ${INK}26`,
              padding: "7px 14px",
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: 2.5,
              color: `${INK}88`,
            }}
          >
            {deviceLabel}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: side === "right" ? "row" : "row-reverse",
            alignItems: "center",
            gap: 44,
          }}
        >
          <div style={{ width: 610, flexShrink: 0 }}>
            <MaskWords text={title} size={58} />
            {bullets.length ? (
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                {bullets.map((b, i) => {
                  const e = interpolate(frame, [10 + i * 8, 26 + i * 8], [0, 1], { extrapolateRight: "clamp" });
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        fontSize: 23,
                        lineHeight: 1.35,
                        color: `${INK}B0`,
                        opacity: e,
                        transform: `translateX(${(1 - e) * -14}px)`,
                      }}
                    >
                      <div style={{ width: 14, height: 2, background: TERRA, marginTop: 13, flexShrink: 0 }} />
                      <div>{b}</div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              opacity: devEnter,
              transform: `translateY(${(1 - devEnter) * 26}px)`,
            }}
          >
            {photo ? (
              <div
                style={{
                  position: "absolute",
                  width: device === "phone" ? 290 : 400,
                  height: device === "phone" ? 360 : 280,
                  overflow: "hidden",
                  border: `5px solid ${CREAM}`,
                  boxShadow: "0 22px 50px rgba(23,19,15,.22)",
                  transform: `translate(${side === "right" ? -190 : 190}px, -64px) rotate(${side === "right" ? -6 : 6}deg)`,
                }}
              >
                <Img src={staticFile(`food/${photo}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ) : null}
            <div style={{ position: "relative", zIndex: 2 }}>{deviceEl}</div>
          </div>
        </div>

        <FlowRail phase={phase} />
      </AbsoluteFill>
      <HUD scene={scene} label={kicker} base={base} />
    </AbsoluteFill>
  );
};



/* ---------- adegan rekaman nyata (ponsel/tablet di tangan) ---------- */
const RealScene: React.FC<{
  src?: string;
  img?: string;
  portrait: boolean;
  kicker: string;
  title: string;
  bullets?: string[];
  inset?: string;
  scene: number;
  phase: number;
  base: number;
  label: string;
}> = ({ src, img, portrait, kicker, title, bullets = [], inset, scene, phase, base, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - 4, fps, config: { damping: 200 }, durationInFrames: 24 });
  const panel = portrait
    ? { width: 520, height: 900 }
    : { width: 1000, height: 620 };

  return (
    <AbsoluteFill>
      <Ground photo="01.jpg" strength={0.1} />
      <Wipe />
      <AbsoluteFill style={{ padding: "58px 96px 98px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: TERRA, color: CREAM, fontFamily: MONO, fontSize: 12, padding: "5px 9px" }}>
              {String(scene).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>
              {kicker.toUpperCase()}
            </div>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 2.5, color: `${INK}77` }}>{label}</div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: portrait ? "row" : "row-reverse",
            alignItems: "center",
            gap: 52,
          }}
        >
          <div style={{ width: portrait ? 560 : 620, flexShrink: 0 }}>
            <MaskWords text={title} size={portrait ? 58 : 56} />
            {bullets.length ? (
              <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                {bullets.map((b, i) => {
                  const o = interpolate(frame, [10 + i * 8, 26 + i * 8], [0, 1], { extrapolateRight: "clamp" });
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        fontSize: 23,
                        lineHeight: 1.35,
                        color: `${INK}B0`,
                        opacity: o,
                      }}
                    >
                      <div style={{ width: 14, height: 2, background: TERRA, marginTop: 13, flexShrink: 0 }} />
                      <div>{b}</div>
                    </div>
                  );
                })}
              </div>
            ) : null}
            {inset ? (
              <div
                style={{
                  marginTop: 30,
                  width: 260,
                  borderRadius: 14,
                  overflow: "hidden",
                  border: `5px solid #FFFFFF`,
                  boxShadow: "0 18px 40px rgba(23,19,15,.22)",
                  opacity: e,
                  transform: `translateY(${(1 - e) * 18}px) rotate(-3deg)`,
                }}
              >
                <Img src={staticFile(`shots/${inset}.png`)} style={{ width: "100%", display: "block" }} />
              </div>
            ) : null}
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              opacity: e,
              transform: `translateY(${(1 - e) * 24}px)`,
            }}
          >
            <div
              style={{
                width: panel.width,
                height: panel.height,
                borderRadius: portrait ? 28 : 20,
                overflow: "hidden",
                boxShadow: "0 34px 64px rgba(23,19,15,.3)",
                background: "#000",
              }}
            >
              {img ? (
                <Img src={staticFile(img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <Video
                  src={staticFile(`footage/${src}`)}
                  muted
                  loop
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </div>
          </div>
        </div>

        <FlowRail phase={phase} />
      </AbsoluteFill>
      <HUD scene={scene} label={kicker} base={base} />
    </AbsoluteFill>
  );
};

/* ---------- adegan kartu kinetik (tanpa rekaman) ---------- */
const CardScene: React.FC<{
  kicker: string;
  title: string;
  bullets?: string[];
  photo?: string;
  scene: number;
  phase: number;
  base: number;
  index: string;
}> = ({ kicker, title, bullets = [], photo, scene, phase, base, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - 4, fps, config: { damping: 200 }, durationInFrames: 22 });
  return (
    <AbsoluteFill>
      <Ground photo={photo} strength={0.13} />
      <Wipe />
      <AbsoluteFill style={{ padding: "58px 96px 98px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: TERRA, color: CREAM, fontFamily: MONO, fontSize: 12, padding: "5px 9px" }}>
              {String(scene).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>
              {kicker.toUpperCase()}
            </div>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 2.5, color: `${INK}77` }}>{index}</div>
        </div>

        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 60 }}>
          <div style={{ flex: 1 }}>
            <MaskWords text={title} size={82} />
            {bullets.length ? (
              <div style={{ marginTop: 34, display: "flex", gap: 16 }}>
                {bullets.map((b, i) => {
                  const o = interpolate(frame, [12 + i * 7, 28 + i * 7], [0, 1], { extrapolateRight: "clamp" });
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        borderTop: `2px solid ${TERRA}`,
                        paddingTop: 14,
                        fontSize: 22,
                        lineHeight: 1.4,
                        color: `${INK}A6`,
                        opacity: o,
                        transform: `translateY(${(1 - o) * 12}px)`,
                      }}
                    >
                      {b}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div
            style={{
              width: 210,
              height: 210,
              borderRadius: 999,
              border: `2px solid ${TERRA}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${0.9 + 0.1 * e})`,
              opacity: e,
            }}
          >
            <div style={{ fontFamily: MONO, fontSize: 13, letterSpacing: 3, color: TERRA, textAlign: "center", lineHeight: 1.7 }}>
              {kicker.toUpperCase().split(" ").map((w, i) => (
                <div key={i}>{w}</div>
              ))}
            </div>
          </div>
        </div>

        <FlowRail phase={phase} />
      </AbsoluteFill>
      <HUD scene={scene} label={kicker} base={base} />
    </AbsoluteFill>
  );
};

/* ---------- pembuka: animasi logo aplikasi → Telkom → AISINDO ---------- */
const LogoChip: React.FC<{ src: string; height: number; opacity: number; scale: number }> = ({
  src,
  height,
  opacity,
  scale,
}) => (
  <div style={{ opacity, transform: `scale(${scale})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile(src)} style={{ height }} />
  </div>
);

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const win = (a: number, b: number) =>
    interpolate(t, [a, a + 0.4, b - 0.4, b], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const pop = (startS: number) =>
    spring({ frame: frame - startS * fps, fps, config: { damping: 200 }, durationInFrames: 26 });

  const lockup = interpolate(t, [6.9, 7.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(frame, [272, 299], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Ground photo="04.jpg" strength={0.08} />
      <Wipe color={INK} />

      {/* ring aksen yang bernapas di belakang logo */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 420 + 26 * Math.sin(t * 3.4),
            height: 420 + 26 * Math.sin(t * 3.4),
            borderRadius: 999,
            border: `1px solid ${TERRA}44`,
            opacity: 1 - lockup,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: 999,
            border: `1px solid ${TERRA}22`,
            opacity: 1 - lockup,
          }}
        />

        {/* fase 1 — logo aplikasi */}
        <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <LogoChip src="logos/ngolab.png" height={132} opacity={win(0.2, 2.7)} scale={0.86 + 0.14 * pop(0.2)} />
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 5, color: `${INK}88`, opacity: win(0.5, 2.7) }}>
            APLIKASI
          </div>
        </div>

        {/* fase 2 — Telkom University */}
        <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <LogoChip src="logos/telkom.png" height={150} opacity={win(2.7, 5.0)} scale={0.86 + 0.14 * pop(2.7)} />
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 5, color: `${INK}88`, opacity: win(3.0, 5.0) }}>
            TELKOM UNIVERSITY
          </div>
        </div>

        {/* fase 3 — AISINDO */}
        <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <LogoChip src="logos/aisindo.png" height={150} opacity={win(5.0, 7.0)} scale={0.86 + 0.14 * pop(5.0)} />
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 5, color: `${INK}88`, opacity: win(5.3, 7.0) }}>
            KOMPETISI NASIONAL AISINDO 2026
          </div>
        </div>
      </AbsoluteFill>

      {/* fase 4 — judul + lockup tiga logo */}
      <AbsoluteFill style={{ padding: "58px 96px 98px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>
          <div>KOMPETISI NASIONAL &amp; PAMERAN TUGAS AKHIR</div>
          <div>AISINDO 2026</div>
        </div>

        <div style={{ opacity: lockup, transform: `translateY(${(1 - lockup) * 24}px)` }}>
          <MaskWords text="Ngolab Get" size={124} delay={0} />
          <div style={{ marginTop: 16, height: 4, width: 132, background: TERRA, transformOrigin: "left", transform: `scaleX(${lockup})` }} />
          <div style={{ marginTop: 18, fontSize: 28, color: `${INK}C4`, fontWeight: 300 }}>
            Transformasi Smart Order F&amp;B berbasis Smart Tag
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", opacity: lockup }}>
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 2, color: `${INK}88`, lineHeight: 1.9 }}>
            TIM NGOLAB GET · SISTEM INFORMASI
            <br />
            TELKOM UNIVERSITY
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Img src={staticFile("logos/ngolab.png")} style={{ height: 52 }} />
            <div style={{ width: 1, height: 40, background: `${INK}22` }} />
            <Img src={staticFile("logos/telkom.png")} style={{ height: 56 }} />
            <div style={{ width: 1, height: 40, background: `${INK}22` }} />
            <Img src={staticFile("logos/aisindo.png")} style={{ height: 56 }} />
          </div>
        </div>
      </AbsoluteFill>
      <HUD scene={1} label="Smart Order F&B" base={0} />
    </AbsoluteFill>
  );
};

/* ---------- ilustrasi vektor untuk segmen masalah ---------- */
const IlluQueue: React.FC = () => (
  <svg viewBox="0 0 420 420" width="100%" height="100%">
    <line x1="40" y1="330" x2="380" y2="330" stroke={INK} strokeWidth="2" strokeDasharray="6 8" opacity="0.35" />
    {[90, 160, 230].map((x, i) => (
      <g key={x} opacity={i === 0 ? 1 : 0.55}>
        <circle cx={x} cy={188} r="17" fill="none" stroke={i === 0 ? TERRA : INK} strokeWidth="3" />
        <path
          d={`M ${x - 26} 330 L ${x - 26} 250 Q ${x - 26} 214 ${x} 214 Q ${x + 26} 214 ${x + 26} 250 L ${x + 26} 330`}
          fill="none"
          stroke={i === 0 ? TERRA : INK}
          strokeWidth="3"
        />
      </g>
    ))}
    <rect x="292" y="196" width="96" height="134" fill="none" stroke={INK} strokeWidth="3" />
    <rect x="308" y="214" width="64" height="34" fill={TERRA} opacity="0.18" stroke={TERRA} strokeWidth="2" />
    <line x1="308" y1="266" x2="372" y2="266" stroke={INK} strokeWidth="2" opacity="0.5" />
    <line x1="308" y1="282" x2="352" y2="282" stroke={INK} strokeWidth="2" opacity="0.5" />
    <circle cx="88" cy="96" r="34" fill="none" stroke={INK} strokeWidth="3" />
    <line x1="88" y1="96" x2="88" y2="74" stroke={TERRA} strokeWidth="4" />
    <line x1="88" y1="96" x2="104" y2="104" stroke={INK} strokeWidth="3" />
  </svg>
);

const IlluMixup: React.FC = () => (
  <svg viewBox="0 0 420 420" width="100%" height="100%">
    <rect x="34" y="238" width="132" height="92" rx="8" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="100" cy="284" r="26" fill="none" stroke={INK} strokeWidth="3" />
    <rect x="254" y="238" width="132" height="92" rx="8" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="320" cy="284" r="26" fill="none" stroke={TERRA} strokeWidth="3" />
    <path d="M 150 150 Q 210 120 274 150" fill="none" stroke={TERRA} strokeWidth="3" />
    <path d="M 268 140 L 280 152 L 266 158" fill="none" stroke={TERRA} strokeWidth="3" />
    <path d="M 274 196 Q 210 226 150 196" fill="none" stroke={INK} strokeWidth="3" opacity="0.6" />
    <path d="M 156 186 L 144 198 L 158 204" fill="none" stroke={INK} strokeWidth="3" opacity="0.6" />
    <g transform="rotate(-8 210 88)">
      <rect x="150" y="52" width="120" height="72" fill={CREAM} stroke={INK} strokeWidth="3" />
      <line x1="166" y1="76" x2="254" y2="76" stroke={INK} strokeWidth="2" opacity="0.5" />
      <line x1="166" y1="92" x2="236" y2="92" stroke={INK} strokeWidth="2" opacity="0.5" />
      <line x1="166" y1="108" x2="248" y2="108" stroke={TERRA} strokeWidth="2" />
    </g>
  </svg>
);

const IlluNoData: React.FC = () => (
  <svg viewBox="0 0 420 420" width="100%" height="100%">
    <rect x="112" y="70" width="196" height="256" rx="10" fill="none" stroke={INK} strokeWidth="3" />
    <rect x="172" y="54" width="76" height="32" rx="6" fill={CREAM} stroke={INK} strokeWidth="3" />
    {[130, 168, 206, 244].map((y) => (
      <line key={y} x1="140" y1={y} x2="280" y2={y} stroke={INK} strokeWidth="2" opacity="0.35" />
    ))}
    <text x="210" y="300" textAnchor="middle" fontFamily="Helvetica Neue, Arial" fontSize="86" fontWeight="800" fill={TERRA}>
      ?
    </text>
    {[70, 96, 122].map((h, i) => (
      <rect key={h} x={330 + i * 22} y={300 - h} width="12" height={h} fill={INK} opacity="0.12" />
    ))}
  </svg>
);

/* ---------- masalah: kinetic triplet + ilustrasi ---------- */
const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items: [string, string, string, string, string][] = [
    ["01", "Antre", "Pelanggan menunggu pelayan mencatat, lalu menunggu kasir menagih.", "01.jpg", CREAM],
    ["02", "Tertukar", "Catatan lisan dan bon kertas memutus kaitan pesanan dengan mejanya.", "03.jpg", TERRA],
    ["03", "Tanpa data", "Stok, penjualan, dan status meja tidak tercatat di satu tempat.", "05.jpg", CREAM],
  ];
  const per = 6.6;
  const idx = Math.min(items.length - 1, Math.floor(frame / (fps * per)));
  const local = frame - idx * fps * per;
  const [num, word, body, photo, bg] = items[idx];
  const dark = bg === TERRA;
  const e = spring({ frame: local, fps, config: { damping: 200 }, durationInFrames: 18 });
  const illu = interpolate(local, [0, 16], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <Ground photo={photo} strength={dark ? 0.16 : 0.14} baseColor={bg} />
      <Wipe color={dark ? CREAM : TERRA} />
      <AbsoluteFill style={{ padding: "58px 96px 96px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: dark ? `${CREAM}A6` : `${INK}88` }}>
            MASALAH DI LAPANGAN
          </div>
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 2, color: dark ? `${CREAM}88` : `${INK}77` }}>
            {num} / 03
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div style={{ flex: 1, transform: `translateY(${(1 - e) * 18}px)` }}>
            <div
              style={{
                fontSize: 148,
                fontWeight: 800,
                letterSpacing: -6,
                lineHeight: 0.95,
                color: dark ? CREAM : INK,
              }}
            >
              {word}
            </div>
            <div
              style={{
                marginTop: 16,
                maxWidth: 880,
                fontSize: 29,
                lineHeight: 1.45,
                fontWeight: 300,
                color: dark ? `${CREAM}D9` : `${INK}B0`,
              }}
            >
              {body}
            </div>
          </div>

          <div
            style={{
              width: 430,
              height: 430,
              flexShrink: 0,
              border: `1px solid ${dark ? `${CREAM}33` : `${INK}1A`}`,
              background: dark ? "#FFFFFF10" : "#FFFFFF55",
              padding: 34,
              opacity: illu,
              transform: `scale(${0.96 + 0.04 * illu})`,
            }}
          >
            {idx === 0 ? <IlluQueue /> : idx === 1 ? <IlluMixup /> : <IlluNoData />}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {items.map((_, i) => (
            <div
              key={i}
              style={{
                height: 3,
                width: i === idx ? 96 : 34,
                background: i === idx ? (dark ? CREAM : TERRA) : dark ? `${CREAM}44` : `${INK}22`,
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
      <HUD scene={2} label="Masalah" base={300} />
    </AbsoluteFill>
  );
};

/* ---------- produk ---------- */
const Product: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - 4, fps, config: { damping: 200 }, durationInFrames: 24 });
  return (
    <AbsoluteFill>
      <Ground photo="04.jpg" strength={0.13} />
      <Wipe />
      <AbsoluteFill style={{ padding: "58px 96px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: TERRA, color: CREAM, fontFamily: MONO, fontSize: 12, padding: "5px 9px" }}>02</div>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>SOLUSI</div>
          </div>
          <div style={{ border: `1px solid ${INK}26`, padding: "7px 14px", fontFamily: MONO, fontSize: 11, letterSpacing: 2.5, color: `${INK}88` }}>
            PONSEL · PELANGGAN
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "row", alignItems: "center", gap: 44 }}>
          <div style={{ width: 610 }}>
            <MaskWords text="Satu Smart Tag di setiap meja" size={64} />
            <div style={{ marginTop: 22, fontSize: 26, color: `${INK}B0`, lineHeight: 1.5, fontWeight: 300, maxWidth: 560 }}>
              Pelanggan terhubung ke mejanya, memesan, membayar, dan mengumpulkan poin. Pengelola memantau
              seluruh operasional dari satu dashboard.
            </div>
            <div style={{ marginTop: 28, display: "flex", gap: 9, flexWrap: "wrap" }}>
              {["Tanpa instal aplikasi", "Sesi meja otomatis", "Dua modul, satu data"].map((t) => (
                <div key={t} style={{ border: `1px solid ${TERRA}66`, padding: "10px 16px", fontSize: 18, background: "#FFFFFF66" }}>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "center", opacity: e, transform: `translateY(${(1 - e) * 24}px)` }}>
            <Phone width={430}>
              <ScreenContent shot="p01-katalog" label="Katalog" />
            </Phone>
          </div>
        </div>

        <FlowRail phase={0} />
      </AbsoluteFill>
      <HUD scene={3} label="Solusi" base={900} />
    </AbsoluteFill>
  );
};

/* ---------- kartu jeda ---------- */
const Statement: React.FC<{
  kicker: string;
  title: string;
  lines: string[];
  photo: string;
  scene: number;
  base: number;
}> = ({ kicker, title, lines, photo, scene, base }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ground photo={photo} strength={0.16} />
      <Wipe />
      <AbsoluteFill style={{ padding: "58px 96px", justifyContent: "space-between" }}>
        <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>
          {kicker.toUpperCase()}
        </div>
        <div>
          <MaskWords text={title} size={78} />
          <div style={{ marginTop: 34, display: "flex", gap: 18 }}>
            {lines.map((l, i) => {
              const e = interpolate(frame, [14 + i * 6, 30 + i * 6], [0, 1], { extrapolateRight: "clamp" });
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    borderTop: `2px solid ${TERRA}`,
                    paddingTop: 14,
                    fontSize: 22,
                    lineHeight: 1.4,
                    color: `${INK}A6`,
                    opacity: e,
                  }}
                >
                  {l}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 3, color: `${INK}55` }}>NGOLAB GET</div>
      </AbsoluteFill>
      <HUD scene={scene} label={kicker} base={base} />
    </AbsoluteFill>
  );
};

/* ---------- hasil ---------- */
const Results: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards: [string, string, string][] = [
    ["Alur pemesanan", "Satu ketukan menggantikan panggilan pelayan dan pencatatan manual.", "01.jpg"],
    ["Ketepatan pesanan", "Pesanan terikat pada meja secara sistem, bukan pada ingatan staf.", "03.jpg"],
    ["Kendali operasional", "Stok, penjualan, dan status meja terbaca real-time dari satu dashboard.", "06.jpg"],
  ];
  return (
    <AbsoluteFill>
      <Ground photo="02.jpg" strength={0.12} />
      <Wipe />
      <AbsoluteFill style={{ padding: "58px 96px", justifyContent: "space-between" }}>
        <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: 4, color: `${INK}88` }}>HASIL</div>
        <div>
          <MaskWords text="Layanan lebih cepat, operasional lebih terkendali" size={66} />
          <div style={{ marginTop: 38, display: "flex", gap: 20 }}>
            {cards.map(([t, b, ph], i) => {
              const e = spring({ frame: frame - 12 - i * 6, fps, config: { damping: 200 }, durationInFrames: 22 });
              return (
                <div
                  key={t}
                  style={{
                    flex: 1,
                    background: "#FFFFFF80",
                    border: `1px solid ${INK}14`,
                    opacity: e,
                    transform: `translateY(${(1 - e) * 20}px)`,
                  }}
                >
                  <Img src={staticFile(`food/${ph}`)} style={{ width: "100%", height: 132, objectFit: "cover" }} />
                  <div style={{ padding: "20px 22px 24px" }}>
                    <div style={{ fontFamily: MONO, fontSize: 12, color: TERRA, letterSpacing: 2 }}>0{i + 1}</div>
                    <div style={{ marginTop: 8, fontSize: 26, fontWeight: 700, color: INK }}>{t}</div>
                    <div style={{ marginTop: 8, fontSize: 19, color: `${INK}A6`, lineHeight: 1.45 }}>{b}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 3, color: `${INK}55` }}>AISINDO 2026</div>
      </AbsoluteFill>
      <HUD scene={12} label="Hasil" base={4800} />
    </AbsoluteFill>
  );
};

/* ---------- penutup ---------- */
const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 22 });
  return (
    <AbsoluteFill>
      <Ground photo="06.jpg" strength={0.1} />
      <Wipe />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ opacity: e }}>
          <Img src={staticFile("logos/ngolab.png")} style={{ height: 104 }} />
        </div>
        <div style={{ marginTop: 16 }}>
          <MaskWords text="Ngolab Get" size={86} />
        </div>
        <div style={{ marginTop: 12, fontSize: 26, color: `${INK}A6`, fontWeight: 300 }}>
          Smart Tag untuk pengalaman bersantap yang seamless
        </div>
        <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 30, opacity: e }}>
          <Img src={staticFile("logos/aisindo.png")} style={{ height: 56 }} />
          <div style={{ width: 1, height: 40, background: `${INK}26` }} />
          <Img src={staticFile("logos/telkom.png")} style={{ height: 50 }} />
        </div>
        <div style={{ marginTop: 22, fontFamily: MONO, fontSize: 11, letterSpacing: 4, color: `${INK}66` }}>
          AISINDO 2026 · TELKOM UNIVERSITY
        </div>
      </AbsoluteFill>
      <HUD scene={13} label="Penutup" base={5229} />
    </AbsoluteFill>
  );
};

/* ---------- timeline ---------- */
type Beat = {
  from: number;
  dur: number;
  device: "phone" | "tablet" | "laptop";
  deviceLabel: string;
  phase: number;
  clip?: string;
  shot?: string;
  kicker: string;
  title: string;
  bullets?: string[];
  side?: "left" | "right";
  photo?: string;
};

const BEATS: Beat[] = [
  { from: 50.0, dur: 10.3, device: "real", deviceLabel: "REKAMAN · PONSEL", phase: 0, clip: "phone-scan.mp4", shot: "p04-home", kicker: "Smart Tag", title: "Satu ketukan, sesi meja aktif", bullets: ["Tanpa instal aplikasi", "Tanpa menunggu pelayan"], photo: "01.jpg" },
  { from: 60.3, dur: 13.9, device: "real", deviceLabel: "REKAMAN · PONSEL", phase: 1, clip: "phone-katalog.mp4", shot: "p01-katalog", kicker: "Katalog", title: "Menu, stok, dan promo dalam satu layar", bullets: ["Stok real-time per menu", "Keranjang, catatan, kode promo"], side: "left", photo: "03.jpg" },
  { from: 74.2, dur: 7.9, device: "phone", deviceLabel: "PONSEL · PELANGGAN", phase: 2, clip: "phone-checkout.mp4", shot: "p02-checkout", kicker: "Checkout", title: "Bayar QRIS, unggah bukti", bullets: ["Pesanan meluncur ke dapur", "Status dipantau dari layar yang sama"], photo: "04.jpg" },
  { from: 82.1, dur: 8.4, device: "real", deviceLabel: "REKAMAN · PONSEL", phase: 1, img: "illus/home-hand.png", kicker: "Loyalitas", title: "Poin, koin, reward, mini game", bullets: ["Poin, promo, riwayat koin, dan mini game dalam satu layar"], side: "left", photo: "09.png" },
  { from: 90.5, dur: 9.1, device: "real", deviceLabel: "REKAMAN · TABLET DAPUR", phase: 3, clip: "tablet-kds.mp4", shot: "a02-kds", kicker: "Dapur · KDS", title: "Antrean dapur real-time", bullets: ["Diproses → siap disajikan → selesai", "Urutan per meja"], photo: "05.jpg" },
  { from: 99.6, dur: 9.1, device: "card", deviceLabel: "KASIR · POS", phase: 4, clip: "tablet-pos.mp4", kicker: "Kasir · POS", title: "Verifikasi bukti, cetak struk", bullets: ["Transaksi tercatat rapi", "Tidak ada bon kertas hilang"], side: "left", photo: "01.jpg" },
  { from: 108.7, dur: 6.2, device: "real", deviceLabel: "REKAMAN · TABLET", phase: 4, clip: "laptop-dashboard.mp4", kicker: "Pengelola", title: "Semua data ke satu tempat", bullets: ["Pesanan hari ini, pendapatan"], photo: "03.jpg" },
  { from: 114.9, dur: 6.2, device: "card", deviceLabel: "PENGELOLA", phase: 4, clip: "laptop-menu.mp4", kicker: "Menu & resep", title: "Resep menghitung stoknya sendiri", bullets: ["Komposisi bahan per menu", "Pemakaian stok tercatat"], side: "left", photo: "04.jpg" },
  { from: 121.1, dur: 6.2, device: "laptop", deviceLabel: "LAPTOP · PENGELOLA", phase: 4, clip: "laptop-stok.mp4", shot: "a05-stok", kicker: "Stok", title: "Berkurang tiap pesanan, kritis ditandai", bullets: ["Tanpa hitung manual"], photo: "02.jpg" },
  { from: 127.3, dur: 6.2, device: "card", deviceLabel: "PENGELOLA", phase: 4, clip: "laptop-tag.mp4", kicker: "Smart Tag & peta", title: "Meja, zona, sampai service point", bullets: ["Peta area: terisi, reservasi, nonaktif"], side: "left", photo: "05.jpg" },
  { from: 133.5, dur: 6.25, device: "card", deviceLabel: "PENGELOLA", phase: 4, clip: "laptop-laporan.mp4", kicker: "Laporan", title: "Penjualan per jam", bullets: ["Dasar keputusan, bukan perkiraan"], photo: "07.jpg" },
];

export const NgolabVideoV3: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: CREAM, fontFamily: FONT }}>
      <Audio src={staticFile("audio/mix.wav")} />

      <Sequence from={0} durationInFrames={f(10)}>
        <Intro />
      </Sequence>

      <Sequence from={f(10)} durationInFrames={f(20)}>
        <Problem />
      </Sequence>

      <Sequence from={f(30)} durationInFrames={f(20)}>
        <Product />
      </Sequence>

      {BEATS.map((b, i) => (
        <Sequence key={i} from={f(b.from)} durationInFrames={f(b.dur)}>
          {b.device === "real" ? (
            <RealScene
              src={b.clip as string}
              img={b.img}
              portrait={b.deviceLabel.includes("PONSEL")}
              kicker={b.kicker}
              title={b.title}
              bullets={b.bullets}
              inset={b.shot}
              scene={i + 4}
              phase={b.phase}
              base={f(b.from)}
              label={b.deviceLabel}
            />
          ) : b.device === "card" ? (
            <CardScene
              kicker={b.kicker}
              title={b.title}
              bullets={b.bullets}
              photo={b.photo}
              scene={i + 4}
              phase={b.phase}
              base={f(b.from)}
              index={b.deviceLabel}
            />
          ) : (
          <Stage
            device={b.device}
            clip={b.clip}
            shot={b.shot}
            kicker={b.kicker}
            title={b.title}
            bullets={b.bullets}
            side={b.side}
            photo={b.photo}
            scene={i + 4}
            phase={b.phase}
            deviceLabel={b.deviceLabel}
            base={f(b.from)}
          />
          )}
        </Sequence>
      ))}

      <Sequence from={f(139.75)} durationInFrames={f(5.25)}>
        <Statement kicker="Satu sumber data" title="Pesanan, stok, dan transaksi ke satu tempat" lines={["Modul konsumen", "Modul pengelola", "Satu basis data"]} photo="03.jpg" scene={9} base={f(139.75)} />
      </Sequence>

      <Sequence from={f(145)} durationInFrames={f(6)}>
        <Statement kicker="Ekosistem" title="Dua modul, satu ekosistem" lines={["Konsumen: tanpa hambatan", "Pengelola: kendali penuh", "Satu data untuk keduanya"]} photo="04.jpg" scene={10} base={f(145)} />
      </Sequence>

      <Sequence from={f(151)} durationInFrames={f(9)}>
        <Statement kicker="Operasional" title="Laporan, promo, dan hak akses dalam satu kendali" lines={["Penjualan per jam", "Promo, poin, reward", "Akses kasir, dapur, admin"]} photo="02.jpg" scene={11} base={f(151)} />
      </Sequence>

      <Sequence from={f(160)} durationInFrames={f(14.3)}>
        <Results />
      </Sequence>

      <Sequence from={f(174.3)} durationInFrames={f(5.7)}>
        <Closing />
      </Sequence>

      <Grain />
    </AbsoluteFill>
  );
};
