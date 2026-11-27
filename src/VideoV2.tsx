import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import shots from "./shots.json";
import footage from "./footage.json";

/* ---------- palet F&B ---------- */
const CREAM = "#F5EFE4";
const CREAM_2 = "#EDE3D3";
const INK = "#17130F";
const INK_2 = "#221C17";
const TERRA = "#C0562B";
const SAFFRON = "#E0A63C";
const GREEN = "#1F5F4B";
const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const hasShot = (n?: string) => !!n && (shots.available as string[]).includes(n);
const hasClip = (n?: string) => !!n && (footage.available as string[]).includes(n);

/* ---------- latar: krem bertekstur + foto makanan samar ---------- */
const WarmBg: React.FC<{ photo?: string; dark?: boolean }> = ({ photo, dark }) => (
  <AbsoluteFill style={{ backgroundColor: dark ? INK : CREAM }}>
    {photo ? (
      <AbsoluteFill>
        <Img
          src={staticFile(`food/${photo}`)}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: dark ? 0.34 : 0.16 }}
        />
        <AbsoluteFill
          style={{
            background: dark
              ? `linear-gradient(105deg, ${INK} 26%, ${INK}D9 58%, ${INK}80 100%)`
              : `linear-gradient(105deg, ${CREAM} 30%, ${CREAM}E6 62%, ${CREAM}99 100%)`,
          }}
        />
      </AbsoluteFill>
    ) : null}
    <AbsoluteFill
      style={{
        backgroundImage: `radial-gradient(circle at 84% 12%, ${TERRA}22 0%, transparent 42%), radial-gradient(circle at 8% 92%, ${SAFFRON}1f 0%, transparent 40%)`,
      }}
    />
  </AbsoluteFill>
);

/* ---------- label segmen ---------- */
const SegmentTag: React.FC<{ n: string; label: string; light?: boolean }> = ({ n, label, light }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <div
      style={{
        fontSize: 15,
        fontWeight: 800,
        letterSpacing: 2,
        color: light ? INK : CREAM,
        background: TERRA,
        padding: "6px 10px",
        borderRadius: 3,
      }}
    >
      {n}
    </div>
    <div
      style={{
        fontSize: 17,
        letterSpacing: 5,
        textTransform: "uppercase",
        fontWeight: 700,
        color: light ? `${INK}99` : `${CREAM}99`,
      }}
    >
      {label}
    </div>
  </div>
);

/* ---------- bingkai perangkat ---------- */
const Phone: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 430 }) => {
  const h = width * 2.06;
  return (
    <div
      style={{
        width,
        height: h,
        borderRadius: width * 0.13,
        background: "#0B0908",
        padding: width * 0.028,
        boxShadow: "0 50px 90px rgba(23,19,15,.42), 0 6px 16px rgba(23,19,15,.28)",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: width * 0.11,
          overflow: "hidden",
          background: "#000",
          position: "relative",
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          top: width * 0.045,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 0.26,
          height: width * 0.055,
          borderRadius: 999,
          background: "#0B0908",
          zIndex: 5,
        }}
      />
    </div>
  );
};

const Tablet: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 660 }) => (
  <div
    style={{
      width,
      height: width * 0.75,
      borderRadius: 26,
      background: "#0B0908",
      padding: 16,
      boxShadow: "0 50px 90px rgba(23,19,15,.42), 0 6px 16px rgba(23,19,15,.28)",
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: 12, overflow: "hidden", background: "#000" }}>
      {children}
    </div>
  </div>
);

const Laptop: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 1040 }) => (
  <div style={{ width, filter: "drop-shadow(0 50px 70px rgba(23,19,15,.38))" }}>
    <div
      style={{
        width: "100%",
        aspectRatio: "16 / 10",
        borderRadius: 18,
        background: "#0B0908",
        padding: 14,
        border: "1px solid #2A241E",
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: 8, overflow: "hidden", background: "#000" }}>
        {children}
      </div>
    </div>
    <div
      style={{
        height: 16,
        marginLeft: "-4.2%",
        width: "108.4%",
        background: "linear-gradient(180deg, #2A241E 0%, #17130F 100%)",
        borderRadius: "0 0 14px 14px",
      }}
    />
  </div>
);

