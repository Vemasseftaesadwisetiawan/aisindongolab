import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import shots from "./shots.json";

const NAVY = "#0E1626";
const NAVY_2 = "#16233B";
const CREAM = "#F6F4EF";
const ORANGE = "#C4633A";
const MINT = "#8FD3B6";
const MUTED = "#9AA7BC";

const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const has = (name: string) => (shots.available as string[]).includes(name);

/* ---------- latar ---------- */
const Backdrop: React.FC<{ tone?: "dark" | "light" }> = ({ tone = "dark" }) => (
  <AbsoluteFill
    style={{
      background:
        tone === "dark"
          ? `radial-gradient(120% 90% at 18% 8%, ${NAVY_2} 0%, ${NAVY} 55%, #080D18 100%)`
          : `linear-gradient(160deg, ${CREAM} 0%, #EFEBE2 100%)`,
      fontFamily: FONT,
    }}
  />
);

/* ---------- gerak kamera halus ---------- */
const KenBurns: React.FC<{ src: string; from?: number; to?: number; dur: number }> = ({
  src,
  from = 1.0,
  to = 1.07,
  dur,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { extrapolateRight: "clamp" });
  const scale = from + (to - from) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1220" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateY(${-8 * p}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- label kecil di atas judul ---------- */
const Eyebrow: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = ORANGE,
}) => (
  <div
    style={{
      fontSize: 22,
      letterSpacing: 6,
      textTransform: "uppercase",
      fontWeight: 700,
      color,
      marginBottom: 26,
    }}
  >
    {children}
  </div>
);

/* ---------- 1. pembuka ---------- */
const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 45 });
  const fade = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: 110, justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", opacity: fade }}>
          <div style={{ fontSize: 20, letterSpacing: 5, color: MUTED, fontWeight: 600 }}>
            KOMPETISI NASIONAL & PAMERAN TUGAS AKHIR · AISINDO 2026
          </div>
          <div style={{ fontSize: 20, letterSpacing: 3, color: MUTED }}>TELKOM UNIVERSITY</div>
        </div>

        <div style={{ transform: `translateY(${(1 - rise) * 40}px)`, opacity: rise }}>
          <div
            style={{
              fontSize: 150,
              lineHeight: 0.92,
              fontWeight: 800,
              color: CREAM,
              letterSpacing: -4,
            }}
          >
            Ngolab Get
          </div>
          <div style={{ marginTop: 26, height: 4, width: 150, background: ORANGE }} />
          <div style={{ marginTop: 30, fontSize: 42, color: CREAM, fontWeight: 300, letterSpacing: -0.5 }}>
            Transformasi Smart Order F&amp;B berbasis Smart Tag
          </div>
          <div style={{ marginTop: 14, fontSize: 30, color: MUTED, fontWeight: 300 }}>
            Pengalaman bersantap seamless · Percepatan layanan
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", opacity: fade }}>
          <div style={{ fontSize: 22, color: MUTED, lineHeight: 1.6 }}>
            Tim Ngolab Get · Sistem Informasi
            <br />
            D3/D4 Sistem Informasi — Telkom University
          </div>
          <div style={{ display: "flex", gap: 18 }}>
            {["AISINDO", "TELKOM", "NGOLAB"].map((t) => (
              <div
                key={t}
                style={{
                  border: `1px solid ${MUTED}55`,
                  color: MUTED,
                  padding: "12px 20px",
                  fontSize: 16,
                  letterSpacing: 3,
                  fontWeight: 600,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 2. masalah ---------- */
const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    ["01", "Antre dan menunggu", "Pesanan harus melewati pelayan dan kasir sebelum sampai ke dapur."],
    ["02", "Pesanan tertukar", "Catatan lisan dan bon kertas memutus kaitan pesanan dengan mejanya."],
    ["03", "Operasional tanpa data", "Stok, penjualan, dan status meja tidak tercatat di satu tempat."],
  ];
  const idx = Math.min(items.length - 1, Math.floor(frame / (fps * 6.4)));
  const local = frame - idx * fps * 6.4;
  const enter = spring({ frame: local, fps, config: { damping: 200 }, durationInFrames: 24 });
  const [num, title, body] = items[idx];

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: 110, justifyContent: "center" }}>
        <Eyebrow>Masalah di lapangan</Eyebrow>
        <div style={{ display: "flex", gap: 70, alignItems: "flex-start" }}>
          <div style={{ fontSize: 210, fontWeight: 800, color: ORANGE, lineHeight: 0.8, opacity: 0.9 }}>
            {num}
          </div>
          <div style={{ transform: `translateY(${(1 - enter) * 26}px)`, opacity: enter, maxWidth: 1180 }}>
            <div style={{ fontSize: 78, fontWeight: 700, color: CREAM, letterSpacing: -2 }}>{title}</div>
            <div style={{ marginTop: 24, fontSize: 36, color: MUTED, lineHeight: 1.45, fontWeight: 300 }}>
              {body}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 90, display: "flex", gap: 12 }}>
          {items.map((_, i) => (
            <div
              key={i}
              style={{
                height: 5,
                width: i === idx ? 120 : 48,
                background: i === idx ? ORANGE : "#FFFFFF22",
                transition: "none",
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. perkenalan produk ---------- */
const ProductIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 30 });
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ flexDirection: "row", padding: 90, gap: 60, alignItems: "center" }}>
        <div style={{ width: 720, opacity: enter, transform: `translateX(${(1 - enter) * -30}px)` }}>
          <Eyebrow>Solusi</Eyebrow>
          <div style={{ fontSize: 84, fontWeight: 800, color: CREAM, lineHeight: 1.02, letterSpacing: -2 }}>
            Satu Smart Tag
            <br />
            di setiap meja
          </div>
          <div style={{ marginTop: 30, fontSize: 32, color: MUTED, lineHeight: 1.5, fontWeight: 300 }}>
            Pelanggan terhubung ke mejanya, memesan, membayar, dan mengumpulkan poin. Pengelola
            memantau seluruh operasional dari satu dashboard.
          </div>
          <div style={{ marginTop: 44, display: "flex", gap: 14, flexWrap: "wrap" }}>
            {["Tanpa instal aplikasi", "Sesi meja otomatis", "Dua modul, satu data"].map((t) => (
              <div
                key={t}
                style={{
                  border: `1px solid ${ORANGE}77`,
                  color: CREAM,
                  padding: "14px 22px",
                  fontSize: 22,
                  borderRadius: 999,
                  background: "#FFFFFF08",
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
            position: "relative",
            height: 800,
            borderRadius: 18,
            overflow: "hidden",
            border: `1px solid #FFFFFF22`,
            boxShadow: "0 40px 120px #00000088",
          }}
        >
          <KenBurns src="shots/k02-katalog.png" from={1.06} to={1.0} dur={600} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 4. kartu fitur (dipakai bila tangkapan layar belum ada) ---------- */
const FeatureCard: React.FC<{ kicker: string; title: string; lines: string[] }> = ({
  kicker,
  title,
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 22 });
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: 110, justifyContent: "center" }}>
        <div style={{ opacity: 0.5, fontSize: 20, letterSpacing: 6, color: MUTED, fontWeight: 700 }}>
          {kicker}
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 76,
            fontWeight: 800,
            color: CREAM,
            letterSpacing: -2,
            maxWidth: 1400,
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 40, display: "flex", gap: 26, width: "100%" }}>
          {lines.map((l, i) => (
            <div
              key={i}
              style={{
                flex: "1 1 0",
                minWidth: 0,
                background: "#FFFFFF0A",
                border: `1px solid #FFFFFF18`,
                borderRadius: 16,
                padding: "28px 32px",
                fontSize: 28,
                color: CREAM,
                lineHeight: 1.4,
                fontWeight: 300,
              }}
            >
              <span style={{ color: MINT, marginRight: 12 }}>—</span>
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 5. bidikan layar dengan keterangan ---------- */
const Shot: React.FC<{ img: string; caption: string; sub?: string; zoom?: [number, number] }> = ({
  img,
  caption,
  sub,
  zoom = [1.02, 1.1],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  return (
    <AbsoluteFill>
      <KenBurns src={img} from={zoom[0]} to={zoom[1]} dur={260} />
      <AbsoluteFill
        style={{
          background: "linear-gradient(to top, #060B14E6 0%, #060B1400 42%)",
        }}
      />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: 90 }}>
        <div style={{ opacity: enter, transform: `translateY(${(1 - enter) * 18}px)` }}>
          <div style={{ height: 4, width: 64, background: ORANGE, marginBottom: 20 }} />
          <div style={{ fontSize: 46, fontWeight: 700, color: CREAM, letterSpacing: -0.5 }}>{caption}</div>
          {sub ? (
            <div style={{ marginTop: 10, fontSize: 26, color: MUTED, fontWeight: 300 }}>{sub}</div>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 6. hasil ---------- */
const Results: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    ["Alur pemesanan", "Satu ketukan menggantikan panggilan pelayan dan pencatatan manual."],
    ["Ketepatan pesanan", "Pesanan terikat pada meja secara sistem, bukan pada ingatan staf."],
    ["Kendali operasional", "Stok, penjualan, dan status meja terbaca real-time dari satu dashboard."],
  ];
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: 110, justifyContent: "center" }}>
        <Eyebrow>Hasil</Eyebrow>
        <div style={{ fontSize: 72, fontWeight: 800, color: CREAM, letterSpacing: -2, marginBottom: 56 }}>
          Layanan lebih cepat, operasional lebih terkendali
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          {cards.map(([t, b], i) => {
            const e = spring({
              frame: frame - i * 8,
              fps,
              config: { damping: 200 },
              durationInFrames: 24,
            });
            return (
              <div
                key={t}
                style={{
                  flex: 1,
                  background: "#FFFFFF0A",
                  border: `1px solid #FFFFFF1A`,
                  borderRadius: 18,
                  padding: "44px 38px",
                  minHeight: 300,
                  opacity: e,
                  transform: `translateY(${(1 - e) * 26}px)`,
                }}
              >
                <div style={{ fontSize: 26, color: MINT, letterSpacing: 2, fontWeight: 700 }}>
                  0{i + 1}
                </div>
                <div style={{ marginTop: 18, fontSize: 34, fontWeight: 700, color: CREAM }}>{t}</div>
                <div style={{ marginTop: 14, fontSize: 24, color: MUTED, lineHeight: 1.45, fontWeight: 300 }}>
                  {b}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 7. penutup ---------- */
const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: e }}>
        <div style={{ fontSize: 110, fontWeight: 800, color: CREAM, letterSpacing: -3 }}>Ngolab Get</div>
        <div style={{ marginTop: 18, fontSize: 34, color: MUTED, fontWeight: 300 }}>
          Smart Tag untuk pengalaman bersantap yang seamless
        </div>
        <div style={{ marginTop: 60, display: "flex", gap: 22, fontSize: 20, letterSpacing: 4, color: MUTED }}>
          <span>TELKOM UNIVERSITY</span>
          <span style={{ color: ORANGE }}>·</span>
          <span>AISINDO 2026</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- timeline ---------- */
type Beat = {
  from: number; // detik
  dur: number;
  img?: string;
  caption: string;
  sub?: string;
  kicker?: string;
  lines?: string[];
};

const BEATS: Beat[] = [
  { from: 50, dur: 8.5, img: "shots/k02-katalog.png", caption: "Scan Smart Tag — sesi meja aktif", sub: "Katalog terbuka sesuai meja, stok tampil real-time" },
  { from: 58.5, dur: 7.5, img: "shots/k04-checkout.png", caption: "Checkout QRIS dalam satu layar", sub: "Total, voucher, catatan, dan bukti transfer" },
  { from: 66, dur: 7, img: "shots/k06-bukti.png", caption: "Unggah bukti bayar", sub: "Kasir memverifikasi sebelum pesanan diproses" },
  { from: 73, dur: 9, img: "shots/k07b-struk.png", caption: "Struk digital dan status pesanan", sub: "Tercatat rapi — tidak ada bon kertas yang hilang" },
  {
    from: 82, dur: 10, caption: "Pesanan masuk ke pengelola seketika",
    kicker: "Modul pengelola · dashboard",
    lines: ["Pesanan hari ini dan pendapatan", "Notifikasi kasir saat pesanan masuk", "Ringkasan operasional satu layar"],
  },
  {
    from: 92, dur: 10, caption: "Antrean dapur real-time",
    kicker: "KDS · kitchen display",
    lines: ["Diproses → siap disajikan → selesai", "Urutan pesanan per meja", "Tanpa bon kertas di dapur"],
  },
  {
    from: 102, dur: 8, caption: "Kasir menutup transaksi dari POS",
    kicker: "POS · terminal kasir",
    lines: ["Verifikasi bukti pembayaran", "Cetak struk", "Riwayat transaksi tersimpan"],
  },
  {
    from: 110, dur: 10, caption: "Menu dan resep terhubung ke stok",
    kicker: "Menu & resep",
    lines: ["Komposisi bahan tiap menu", "Pemakaian stok dihitung otomatis", "Bukan ditebak dari catatan"],
  },
  {
    from: 120, dur: 10, caption: "Stok berkurang setiap pesanan",
    kicker: "Stok",
    lines: ["Pengurangan otomatis per transaksi", "Bahan menipis ditandai kritis", "Peringatan sebelum kehabisan"],
  },
  {
    from: 130, dur: 10, caption: "Smart Tag per meja, zona, dan service point",
    kicker: "Smart Tag & peta area",
    lines: ["Registrasi tag per meja", "Peta area: terisi, reservasi, nonaktif", "Zona dan service point"],
  },
  {
    from: 140, dur: 5, caption: "Promo, poin, dan reward terkelola",
    kicker: "Loyalitas",
    lines: ["Atur promo dan poin", "Reward untuk pelanggan", "Akses kasir, dapur, admin sesuai peran"],
  },
  {
    from: 151, dur: 9, caption: "Laporan penjualan per jam",
    kicker: "Laporan",
    lines: ["Pendapatan per jam", "Rekap pesanan dan rating", "Dasar keputusan, bukan perkiraan"],
  },
];

export const NgolabVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, fontFamily: FONT }}>
      <Audio src={staticFile("audio/mix.wav")} />

      <Sequence from={0} durationInFrames={f(10)}>
        <Opening />
      </Sequence>

      <Sequence from={f(10)} durationInFrames={f(20)}>
        <Problem />
      </Sequence>

      <Sequence from={f(30)} durationInFrames={f(20)}>
        <ProductIntro />
      </Sequence>

      {BEATS.map((b, i) =>
        b.img && has(b.img.replace("shots/", "").replace(".png", "")) ? (
          <Sequence key={i} from={f(b.from)} durationInFrames={f(b.dur)}>
            <Shot img={b.img} caption={b.caption} sub={b.sub} />
          </Sequence>
        ) : (
          <Sequence key={i} from={f(b.from)} durationInFrames={f(b.dur)}>
            <FeatureCard kicker={b.kicker ?? ""} title={b.caption} lines={b.lines ?? []} />
          </Sequence>
        )
      )}

      <Sequence from={f(145)} durationInFrames={f(6)}>
        <FeatureCard
          kicker="Ekosistem"
          title="Dua modul, satu ekosistem"
          lines={[
            "Konsumen: pengalaman tanpa hambatan",
            "Pengelola: kendali penuh atas operasional",
            "Satu basis data untuk keduanya",
          ]}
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