/* ---------- isi perangkat: footage, tangkapan layar, atau kartu ---------- */
const ScreenContent: React.FC<{ clip?: string; shot?: string; label: string; tint?: string }> = ({
  clip,
  shot,
  label,
  tint = TERRA,
}) => {
  if (hasClip(clip)) {
    return (
      <OffthreadVideo
        src={staticFile(`footage/${clip}`)}
        muted
        loop
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  }
  if (hasShot(shot)) {
    return (
      <Img
        src={staticFile(`shots/${shot}.png`)}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  }
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(150deg, ${INK_2} 0%, ${INK} 60%, #000 100%)`,
        justifyContent: "center",
        alignItems: "center",
        padding: 28,
      }}
    >
      <div style={{ width: 54, height: 4, background: tint, marginBottom: 18 }} />
      <div style={{ fontSize: 22, color: CREAM, textAlign: "center", lineHeight: 1.4, fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ marginTop: 14, fontSize: 14, color: `${CREAM}66`, letterSpacing: 3 }}>REKAMAN MENYUSUL</div>
    </AbsoluteFill>
  );
};


/* ---------- rel alur layanan (mengisi bagian bawah frame) ---------- */
const FLOW = ["Smart Tag", "Pesan", "Bayar", "Dapur", "Sajikan"];
const FlowRail: React.FC<{ phase: number; dark?: boolean }> = ({ phase, dark }) => (
  <div style={{ display: "flex", gap: 0, width: "100%", alignItems: "flex-end" }}>
    {FLOW.map((label, i) => {
      const active = i === phase;
      const done = i < phase;
      return (
        <div key={label} style={{ flex: 1, paddingRight: 18 }}>
          <div
            style={{
              height: 3,
              width: "100%",
              background: active ? TERRA : done ? `${TERRA}88` : dark ? `${CREAM}26` : `${INK}1f`,
            }}
          />
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 10 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 1,
                color: active ? TERRA : dark ? `${CREAM}66` : `${INK}55`,
              }}
            >
              0{i + 1}
            </div>
            <div
              style={{
                fontSize: active ? 19 : 17,
                fontWeight: active ? 700 : 500,
                color: active ? (dark ? CREAM : INK) : dark ? `${CREAM}70` : `${INK}66`,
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

/* ---------- panggung: teks + perangkat ---------- */
const Stage: React.FC<{
  device: "phone" | "tablet" | "laptop";
  clip?: string;
  shot?: string;
  kicker: string;
  title: string;
  bullets?: string[];
  side?: "left" | "right";
  photo?: string;
  dark?: boolean;
  index: number;
  phase: number;
  deviceLabel: string;
}> = ({
  device,
  clip,
  shot,
  kicker,
  title,
  bullets = [],
  side = "right",
  photo,
  dark,
  index,
  phase,
  deviceLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 22 });
  const devEnter = spring({ frame: frame - 5, fps, config: { damping: 200 }, durationInFrames: 26 });

  const screen = <ScreenContent clip={clip} shot={shot} label={title} />;
  const deviceEl =
    device === "phone" ? (
      <Phone width={455}>{screen}</Phone>
    ) : device === "tablet" ? (
      <Tablet width={700}>{screen}</Tablet>
    ) : (
      <Laptop width={1060}>{screen}</Laptop>
    );

  return (
    <AbsoluteFill>
      <WarmBg photo={photo} dark={dark} />

      <AbsoluteFill style={{ padding: "56px 96px 46px", justifyContent: "space-between" }}>
        {/* kepala frame: nomor bab + label perangkat */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <SegmentTag n={String(index).padStart(2, "0")} label={kicker} light={!dark} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: `1px solid ${dark ? `${CREAM}2E` : `${INK}22`}`,
              borderRadius: 999,
              padding: "8px 16px",
              fontSize: 13,
              letterSpacing: 3,
              fontWeight: 700,
              color: dark ? `${CREAM}A6` : `${INK}88`,
            }}
          >
            {deviceLabel}
          </div>
        </div>

        {/* isi: teks + perangkat */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: side === "right" ? "row" : "row-reverse",
            alignItems: "center",
            gap: 50,
          }}
        >
          <div style={{ width: 600, flexShrink: 0 }}>
            <div
              style={{
                fontSize: 60,
                lineHeight: 1.05,
                fontWeight: 800,
                letterSpacing: -1.6,
                color: dark ? CREAM : INK,
                opacity: enter,
                transform: `translateY(${(1 - enter) * 22}px)`,
              }}
            >
              {title}
            </div>
            {bullets.length ? (
              <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
                {bullets.map((b, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 14,
                      alignItems: "flex-start",
                      fontSize: 24,
                      lineHeight: 1.35,
                      color: dark ? `${CREAM}D9` : `${INK}B0`,
                      opacity: interpolate(frame, [8 + i * 7, 24 + i * 7], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <div style={{ width: 16, height: 2, background: TERRA, marginTop: 14, flexShrink: 0 }} />
                    <div>{b}</div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              opacity: devEnter,
              transform: `translateY(${(1 - devEnter) * 40}px) scale(${0.97 + 0.03 * devEnter})`,
              position: "relative",
            }}
          >
            {photo ? (
              <div
                style={{
                  position: "absolute",
                  width: device === "phone" ? 300 : 420,
                  height: device === "phone" ? 380 : 300,
                  borderRadius: 20,
                  overflow: "hidden",
                  transform: `translate(${side === "right" ? -170 : 170}px, -70px) rotate(${side === "right" ? -7 : 7}deg)`,
                  boxShadow: "0 30px 70px rgba(23,19,15,.28)",
                  border: `6px solid ${CREAM}`,
                  opacity: 0.95,
                }}
              >
                <Img
                  src={staticFile(`food/${photo}`)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ) : null}
            <div style={{ position: "relative", zIndex: 2 }}>{deviceEl}</div>
          </div>
        </div>

        {/* rel alur layanan */}
        <FlowRail phase={phase} dark={dark} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 1. pembuka dengan tiga logo ---------- */
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (d: number) => spring({ frame: frame - d, fps, config: { damping: 200 }, durationInFrames: 30 });
  const fadeOut = interpolate(frame, [260, 299], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <AbsoluteFill style={{ background: `linear-gradient(160deg, #FFFFFF 0%, ${CREAM} 55%, ${CREAM_2} 100%)` }} />
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(circle at 50% 118%, ${TERRA}1f 0%, transparent 55%)`,
        }}
      />
      <AbsoluteFill style={{ padding: "64px 96px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", opacity: s(0) }}>
          <div style={{ fontSize: 16, letterSpacing: 5, fontWeight: 700, color: `${INK}88` }}>
            KOMPETISI NASIONAL &amp; PAMERAN TUGAS AKHIR
          </div>
          <div style={{ fontSize: 16, letterSpacing: 5, fontWeight: 700, color: `${INK}88` }}>AISINDO 2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Img
            src={staticFile("logos/ngolab.png")}
            style={{
              width: 300,
              opacity: s(6),
              transform: `translateY(${(1 - s(6)) * 26}px) scale(${0.92 + 0.08 * s(6)})`,
            }}
          />
          <div
            style={{
              marginTop: 8,
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: -3,
              color: INK,
              opacity: s(16),
              transform: `translateY(${(1 - s(16)) * 20}px)`,
            }}
          >
            Ngolab Get
          </div>
          <div style={{ marginTop: 10, height: 3, width: 120, background: TERRA, opacity: s(22) }} />
          <div style={{ marginTop: 22, fontSize: 30, color: `${INK}CC`, fontWeight: 400, opacity: s(26) }}>
            Transformasi Smart Order F&amp;B berbasis Smart Tag
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ opacity: s(34) }}>
            <div style={{ fontSize: 20, color: `${INK}99`, lineHeight: 1.6 }}>
              Tim Ngolab Get · Sistem Informasi
              <br />
              Telkom University
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 42, opacity: s(40) }}>
            <Img src={staticFile("logos/aisindo.png")} style={{ height: 74 }} />
            <div style={{ width: 1, height: 52, background: `${INK}22` }} />
            <Img src={staticFile("logos/telkom.png")} style={{ height: 68 }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 2. masalah: foto makanan + tiga poin ---------- */
const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items: [string, string, string, string][] = [
    ["01", "Antre dan menunggu", "Pesanan melewati pelayan dan kasir sebelum sampai ke dapur.", "01.jpg"],
    ["02", "Pesanan tertukar", "Catatan lisan dan bon kertas memutus kaitan pesanan dengan mejanya.", "03.jpg"],
    ["03", "Tanpa data operasional", "Stok, penjualan, dan status meja tidak tercatat di satu tempat.", "05.jpg"],
  ];
  const per = 6.6;
  const idx = Math.min(items.length - 1, Math.floor(frame / (fps * per)));
  const local = frame - idx * fps * per;
  const e = spring({ frame: local, fps, config: { damping: 200 }, durationInFrames: 22 });
  const [num, title, body, photo] = items[idx];

  return (
    <AbsoluteFill>
      <WarmBg photo={photo} dark />
      <AbsoluteFill style={{ padding: "80px 96px", justifyContent: "space-between" }}>
        <SegmentTag n="01" label="Masalah di lapangan" />
        <div style={{ display: "flex", alignItems: "flex-end", gap: 56, opacity: e }}>
          <div style={{ fontSize: 190, fontWeight: 800, color: TERRA, lineHeight: 0.78, letterSpacing: -8 }}>
            {num}
          </div>
          <div style={{ maxWidth: 1060, transform: `translateY(${(1 - e) * 24}px)` }}>
            <div style={{ fontSize: 76, fontWeight: 800, color: CREAM, letterSpacing: -2, lineHeight: 1.05 }}>
              {title}
            </div>
            <div style={{ marginTop: 20, fontSize: 32, color: `${CREAM}C9`, lineHeight: 1.45, fontWeight: 300 }}>
              {body}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {items.map((_, i) => (
            <div
              key={i}
              style={{
                height: 4,
                width: i === idx ? 110 : 40,
                background: i === idx ? TERRA : `${CREAM}33`,
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. perkenalan produk ---------- */
const Product: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 26 });
  return (
    <AbsoluteFill>
      <WarmBg photo="04.jpg" dark={false} />
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "70px 96px", gap: 40 }}>
        <div style={{ width: 640 }}>
          <SegmentTag n="02" label="Solusi" light />
          <div
            style={{
              marginTop: 24,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: -2,
              color: INK,
              opacity: e,
            }}
          >
            Satu Smart Tag
            <br />
            di setiap meja
          </div>
          <div style={{ marginTop: 24, fontSize: 27, color: `${INK}B3`, lineHeight: 1.5, fontWeight: 300 }}>
            Pelanggan terhubung ke mejanya, memesan, membayar, dan mengumpulkan poin. Pengelola memantau
            seluruh operasional dari satu dashboard.
          </div>
          <div style={{ marginTop: 34, display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["Tanpa instal aplikasi", "Sesi meja otomatis", "Dua modul, satu data"].map((t) => (
              <div
                key={t}
                style={{
                  border: `1px solid ${TERRA}66`,
                  color: INK,
                  padding: "12px 18px",
                  fontSize: 19,
                  borderRadius: 999,
                  background: "#FFFFFFAA",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            opacity: interpolate(frame, [10, 34], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${(1 - e) * 30}px)`,
          }}
        >
          <Phone width={400}>
            <ScreenContent clip="phone-katalog.mp4" shot="k02-katalog" label="Katalog sesuai meja" />
          </Phone>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 4. kartu jeda (satu data / dua modul) ---------- */
const Statement: React.FC<{ kicker: string; title: string; lines: string[]; photo: string; index: number }> = ({
  kicker,
  title,
  lines,
  photo,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  return (
    <AbsoluteFill>
      <WarmBg photo={photo} dark />
      <AbsoluteFill style={{ padding: "80px 96px", justifyContent: "center" }}>
        <SegmentTag n={String(index).padStart(2, "0")} label={kicker} />
        <div
          style={{
            marginTop: 26,
            fontSize: 82,
            fontWeight: 800,
            color: CREAM,
            letterSpacing: -2,
            maxWidth: 1400,
            lineHeight: 1.03,
            opacity: e,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 36, display: "flex", gap: 20 }}>
          {lines.map((l, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                borderTop: `2px solid ${TERRA}`,
                paddingTop: 18,
                fontSize: 25,
                color: `${CREAM}CC`,
                lineHeight: 1.4,
                fontWeight: 300,
                opacity: interpolate(frame, [12 + i * 6, 30 + i * 6], [0, 1], { extrapolateRight: "clamp" }),
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 5. hasil ---------- */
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
      <AbsoluteFill style={{ background: `linear-gradient(160deg, ${INK} 0%, #0A0806 100%)` }} />
      <AbsoluteFill style={{ padding: "72px 96px", justifyContent: "center" }}>
        <SegmentTag n="05" label="Hasil" />
        <div style={{ marginTop: 20, fontSize: 64, fontWeight: 800, color: CREAM, letterSpacing: -1.6, lineHeight: 1.06 }}>
          Layanan lebih cepat,
          <br />
          operasional lebih terkendali
        </div>
        <div style={{ marginTop: 42, display: "flex", gap: 22 }}>
          {cards.map(([t, b, ph], i) => {
            const e = spring({ frame: frame - i * 8, fps, config: { damping: 200 }, durationInFrames: 24 });
            return (
              <div
                key={t}
                style={{
                  flex: 1,
                  background: "#FFFFFF08",
                  border: `1px solid ${CREAM}1A`,
                  borderRadius: 14,
                  overflow: "hidden",
                  opacity: e,
                  transform: `translateY(${(1 - e) * 24}px)`,
                }}
              >
                <Img src={staticFile(`food/${ph}`)} style={{ width: "100%", height: 150, objectFit: "cover" }} />
                <div style={{ padding: "22px 24px 26px" }}>
                  <div style={{ fontSize: 15, color: SAFFRON, letterSpacing: 3, fontWeight: 800 }}>
                    0{i + 1}
                  </div>
                  <div style={{ marginTop: 10, fontSize: 28, fontWeight: 700, color: CREAM }}>{t}</div>
                  <div style={{ marginTop: 10, fontSize: 20, color: `${CREAM}A6`, lineHeight: 1.45, fontWeight: 300 }}>
                    {b}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 6. penutup ---------- */
const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(160deg, #FFFFFF 0%, ${CREAM} 60%, ${CREAM_2} 100%)` }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: e }}>
        <Img src={staticFile("logos/ngolab.png")} style={{ height: 120 }} />
        <div style={{ marginTop: 18, fontSize: 74, fontWeight: 800, color: INK, letterSpacing: -2 }}>Ngolab Get</div>
        <div style={{ marginTop: 10, fontSize: 28, color: `${INK}B3`, fontWeight: 300 }}>
          Smart Tag untuk pengalaman bersantap yang seamless
        </div>
        <div style={{ marginTop: 46, display: "flex", alignItems: "center", gap: 34 }}>
          <Img src={staticFile("logos/aisindo.png")} style={{ height: 62 }} />
          <div style={{ width: 1, height: 44, background: `${INK}22` }} />
          <Img src={staticFile("logos/telkom.png")} style={{ height: 56 }} />
        </div>
        <div style={{ marginTop: 24, fontSize: 15, letterSpacing: 4, color: `${INK}77`, fontWeight: 700 }}>
          AISINDO 2026 · TELKOM UNIVERSITY
        </div>
      </AbsoluteFill>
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
  dark?: boolean;
};

const BEATS: Beat[] = [
  { from: 50.0, dur: 10.3, device: "phone", deviceLabel: "PONSEL · PELANGGAN", phase: 0, clip: "phone-scan.mp4", shot: "p01-katalog", kicker: "Smart Tag", title: "Satu ketukan, sesi meja aktif", bullets: ["Tanpa instal aplikasi", "Tanpa menunggu pelayan"], photo: "01.jpg", dark: true },
  { from: 60.3, dur: 13.9, device: "phone", deviceLabel: "PONSEL · PELANGGAN", phase: 1, clip: "phone-katalog.mp4", shot: "p01-katalog", kicker: "Katalog", title: "Menu, stok, dan promo dalam satu layar", bullets: ["Stok real-time per menu", "Keranjang, catatan, kode promo"], side: "left", photo: "03.jpg", dark: false },
  { from: 74.2, dur: 7.9, device: "phone", deviceLabel: "PONSEL · PELANGGAN", phase: 2, clip: "phone-checkout.mp4", shot: "p02-checkout", kicker: "Checkout", title: "Bayar QRIS, unggah bukti", bullets: ["Pesanan meluncur ke dapur", "Status dipantau dari layar yang sama"], photo: "04.jpg", dark: true },
  { from: 82.1, dur: 8.4, device: "phone", deviceLabel: "PONSEL · PELANGGAN", phase: 1, clip: "phone-loyalty.mp4", shot: "p03-struk", kicker: "Loyalitas", title: "Poin, koin, reward, mini game", bullets: ["Melekat pada transaksi yang sama"], side: "left", photo: "06.jpg", dark: false },
  { from: 90.5, dur: 9.1, device: "tablet", deviceLabel: "TABLET · DAPUR", phase: 3, clip: "tablet-kds.mp4", kicker: "Dapur · KDS", title: "Antrean dapur real-time", bullets: ["Diproses → siap disajikan → selesai", "Urutan per meja"], photo: "05.jpg", dark: true },
  { from: 99.6, dur: 9.1, device: "tablet", deviceLabel: "TABLET · KASIR", phase: 4, clip: "tablet-pos.mp4", kicker: "Kasir · POS", title: "Verifikasi bukti, cetak struk", bullets: ["Transaksi tercatat rapi", "Tidak ada bon kertas hilang"], side: "left", photo: "01.jpg", dark: false },
  { from: 108.7, dur: 6.2, device: "laptop", deviceLabel: "LAPTOP · PENGELOLA", phase: 4, clip: "laptop-dashboard.mp4", shot: "p01-katalog", kicker: "Pengelola", title: "Semua data ke satu tempat", bullets: ["Pesanan hari ini, pendapatan"], photo: "03.jpg", dark: true },
  { from: 114.9, dur: 6.2, device: "laptop", deviceLabel: "LAPTOP · PENGELOLA", phase: 4, clip: "laptop-menu.mp4", kicker: "Menu & resep", title: "Resep menghitung stoknya sendiri", bullets: ["Komposisi bahan per menu", "Pemakaian stok tercatat"], side: "left", photo: "04.jpg", dark: false },
  { from: 121.1, dur: 6.2, device: "laptop", deviceLabel: "LAPTOP · PENGELOLA", phase: 4, clip: "laptop-stok.mp4", kicker: "Stok", title: "Berkurang tiap pesanan, kritis ditandai", bullets: ["Tanpa hitung manual"], photo: "02.jpg", dark: true },
  { from: 127.3, dur: 6.2, device: "laptop", deviceLabel: "LAPTOP · PENGELOLA", phase: 4, clip: "laptop-tag.mp4", kicker: "Smart Tag & peta", title: "Meja, zona, sampai service point", bullets: ["Peta area: terisi, reservasi, nonaktif"], side: "left", photo: "05.jpg", dark: false },
  { from: 133.5, dur: 6.25, device: "laptop", deviceLabel: "LAPTOP · PENGELOLA", phase: 4, clip: "laptop-laporan.mp4", kicker: "Laporan", title: "Penjualan per jam", bullets: ["Dasar keputusan, bukan perkiraan"], photo: "07.jpg", dark: true },
];

export const NgolabVideoV2: React.FC = () => {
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
          <Stage
            device={b.device}
            clip={b.clip}
            shot={b.shot}
            kicker={b.kicker}
            title={b.title}
            bullets={b.bullets}
            side={b.side}
            photo={b.photo}
            dark={b.dark}
            index={i + 3}
            phase={b.phase}
            deviceLabel={b.deviceLabel}
          />
        </Sequence>
      ))}

      <Sequence from={f(139.75)} durationInFrames={f(5.25)}>
        <Statement
          kicker="Satu sumber data"
          title="Pesanan, stok, dan transaksi mengalir ke satu tempat"
          lines={["Modul konsumen", "Modul pengelola", "Satu basis data"]}
          photo="03.jpg"
          index={6}
        />
      </Sequence>

      <Sequence from={f(145)} durationInFrames={f(6)}>
        <Statement
          kicker="Ekosistem"
          title="Dua modul, satu ekosistem"
          lines={["Konsumen: pengalaman tanpa hambatan", "Pengelola: kendali penuh", "Satu data untuk keduanya"]}
          photo="04.jpg"
          index={7}
        />
      </Sequence>

      <Sequence from={f(151)} durationInFrames={f(9)}>
        <Statement
          kicker="Operasional"
          title="Laporan, promo, dan hak akses dalam satu kendali"
          lines={["Penjualan per jam", "Promo, poin, reward", "Akses kasir, dapur, admin"]}
          photo="02.jpg"
          index={8}
        />
      </Sequence>

      <Sequence from={f(160)} durationInFrames={f(14.3)}>
        <Results />
      </Sequence>

      <Sequence from={f(174.3)} durationInFrames={f(5.7)}>
        <Closing />
      </Sequence>
    </AbsoluteFill>
  );
};
