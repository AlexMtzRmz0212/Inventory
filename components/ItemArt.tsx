import type { ReactNode } from "react";
import type { ArtKind, ArtSpec } from "@/lib/item-art";
import { isPale, mix } from "@/lib/scene";

/** Every drawing fits a 48 x 48 box. */
const BOX = 48;
const OUTLINE = "#0a1a2a";
const GOLD = "#e8c547";
const RED = "#e0584d";

interface Paint {
  fill: string;
  shade: string;
  light: string;
  /** The fill is so light that details drawn in `light` would not show; use `shade` for them. */
  pale: boolean;
  spec: ArtSpec;
}

/** A thick line with the same dark outline as the filled shapes. */
function Rod({ d, w = 4, color }: { d: string; w?: number; color: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={OUTLINE} strokeWidth={w + 2.4} />
      <path d={d} fill="none" stroke={color} strokeWidth={w} />
    </>
  );
}

// Body shapes shared by the shirt family.
const TEE = "M16 6 6 12l4 10 5-2v22h18V20l5 2 4-10-10-6q-8 6-16 0Z";
const LONG = "M17 6 8 10 4 36l6 1 5-17v22h18V20l5 17 6-1-4-26-9-4q-7 6-14 0Z";

/** A polo's knit collar and short placket: low, flat flaps in a darker tone. */
function PoloTop({ shade, light }: Pick<Paint, "shade" | "light">) {
  return (
    <>
      <path d="M15 5.5 24 11v6l-6.5-3.5Z" fill={shade} />
      <path d="M33 5.5 24 11v6l6.5-3.5Z" fill={shade} />
      <rect x="22.4" y="11" width="3.2" height="15" rx="1" fill={light} stroke="none" />
      <circle cx="24" cy="15.5" r="1" fill={shade} stroke="none" />
      <circle cx="24" cy="21.5" r="1" fill={shade} stroke="none" />
    </>
  );
}

/** A dress shirt's sharp pointed collar, full button line and chest pocket. */
function DressTop({ shade, light }: Pick<Paint, "shade" | "light">) {
  return (
    <>
      <path d="M14 4.5 24 13l-3.5 8L11 11Z" fill={light} />
      <path d="M34 4.5 24 13l3.5 8L37 11Z" fill={light} />
      <path d="M24 21v21" fill="none" stroke={shade} strokeWidth="1.2" />
      {[27, 33, 39].map((y) => (
        <circle key={y} cx="24" cy={y} r="1.1" fill={shade} stroke="none" />
      ))}
      <rect x="28" y="25" width="6" height="6" rx="0.8" fill="none" stroke={shade} strokeWidth="1.1" />
    </>
  );
}

/** A coat's body: longer than LONG, down to the knee. */
const COAT = "M17 5 8 9 4 34l6 1 5-13v23h18V22l5 13 6-1-4-25-9-4q-7 6-14 0Z";

/** A hood around the neck, seen from the front: its outer shape, the dark opening, and the fold where it meets the shoulders. */
function Hood({ fill, shade }: Pick<Paint, "fill" | "shade">) {
  return (
    <>
      <path d="M14.500 8.500Q12.500 1.500 24 1.500Q35.500 1.500 33.500 8.500Q31.500 14 24 14.500Q16.500 14 14.500 8.500Z" fill={fill} />
      <path d="M19 8.500Q24 14 29 8.500Q28.500 4.500 24 4.500Q19.500 4.500 19 8.500Z" fill={shade} stroke="none" />
    </>
  );
}

/** A zipper from `top` to `bottom` down the middle: closed with a pull tab, or open with the lining showing between the teeth. */
function Zip({ fill, shade, light, pale, spec, top, bottom }: Pick<Paint, "fill" | "shade" | "light" | "pale" | "spec"> & { top: number; bottom: number }) {
  const teeth = pale ? shade : light;
  if (spec.open) {
    // The opening widens toward the hem, over a darker lining.
    return (
      <>
        <path d={`M19.500 ${top - 1}Q24 ${top + 3} 28.500 ${top - 1}L32 ${bottom}H16Z`} fill={mix(fill, "#0a1a2a", 0.7)} />
        <path d={`M19.500 ${top - 1}L16 ${bottom}M28.500 ${top - 1}L32 ${bottom}`} fill="none" stroke={OUTLINE} strokeWidth="1.400" />
        <path d={`M19.100 ${top + 2}L16.800 ${bottom - 1}M28.900 ${top + 2}L31.200 ${bottom - 1}`} fill="none" stroke={teeth} strokeWidth="1.100" strokeDasharray="1 1.200" />
      </>
    );
  }
  return (
    <>
      <path d={`M24 ${top + 2}V${bottom}`} fill="none" stroke={shade} strokeWidth="1.800" />
      <path d={`M24 ${top + 2}V${bottom}`} fill="none" stroke={teeth} strokeWidth="1" strokeDasharray="1 1.200" />
      <rect x="22.600" y={top + 1} width="2.800" height="4.500" rx="1" fill={light} stroke={shade} strokeWidth="0.800" />
    </>
  );
}

/** A 3-pin to 2-pin socket adapter: two flat prongs on one side, three holes in its face. Drawn at 0..33 by 2..26. */
function Adapter({ fill }: { fill: string }) {
  return (
    <>
      <g strokeWidth="1.2">
        <rect x="0" y="5" width="10" height="3" rx="0.6" fill="#c8ccd2" />
        <rect x="0" y="19.5" width="10" height="3" rx="0.6" fill="#c8ccd2" />
      </g>
      <rect x="9" y="2" width="24" height="24" rx="4" fill={fill} />
      <rect x="16" y="6" width="15" height="16" rx="2" fill={mix(fill, "#0a1a2a", 0.14)} stroke="none" />
      <rect x="19" y="9" width="2" height="6" fill={OUTLINE} stroke="none" />
      <rect x="26" y="9" width="2" height="6" fill={OUTLINE} stroke="none" />
      <circle cx="24.500" cy="19" r="1.500" fill={OUTLINE} stroke="none" />
    </>
  );
}

/** A dock for a hard drive: a low block with a slot on top and a small light. Drawn at 0..38 by 8..24. */
function Dock({ fill }: { fill: string }) {
  return (
    <>
      <rect x="0" y="8" width="38" height="16" rx="4" fill={fill} />
      <rect x="5" y="11" width="28" height="4" rx="1.500" fill={OUTLINE} stroke="none" />
      <circle cx="33" cy="19.500" r="1.300" fill="#7fc4ff" stroke="none" />
    </>
  );
}

/** A D-shaped metal carabiner with its gate on the right. Fills the 48 box. */
function Carabiner({ metal, gate }: { metal: string; gate: string }) {
  const d = "M14 6H27Q36 6 36 15V30Q36 42 25 42H18Q10 42 10 34V10Q10 6 14 6Z";
  return (
    <>
      <path d={d} fill="none" strokeWidth="6.900" />
      <path d={d} fill="none" stroke={metal} strokeWidth="4.500" />
      <rect x="33.800" y="15" width="4.400" height="14" rx="1.600" fill={gate} strokeWidth="1.200" />
    </>
  );
}

const DRAW: Record<ArtKind, (p: Paint) => ReactNode> = {
  // A T-shirt, with horizontal stripes in its second color when it has them.
  tee: ({ fill, shade, spec }) => (
    <>
      <path d={TEE} fill={fill} />
      {spec.pattern === "pocket" && <path d="M26 18h6v7l-3 2-3-2Z" fill={shade} strokeWidth="1.2" />}
      {spec.pattern === "hoops" && (
        <>
          <path d="M6.8 14h34.4l-1.6 4H8.4ZM15 23h18v4H15ZM15 32h18v4H15Z" fill={spec.accent ?? shade} stroke="none" />
          <path d={TEE} fill="none" />
        </>
      )}
    </>
  ),
  // A sleeveless shirt: thin shoulders and a deep neckline.
  tank: ({ fill, shade }) => (
    <>
      <path d="M15 5h5q0 9 4 9t4-9h5q0 11 4 15v22H11V20q4-4 4-15Z" fill={fill} />
      <path d="M12 38h24" fill="none" stroke={shade} strokeWidth="1.4" />
    </>
  ),
  // Boxer shorts: a waistband, the front seam and short legs.
  boxers: ({ fill, shade, light }) => (
    <>
      <path d="M10 11h28l3 25H27l-3-10-3 10H7Z" fill={fill} />
      <path d="M10 11h28l.7 6H9.3Z" fill={shade} />
      <path d="M12 14h24M19 17q0 8 5 9 5-1 5-9" fill="none" stroke={light} strokeWidth="1.3" />
    </>
  ),
  // A folded towel with its two woven lines, or white figures printed on it. A small one takes less of the box.
  towel: ({ fill, shade, spec }) =>
    spec.pattern === "small" ? (
      <>
        <rect x="12" y="20" width="24" height="19" rx="4" fill={fill} />
        <path d="M13 26h22" fill="none" strokeWidth="1.5" />
        <path d="M14 33h20" fill="none" stroke={shade} strokeWidth="1.4" />
      </>
    ) : (
      <>
        <rect x="6" y="12" width="36" height="28" rx="5" fill={fill} />
        <path d="M7 21h34" fill="none" strokeWidth="1.6" />
        {spec.pattern === "figures" ? (
          <g fill={spec.accent ?? "#ffffff"} stroke="none">
            <circle cx="14" cy="29" r="3" />
            <path d="M24 24l3 5h-6ZM33 26h5v5h-5ZM19 33h5v3h-5Z" />
            <circle cx="30" cy="35" r="2" />
          </g>
        ) : (
          <path d="M8 31h32M8 35h32" fill="none" stroke={shade} strokeWidth="1.4" />
        )}
      </>
    ),
  // A winter glove: a white fur cuff, a ribbed wool one, or the padded snow glove with its strap.
  winterGlove: ({ fill, shade, light, spec }) =>
    spec.pattern === "snow" ? (
      <>
        <path d="M13 36V14q0-5 5-5v-1q0-5 6-5t6 5v2q5-1 5 4v9l4-3q4-1 4 3l-7 12v1Z" fill={fill} />
        <path d="M11 36h27v8H11Z" fill={shade} />
        <path d="M14 40h21" fill="none" stroke={RED} strokeWidth="2.4" />
        <path d="M20 12v10M28 12v10M15 27h19" fill="none" stroke={light} strokeWidth="1.3" />
      </>
    ) : (
      <>
        <path d="M14 36V12q0-3 3-3t3 3v-5q0-3 3-3t3 3v2q0-3 3-3t3 3v6q0-2 2.5-2t2.5 3v7l5-4q3-2 4 1t-4 9l-6 7Z" fill={fill} />
        {spec.pattern === "fur" ? (
          <>
            <path d="M12 35h23v9H12Z" fill="#ffffff" />
            <path d="M15 38v3M20 38v3M25 38v3M30 38v3" fill="none" stroke="#b9c4cf" strokeWidth="1.3" />
          </>
        ) : (
          <>
            <path d="M13 34h21v10H13Z" fill={fill} />
            <path d="M17 36v7M21 36v7M25 36v7M29 36v7" fill="none" stroke={light} strokeWidth="1.3" />
          </>
        )}
      </>
    ),
  // A balaclava: a hood down to the shoulders with one opening for the eyes.
  balaclava: ({ fill, light }) => (
    <>
      <path d="M24 4q15 0 15 18 0 10-4 14l5 8H8l5-8q-4-4-4-14Q9 4 24 4Z" fill={fill} />
      <rect x="13" y="16" width="22" height="10" rx="5" fill="#d8a981" />
      <circle cx="19" cy="21" r="1.6" fill={OUTLINE} stroke="none" />
      <circle cx="29" cy="21" r="1.6" fill={OUTLINE} stroke="none" />
      <path d="M14 36q10 4 20 0" fill="none" stroke={light} strokeWidth="1.3" />
    </>
  ),
  // A clear zip bag with two little cloths inside.
  cloths: () => (
    <>
      <rect x="9" y="9" width="30" height="33" rx="4" fill="#dfe9f2" />
      <path d="M9 16h30" fill="none" strokeWidth="1.6" />
      <path d="M20 12.5h8" fill="none" stroke="#3f7fe0" />
      <rect x="13" y="21" width="17" height="15" rx="2" fill="#7fc4ff" strokeWidth="1.5" />
      <rect x="18" y="24" width="17" height="14" rx="2" fill="#9aa7b5" strokeWidth="1.5" />
    </>
  ),
  // A baseball: two curved seams with their red stitches.
  baseball: () => (
    <>
      <circle cx="24" cy="24" r="17" fill="#eef2f5" />
      <path d="M13 11q9 13 0 26M35 11q-9 13 0 26" fill="none" stroke={RED} strokeWidth="1.4" />
      <path d="M13.5 15l4-1M16 20l4.5-.5M16.5 25h4.5M16 30l4.5.8M13.5 34l4 1.2M34.5 15l-4-1M32 20l-4.5-.5M31.5 25H27M32 30l-4.5.8M34.5 34l-4 1.2" fill="none" stroke={RED} strokeWidth="1.3" />
    </>
  ),
  // A laptop holder: a tilted tray with a lip, on two legs and a base.
  laptopstand: () => (
    <>
      <path d="M6 40h36v4H6Z" fill="#9aa7b5" />
      <path d="M13 40l9-17h6l9 17h-6l-6-11-6 11Z" fill="#6b7683" />
      <path d="M5 24 41 10l2 5L7 29Z" fill="#c8ccd2" />
      <path d="M5 24l-1-5 4-1.5 1 5Z" fill="#c8ccd2" />
    </>
  ),
  // A pop-up mesh hamper: a tapered basket with a sprung rim and two loops.
  hamper: ({ fill, shade, light }) => (
    <g transform="translate(0 -3)">
      <path d="M8 15h32l-4 30H12Z" fill={fill} />
      <path d="M12 19l22 24M20 17l16 17M9 25l16 19M36 19 14 43M28 17 11 35M39 25 23 44" fill="none" stroke={light} strokeWidth="0.7" />
      <ellipse cx="24" cy="15" rx="16" ry="3" fill={shade} strokeWidth="4" />
      <ellipse cx="24" cy="15" rx="16" ry="3" fill="none" stroke={light} strokeWidth="2" />
      <path d="M8 15q-6 2-1 8M40 15q6 2 1 8" fill="none" />
    </g>
  ),
  // A degree in its cover: a gold frame, two lines of text and a seal with ribbons.
  degree: ({ fill, light }) => (
    <>
      <rect x="6" y="9" width="36" height="30" rx="3" fill={fill} />
      <rect x="10" y="13" width="28" height="22" rx="1" fill="none" stroke={GOLD} strokeWidth="1.2" />
      <path d="M15 19h18M18 23h12" fill="none" stroke={light} strokeWidth="1.6" />
      <path d="M22 31l-2 9 4-3 4 3-2-9Z" fill={GOLD} strokeWidth="1.2" />
      <circle cx="24" cy="30" r="4" fill={GOLD} strokeWidth="1.4" />
    </>
  ),
  // A closed envelope seen from the back, with a maple leaf on Canadian papers.
  envelope: ({ fill, shade, spec }) => (
    <>
      <rect x="5" y="11" width="38" height="28" rx="2" fill={fill} />
      <path d="M5 39l14-15M43 39 29 24" fill="none" stroke={shade} strokeWidth="1.2" />
      <path d="M5 12l19 15 19-15" fill={mix(fill, "#ffffff", 0.2)} strokeWidth="1.8" />
      {spec.pattern === "maple" && <path d="M36 28l1 3 2-1-1 3 2 1-3 2v2h-2v-2l-3-2 2-1-1-3 2 1Z" fill={RED} stroke="none" />}
    </>
  ),
  teeLong: ({ fill, shade, light, spec }) => (
    <>
      <path d={LONG} fill={fill} />
      {spec.pattern === "pocket" && <path d="M26 17h6v7l-3 2-3-2Z" fill={light} strokeWidth="1.2" />}
      <path d="M5 31l6 1.5M43 31l-6 1.5" fill="none" stroke={shade} />
    </>
  ),
  polo: (p) => (
    <>
      <path d={TEE} fill={p.fill} />
      {/* Ribbed cuffs on the sleeves. */}
      <path d="M7.6 13.5 11.4 22.3M40.4 13.5 36.6 22.3" fill="none" stroke={p.shade} strokeWidth="3.2" />
      <PoloTop {...p} />
    </>
  ),
  poloLong: (p) => (
    <>
      <path d={LONG} fill={p.fill} />
      <path d="M4.4 33.5 10.6 34.6M43.6 33.5 37.4 34.6" fill="none" stroke={p.shade} strokeWidth="3.4" />
      <PoloTop {...p} />
    </>
  ),
  dress: (p) => (
    <>
      <path d={TEE} fill={p.fill} />
      <DressTop {...p} />
    </>
  ),
  dressLong: (p) => (
    <>
      <path d={LONG} fill={p.fill} />
      <path d="M4.6 30.5l6.4 1.4M43.4 30.5l-6.4 1.4" fill="none" stroke={p.shade} strokeWidth="1.6" />
      <circle cx="8" cy="34" r="1" fill={p.shade} stroke="none" />
      <circle cx="40" cy="34" r="1" fill={p.shade} stroke="none" />
      <DressTop {...p} />
    </>
  ),
  sweater: ({ fill, shade }) => (
    <>
      <path d={LONG} fill={fill} />
      <path d="M17 6q7 8 14 0" fill="none" stroke={shade} strokeWidth="2" />
      <path d="M15 39h18M5 31l6 1.5M43 31l-6 1.5" fill="none" stroke={shade} />
    </>
  ),
  jersey: ({ fill, light }) => (
    <>
      <path d={TEE} fill={fill} />
      <path d="M16 6l8 9 8-9" fill="none" stroke={light} strokeWidth="2" />
      <path d="M7.4 15l5 2.2M40.6 15l-5 2.2" fill="none" stroke={light} strokeWidth="3" />
      <circle cx="19" cy="22" r="2.4" fill={light} stroke="none" />
    </>
  ),
  vest: ({ fill, shade, light }) => (
    <>
      <path d="M14 6h7l3 11 3-11h7l3 8-1 28H12l-1-28Z" fill={fill} />
      <path d="M24 17v25" fill="none" stroke={shade} />
      {[24, 30, 36].map((y) => (
        <circle key={y} cx="24" cy={y} r="1.4" fill={light} stroke={shade} strokeWidth="0.8" />
      ))}
    </>
  ),
  blazer: ({ fill, shade, light }) => (
    <>
      <path d="M15 6 5 11 4 36l6 1 3-17v22h22V20l3 17 6-1-1-25-10-5-9 8Z" fill={fill} />
      <path d="M15 6l9 20-5 4-7-14ZM33 6l-9 20 5 4 7-14Z" fill={light} stroke={shade} strokeWidth="1.2" />
      <path d="M24 26v16M28 35h5" fill="none" stroke={shade} />
      <circle cx="24" cy="33" r="1.4" fill={shade} stroke="none" />
    </>
  ),
  // A zip-up jacket: a standing collar, a zipper down the middle (or open, showing the lining) and slanted pockets.
  jacket: (p) => (
    <>
      <path d={LONG} fill={p.fill} />
      <path d="M5 31l6 1.5M43 31l-6 1.5" fill="none" stroke={p.shade} />
      <Zip {...p} top={9} bottom={42} />
      {p.spec.hood ? <Hood {...p} /> : <path d="M17 6l7 6 7-6-3-2-4 4-4-4Z" fill={p.shade} />}
    </>
  ),
  // A hoodie: a hood around the neck, drawstrings, a kangaroo pocket and ribbed cuffs and hem.
  hoodie: (p) => (
    <>
      <path d={LONG} fill={p.fill} />
      <path d="M4.6 33.5 10.6 34.6M43.4 33.5 37.4 34.6M15 40h18" fill="none" stroke={p.shade} strokeWidth="2.4" />
      <path d="M17 30h14l2 8H15Z" fill="none" stroke={p.shade} strokeWidth="1.4" />
      <Hood {...p} />
      <path d="M21 14v8M27 14v8" fill="none" stroke={p.pale ? p.shade : p.light} strokeWidth="1.2" />
    </>
  ),
  // A coat: longer than a jacket, with big lapels and buttons (or open, with a hood when it has one).
  coat: (p) => (
    <>
      <path d={COAT} fill={p.fill} />
      <path d="M5 30l6 1.5M43 30l-6 1.5M15 40h18" fill="none" stroke={p.shade} />
      {p.spec.open ? (
        <>
          <path d="M20 8Q24 12 28 8L31 45H17Z" fill={p.shade} />
          <path d="M20 8 17 45M28 8l3 37" fill="none" stroke={OUTLINE} strokeWidth="1.4" />
        </>
      ) : (
        <>
          <path d="M24 12v33" fill="none" stroke={p.shade} strokeWidth="1.4" />
          {[22, 29, 36].map((y) => (
            <circle key={y} cx="21" cy={y} r="1.3" fill={p.light} stroke={p.shade} strokeWidth="0.8" />
          ))}
        </>
      )}
      {p.spec.hood ? <Hood {...p} /> : <path d="M17 5.500l7 8 7-8-3-2-4 4-4-4Z" fill={p.light} stroke={p.shade} strokeWidth="1" />}
    </>
  ),
  // A belt laid flat: a strap with stitching and holes, a keeper loop, and a buckle with its prong on the left.
  // In the hanger spot it hangs straight down from the rail by its buckle, without a hanger.
  belt: ({ fill, shade, light, spec }) => (
    <g transform={spec.hung ? "rotate(90 24 24)" : undefined}>
      <path d="M13 19h27q4 0 4 5t-4 5H13Z" fill={fill} />
      <path d="M14 21.200h25M14 26.800h25" fill="none" stroke={light} strokeWidth="0.8" strokeDasharray="2 1.600" opacity="0.7" />
      {[28, 32, 36].map((x) => (
        <circle key={x} cx={x} cy="24" r="1.100" fill={shade} stroke="none" />
      ))}
      <rect x="20" y="18" width="3.500" height="12" rx="1" fill={shade} />
      <Rod d="M3.500 17.500h9.500v13H3.500Z" w={2.600} color="#d5dae1" />
      <Rod d="M8 24h12" w={2} color="#d5dae1" />
    </g>
  ),
  scarf: ({ fill, shade }) => (
    <>
      <rect x="9" y="7" width="30" height="10" rx="5" fill={fill} />
      <path d="M13 16h9v26h-9ZM26 16l4 22h9l-4-22Z" fill={fill} />
      <path d="M13 38h9M30 34h9" fill="none" stroke={shade} strokeWidth="1.6" />
    </>
  ),
  // Trousers; plaid ones are crossed with lines, and the Bulls pajamas have red trim and spots.
  pants: ({ fill, shade, light, spec }) => (
    <>
      <path d="M13 5h22l3 38H27l-3-21-3 21H10Z" fill={fill} />
      {spec.pattern === "plaid" ? (
        <>
          <path d="M18 6l-3 36M30 6l3 36M12.4 17h23.3M11.6 27h10M26.4 27h10M10.9 36h9.4M27.7 36h9.4" fill="none" stroke={light} strokeWidth="1.3" />
          <path d="M24 6v15M13 22h9M26 22h10" fill="none" stroke={shade} strokeWidth="1" />
        </>
      ) : spec.pattern === "bulls" ? (
        <>
          <path d="M13.3 5h21.4l.4 5H12.9ZM10.4 38h11.3l-.6 5H10ZM26.3 38h11.3l.4 5H27Z" fill={RED} strokeWidth="1.2" />
          <path d="M22 10l-2 6M26 10l2 6" fill="none" stroke="#eef2f5" strokeWidth="1" />
          <g fill={RED} stroke="#eef2f5" strokeWidth="0.8">
            <circle cx="17" cy="19" r="2.2" />
            <circle cx="31" cy="25" r="2.2" />
            <circle cx="16" cy="31" r="2.2" />
            <circle cx="32" cy="15" r="1.6" />
          </g>
        </>
      ) : (
        <path d="M13 11h22" fill="none" stroke={shade} />
      )}
    </>
  ),
  // Everyday shorts: longer, with a belt line, belt loops, pockets and a turned-up hem.
  shorts: ({ fill, shade }) => (
    <>
      <path d="M11 6h26l5 31H27l-3-13-3 13H6Z" fill={fill} />
      <path d="M11 11h26" fill="none" stroke={shade} strokeWidth="2" />
      <path d="M15 6v5M24 6v5M33 6v5" fill="none" stroke={shade} strokeWidth="1.4" />
      <path d="M13 15q5 6 9 0M35 15q-5 6-9 0" fill="none" stroke={shade} strokeWidth="1.2" />
      <path d="M7 33h12M29 33h12" fill="none" stroke={shade} strokeWidth="1.4" />
    </>
  ),
  // Gym and sweat shorts: shorter, elastic waist with a drawstring and a stripe down each side.
  sportShorts: ({ fill, shade, light, spec }) => {
    // The side stripe is broad unless the name says it is one thin line, or three.
    const trim = spec.accent ?? "#eef2f5";
    return (
      <>
        <path d="M11 10h26l3 19H27l-3-8-3 8H8Z" fill={fill} />
        <path d="M11 10h26v4H11Z" fill={shade} stroke="none" />
        <path d="M22 14l-2 7M26 14l2 7" fill="none" stroke={spec.pattern === "line" ? trim : light} strokeWidth={spec.pattern === "line" || spec.pattern === "triple" ? 1 : 1.4} />
        {spec.pattern === "plain" ? null : spec.pattern === "arrows" ? (
          <path d="M10.4 18l2.6 2 2.2-2.4M9.9 22l2.6 2 2.2-2.4M9.4 26l2.6 2 2.2-2.4M32.8 17.6l2.2 2.4 2.6-2M33.3 21.6l2.2 2.4 2.6-2M33.8 25.6l2.2 2.4 2.6-2" fill="none" stroke={mix(spec.fill, OUTLINE, 0.5)} strokeWidth="1.4" />
        ) : spec.pattern === "check" ? (
          <path d="M28.5 23q0 3.6 3.5 2.6L39 21l-6.8 2.4q-2.2.7-1.7-1.6-1.8.2-2 1.2Z" fill="#ffffff" stroke="none" />
        ) : spec.pattern === "line" ? (
          <path d="M12.6 16 10.4 28M35.4 16l2.2 12" fill="none" stroke={trim} strokeWidth="1" />
        ) : spec.pattern === "triple" ? (
          <path d="M11.8 15.5 10 28M13.7 15.5 11.9 28M15.6 15.5 13.8 28M36.2 15.5 38 28M34.3 15.5 36.1 28M32.4 15.5 34.2 28" fill="none" stroke={mix(trim, "#ffffff", 0.25)} strokeWidth="0.9" />
        ) : (
          <path d="M12.6 16 10.4 28M35.4 16l2.2 12" fill="none" stroke={light} strokeWidth="2.6" />
        )}
      </>
    );
  },
  // A pair of socks: a cuff, a leg, and a heel and toe in the other tone (or in the second color, when there is one).
  // Striped ones have two rings round the leg instead, and their toes in the third color.
  sock: ({ fill, shade, light, spec }) => {
    const one = "M6 4h11v19h13c4 0 6 3 6 7v4c0 2-2 3-4 3H12c-4 0-6-3-6-6Z";
    const rings = spec.pattern === "rings";
    const heel = spec.accent ?? shade;
    const toe = !rings ? heel : spec.third ? mix(spec.third, OUTLINE, 0.35) : shade;
    const single = (
      <>
        <path d={one} fill={fill} />
        {rings ? (
          <path d="M7 9h9v3H7ZM7 15h9v3H7Z" fill={spec.accent ?? light} stroke="none" />
        ) : (
          <>
            <path d="M6 4h11v4H6Z" fill={spec.accent ?? light} />
            <path d="M6 28q0 6 6 6h2v-8Z" fill={heel} stroke="none" />
          </>
        )}
        <path d="M30 23c4 0 6 3 6 7v4h-6Z" fill={toe} stroke="none" />
      </>
    );
    return (
      <>
        <g transform="translate(2 1)">{single}</g>
        <g transform="translate(8 6)" opacity="0.95">
          {single}
        </g>
      </>
    );
  },
  shoe: ({ fill, shade }) => (
    <>
      <path d="M5 30c0-8 6-12 10-12l4 4c4 2 10 2 16 6 5 2 8 5 8 8v2H5Z" fill={fill} />
      <path d="M5 35h38v4H5Z" fill={shade} />
    </>
  ),
  // A sport sandal from the side: a thick sole, a heel loop, and two straps arching over the foot.
  sandal: ({ fill, light }) => (
    <>
      <path d="M3 33h42q2 0 1 4-2 5-8 5H10Q4 42 3 36Z" fill="#6f6a62" />
      <path d="M4 36.5h41" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <path d="M4 33c-1-7 2-12 8-12h5v5l-5 1c-2 2-2 4-2 6Z" fill={fill} />
      <path d="M14 33c0-12 12-12 14 0h-4c-1-6-5-6-6 0Z" fill={fill} />
      <path d="M30 33c1-8 10-8 13 0h-4c-1-4-5-4-5 0Z" fill={fill} />
      <rect x="15" y="19" width="5" height="4" rx="1" fill={light} stroke="none" />
    </>
  ),
  // A baseball cap from the side, bill to the left: a dome in two tones (a front panel with a logo patch,
  // a back panel), a top button, and a long drooping bill with stitch lines.
  cap: ({ fill, shade, light }) => (
    <>
      <path d="M12 31C10 19 14 11 21 8c10-4 24 1 25 17 0 4 0 7-1 9-11 3-23 2-33-3Z" fill={fill} />
      <path d="M12 31C10 19 14 11 21 8c1.500-.6 2.500-.9 4-1-5 8-6 20-3.500 29-4-.8-7.500-2.600-9.500-5Z" fill={light} />
      <path d="M14.500 17c3-4 6-2.500 6 2.500 0 4.500-2.500 6.500-5 7-2-3-2.500-6-1-9.500Z" fill="#f4f6f8" stroke={shade} strokeWidth="1" />
      <circle cx="25" cy="7" r="2.200" fill={shade} />
      <path d="M12 31c11 5 24 6 33 3" fill="none" stroke={shade} strokeWidth="2" opacity="0.5" />
      <path d="M14 26C8 22 1 24 0.500 31 4 40 18 41 28 37L22 27Z" fill={shade} />
      <path d="M4 31C9 29 16 30 22 33" fill="none" stroke={light} strokeWidth="1" />
    </>
  ),
  boot: ({ fill, shade, light }) => (
    <>
      <path d="M10 4h15v19l14 6c4 2 6 5 6 9v3H7V4Z" fill={fill} />
      <path d="M10 9h15M10 14h15M10 19h15" fill="none" stroke={light} strokeWidth="1.2" />
      <path d="M7 38h38v5H7Z" fill={shade} />
    </>
  ),
  // A house slipper: a rounded fluffy toe box over a thin sole.
  slipper: ({ fill, shade, light }) => (
    <>
      <path d="M4 36c0-9 3-15 12-15l8 4c8 2 18 4 20 11v3H4Z" fill={fill} />
      <path d="M10 28c3-5 9-6 14-2" fill="none" stroke={shade} strokeWidth="2.4" />
      <path d="M4 36h40v4H4Z" fill={shade} />
      <path d="M30 31h8M33 34h8" fill="none" stroke={light} strokeWidth="1.2" />
    </>
  ),
  book: ({ fill, shade, light, spec }) => (
    // A book seen from slightly above and to the side: front cover, spine, and the page edges.
    <>
      <path d="M8 9 12 5h26l-4 4Z" fill="#f1ead8" />
      <path d="M34 9 38 5v35l-4 4Z" fill="#e0d8bf" />
      <path d="M35.6 13v28M37 10v28" fill="none" stroke="#b9ae8c" strokeWidth="0.7" />
      {spec.cover ? (
        <>
          <rect x="8" y="9" width="26" height="35" fill={shade} />
          <image href={spec.cover} x="8" y="9" width="26" height="35" preserveAspectRatio="xMidYMid slice" stroke="none" />
        </>
      ) : spec.pattern === "sudoku" ? (
        <>
          <rect x="8" y="9" width="26" height="35" fill={fill} />
          {/* A sudoku grid: nine by nine thin lines with heavier ones every three. */}
          <rect x="13" y="19" width="18" height="18" fill="#f4f6f8" stroke="none" />
          <path d={Array.from({ length: 8 }, (_, i) => `M${13 + (i + 1) * 2}19v18M13 ${19 + (i + 1) * 2}h18`).join("")} fill="none" stroke="#9aa7b5" strokeWidth="0.35" />
          <path d="M19 19v18M25 19v18M13 25h18M13 31h18" fill="none" stroke={shade} strokeWidth="0.9" />
          <rect x="13" y="19" width="18" height="18" fill="none" stroke={shade} strokeWidth="1.1" />
          <path d="M14 13.5h16" fill="none" stroke={light} strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="8" y="9" width="26" height="35" fill={fill} />
          <path d="M16 20h12M16 25h12" fill="none" stroke={light} />
        </>
      )}
      {/* The spine: a darker strip with a crease down the front cover. */}
      <rect x="8" y="9" width="4" height="35" fill="rgba(0,0,0,0.32)" stroke="none" />
      <path d="M12.6 9v35" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
      <rect x="8" y="9" width="26" height="35" fill="none" />
    </>
  ),
  notebook: ({ fill, shade, light, spec }) => {
    const bands = spec.design === "bands" && spec.accent;
    const rings = bands ? bands : light;
    // A banded cover has its label lower and only outlined, clear of the lines.
    const labelY = bands ? 18 : 12;
    return (
      <>
        <rect x="10" y="5" width="28" height="38" rx="3" fill={fill} />
        {spec.accent && !bands && <rect x="10" y="30" width="28" height="9" fill={spec.accent} />}
        {spec.design === "squares" && (
          <path d="M17 6.5v35M22 6.5v35M27 6.5v35M32 6.5v35M11.5 11h25M11.5 16h25M11.5 21h25M11.5 26h25M11.5 31h25M11.5 36h25" fill="none" stroke={light} strokeWidth="0.7" />
        )}
        {bands && <path d="M11.5 8.5h25M11.5 11.5h25M11.5 36.5h25M11.5 39.5h25" fill="none" stroke={bands} strokeWidth="1.8" strokeLinecap="butt" />}
        {spec.design === "strap" && <path d="M33 6v36" fill="none" stroke={shade} strokeWidth="2" />}
        {bands ? (
          <rect x="18" y={labelY} width="16" height="12" rx="1.5" fill="none" stroke={bands} strokeWidth="1" />
        ) : (
          // A plain cover has no label unless it carries a letter.
          (spec.letter || spec.design !== "strap") && (
            <rect x="17" y={labelY} width="15" height="11" rx="1.5" fill={spec.accent ?? light} stroke="none" />
          )
        )}
        {spec.letter ? (
          <text
            x={bands ? 26 : 24.5}
            y={labelY + (bands ? 8.800 : 7.800)}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={bands ? mix(bands, OUTLINE, 0.25) : spec.accent ? fill : OUTLINE}
            stroke="none"
          >
            {spec.letter}
          </text>
        ) : (
          spec.design !== "strap" && <path d="M20 16h9M20 19h6" fill="none" stroke={spec.accent ? fill : shade} strokeWidth="1.2" />
        )}
        {[10, 17, 24, 31, 38].map((y) => (
          <ellipse key={y} cx="10" cy={y} rx="2.6" ry="1.6" fill={rings} />
        ))}
      </>
    );
  },
  laptop: ({ fill, shade }) => (
    <>
      <rect x="9" y="9" width="30" height="22" rx="2.5" fill={fill} />
      <rect x="12" y="12" width="24" height="16" rx="1" fill={shade} />
      <path d="M3 35h42l-4 5H7Z" fill={fill} />
    </>
  ),
  keyboard: ({ fill, shade }) => (
    <>
      <rect x="3" y="14" width="42" height="20" rx="3" fill={fill} />
      <path d="M8 20h4M16 20h4M24 20h4M32 20h4M8 25h4M16 25h16M36 25h4" fill="none" stroke={shade} strokeWidth="3" />
    </>
  ),
  mouse: ({ fill, shade }) => (
    <>
      <path d="M15 14C15 6 33 6 33 14l2 20c0 9-22 9-22 0Z" fill={fill} />
      <path d="M24 7v13M15 20h18" fill="none" stroke={shade} />
      <rect x="22" y="10" width="4" height="7" rx="2" fill={shade} stroke="none" />
    </>
  ),
  controller: ({ fill, shade, light }) => (
    <>
      <path d="M12 14h24c6 0 9 12 8 21-1 5-7 5-9 1l-3-5H16l-3 5c-2 4-8 4-9-1-1-9 2-21 8-21Z" fill={fill} />
      <path d="M14 20v7M10.5 23.5h7" fill="none" stroke={shade} strokeWidth="3" />
      <circle cx="33" cy="21" r="2" fill={light} stroke="none" />
      <circle cx="37.5" cy="25" r="2" fill={shade} stroke="none" />
    </>
  ),
  console: ({ fill, shade }) => (
    // A PlayStation 4 from the front: a wide slanted slab, two-tone, with a light bar and the PS mark.
    <>
      <path d="M12 12h34l-6 25H6Z" fill={fill} />
      <path d="M12 12h34l-1.4 5.5H10.6Z" fill={shade} />
      <path d="M9 31h30" fill="none" stroke="#7fc4ff" strokeWidth="1.6" />
      <path d="M11 24h27" fill="none" stroke={shade} strokeWidth="1.4" />
      <circle cx="33" cy="20" r="1.2" fill="#7fc4ff" stroke="none" />
      {/* The PlayStation mark and a 4: a P, an S overlapping it, and the number. */}
      <g fill="none" stroke="#e8eef5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 31V15h6c3.4 0 5 1.6 5 4s-1.6 4-5 4h-6" />
        <path d="M33 19c-2.2-1.6-6-.8-5.2 1.4.8 2.2 6 1.6 5.2 4.4-.6 2.2-4.6 2.6-7 .8" />
        <path d="M38.5 20.5 35 27h6.2M39.8 23v7" strokeWidth="1.4" />
      </g>
    </>
  ),
  // A laptop cooling pad: a rounded base with a big fan in it.
  coolbase: ({ fill, shade, light }) => (
    <>
      <rect x="3" y="7" width="42" height="34" rx="11" fill={fill} />
      <circle cx="24" cy="24" r="13" fill={shade} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 60} 24 24)`} d="M24 24Q32 13 24 11.5Q18 15 24 24Z" fill={light} stroke="none" />
      ))}
      <circle cx="24" cy="24" r="3.2" fill={fill} />
      <path d="M8 36h3M37 36h3" fill="none" stroke={shade} strokeWidth="2" />
    </>
  ),
  watch: ({ fill, shade, light }) => (
    <>
      <path d="M17 2h14v10H17ZM17 36h14v10H17Z" fill={shade} />
      <rect x="12" y="11" width="24" height="26" rx="8" fill={fill} />
      <rect x="15" y="14" width="18" height="20" rx="5" fill={shade} stroke="none" />
      <path d="M20 22h8M20 27h5" fill="none" stroke={light} strokeWidth="1.8" />
    </>
  ),
  headset: ({ fill, shade }) => (
    <>
      <Rod d="M9 28V22C9 5 39 5 39 22v6" w={4} color={shade} />
      <rect x="4" y="25" width="12" height="16" rx="5" fill={fill} />
      <rect x="32" y="25" width="12" height="16" rx="5" fill={fill} />
    </>
  ),
  mask: ({ fill, shade, light }) => (
    <>
      <path d="M3 24C3 13 14 11 24 16c10-5 21-3 21 8s-11 13-21 9C14 37 3 35 3 24Z" fill={fill} />
      <path d="M10 24q5 4 10 0M28 24q5 4 10 0" fill="none" stroke={light} strokeWidth="1.8" />
      <path d="M3 22H0M45 22h3" fill="none" stroke={shade} strokeWidth="2" />
    </>
  ),
  strips: ({ fill, shade, spec }) => (
    <>
      <rect x="7" y="12" width="34" height="24" rx="3" fill={fill} />
      <path d="M24 18q-5 7 0 13q5-6 0-13Z" fill={spec.accent ?? shade} stroke="none" />
      <path d="M11 17h8M29 17h8M11 31h8M29 31h8" fill="none" stroke={spec.accent ?? shade} strokeWidth="1.600" />
    </>
  ),
  // A laptop charger: a long black brick with a cable and a barrel plug.
  laptopcharger: ({ fill, shade, light }) => (
    <>
      <path d="M3 30h8c6 0 6 8 13 8" fill="none" stroke={OUTLINE} strokeWidth="4.400" />
      <path d="M3 30h8c6 0 6 8 13 8" fill="none" stroke={shade} strokeWidth="2" />
      <rect x="22" y="22" width="22" height="12" rx="3" transform="rotate(-18 33 28)" fill={fill} />
      <rect x="26" y="25" width="9" height="3" rx="1" transform="rotate(-18 33 28)" fill={light} stroke="none" />
      <rect x="1" y="27.500" width="6" height="5" rx="1" fill={light} />
    </>
  ),
  // A printout bound with a spiral: loose pages, a clear cover and the coil down the side.
  spiral: ({ shade }) => (
    <>
      <rect x="10" y="5" width="28" height="38" rx="2" fill="#f3f1e7" />
      <rect x="13" y="8" width="25" height="35" rx="1" fill="rgba(180,205,230,0.35)" stroke="none" />
      <path d="M18 14h15M18 19h15M18 24h15M18 29h10" fill="none" stroke={shade} strokeWidth="1.4" />
      {[9, 15, 21, 27, 33, 39].map((y) => (
        <ellipse key={y} cx="11" cy={y} rx="3" ry="1.7" fill="none" stroke="#4b5568" strokeWidth="1.6" />
      ))}
    </>
  ),
  device: ({ fill, shade, light }) => (
    <>
      <rect x="5" y="13" width="38" height="22" rx="5" fill={fill} />
      <path d="M11 24h22" fill="none" stroke={shade} strokeWidth="3" />
      <circle cx="37" cy="24" r="2" fill={light} stroke="none" />
    </>
  ),
  camera: ({ fill, shade, light }) => (
    <>
      <rect x="14" y="9" width="12" height="7" rx="2" fill={shade} />
      <rect x="5" y="14" width="38" height="24" rx="4" fill={fill} />
      <circle cx="24" cy="26" r="9" fill={shade} />
      <circle cx="24" cy="26" r="4.5" fill={light} stroke="none" />
      <circle cx="37" cy="19" r="1.6" fill={light} stroke="none" />
    </>
  ),
  drive: ({ fill, shade, light }) => (
    <>
      <rect x="7" y="11" width="34" height="26" rx="3.5" fill={fill} />
      <rect x="11" y="15" width="17" height="7" rx="1.5" fill={shade} />
      <circle cx="35" cy="32" r="2.2" fill={light} stroke="none" />
    </>
  ),
  hub: ({ fill, shade }) => (
    <>
      <path d="M2 30c6 0 6-6 12-6" fill="none" stroke={shade} strokeWidth="2.4" />
      <rect x="12" y="18" width="32" height="14" rx="4" fill={fill} />
      <path d="M18 25h4M26 25h4M34 25h4" fill="none" stroke={shade} strokeWidth="3.2" />
    </>
  ),
  charger: ({ fill, shade }) => (
    <>
      <path d="M19 10V4M29 10V4" fill="none" strokeWidth="3" />
      <rect x="13" y="10" width="22" height="22" rx="4" fill={fill} />
      <path d="M24 32c0 11 6 11 14 8" fill="none" stroke={shade} strokeWidth="2.4" />
    </>
  ),
  phone: ({ fill, shade, light }) => (
    <>
      <rect x="13" y="4" width="22" height="40" rx="4" fill={fill} />
      <rect x="15.5" y="8" width="17" height="30" rx="1.5" fill={shade} />
      <circle cx="24" cy="6" r="0.9" fill={light} stroke="none" />
    </>
  ),
  tv: ({ fill, shade, light }) => (
    <>
      <path d="M14 35l-3 6M34 35l3 6" fill="none" strokeWidth="3" />
      <rect x="3" y="9" width="42" height="26" rx="2" fill={fill} />
      <rect x="6" y="12" width="36" height="20" rx="1" fill={shade} />
      <path d="M10 28 22 15" fill="none" stroke={light} strokeWidth="1.4" opacity="0.5" />
    </>
  ),
  monitor: ({ fill, shade, light }) => (
    <>
      <path d="M24 32v8M14 41h20" fill="none" strokeWidth="3.4" />
      <rect x="4" y="7" width="40" height="26" rx="2" fill={fill} />
      <rect x="6" y="9" width="36" height="21" rx="1" fill={shade} />
      <path d="M10 27 21 12" fill="none" stroke={light} strokeWidth="1.4" opacity="0.5" />
    </>
  ),
  kindle: ({ fill, shade }) => (
    <>
      <rect x="11" y="4" width="26" height="40" rx="3" fill={fill} />
      <rect x="14" y="8" width="20" height="27" rx="1" fill="#d9dde2" stroke="none" />
      <path d="M17 14h14M17 18h14M17 22h14M17 26h9" fill="none" stroke={shade} strokeWidth="1.2" />
    </>
  ),
  earbuds: ({ fill, shade }) => (
    <>
      <path d="M24 13l2 10M36 17l1 12" fill="none" stroke="#eef2f5" strokeWidth="3" />
      <circle cx="23" cy="11" r="5" fill="#eef2f5" />
      <circle cx="35" cy="15" r="5" fill="#eef2f5" />
      <rect x="5" y="25" width="24" height="18" rx="7" fill={fill} />
      <path d="M5 33h24" fill="none" stroke={shade} />
    </>
  ),
  // Earphones joined by a cable that hangs in a loop, with a small Bluetooth receiver on it.
  earphones: ({ fill, shade, light }) => (
    <>
      <Rod d="M12 13C12 34 15 40 24 40S36 34 36 13" w={1.8} color={shade} />
      <circle cx="12" cy="10" r="4.6" fill="#eef2f5" />
      <circle cx="36" cy="10" r="4.6" fill="#eef2f5" />
      <rect x="18" y="35" width="12" height="9" rx="3" fill={fill} />
      <circle cx="24" cy="39.500" r="1.600" fill={light} stroke="none" />
    </>
  ),
  // A room thermometer: a square body with a display and a small sensor dot.
  thermometer: ({ fill, shade, light }) => (
    <>
      <rect x="7" y="7" width="34" height="34" rx="7" fill={fill} />
      <rect x="12" y="12" width="24" height="15" rx="3" fill={light} stroke="none" />
      <path d="M17 22v-6h4M25 16h4v6h-4ZM32 17.500h1.500" fill="none" stroke={shade} strokeWidth="1.600" />
      <circle cx="24" cy="34" r="2.600" fill={shade} stroke="none" />
    </>
  ),
  lamp: ({ fill, shade }) => (
    // A Luxo-style desk lamp: a base, two arms and a cone shade.
    <>
      <ellipse cx="14" cy="41" rx="10" ry="3.5" fill={fill} />
      <Rod d="M14 39 18 20 31 24" w={3} color={shade} />
      <circle cx="18" cy="20" r="2.4" fill={fill} />
      <path d="M27 16 41 17q3 11-6 15l-8-8Z" fill={fill} />
      <circle cx="35" cy="26" r="3" fill="#ffe9a0" stroke="none" />
    </>
  ),
  scratcher: ({ fill, shade }) => (
    <>
      <Rod d="M7 43 31 16" w={4} color={fill} />
      <path d="M29 15l7-9 5 3-1 6-6 6Z" fill={fill} />
      <path d="M37 6l3-3M40 9l5-2M39 14l6-1" fill="none" stroke={shade} strokeWidth="2" />
    </>
  ),
  cube: ({ spec }) => <Cube grid={spec.grid} scheme={spec.scheme} />,
  megaminx: ({ fill, shade, light }) => {
    const pt = (r: number, i: number, n: number, off = 0) => {
      const a = ((i / n) * 360 + off - 90) * (Math.PI / 180);
      return `${(24 + r * Math.cos(a)).toFixed(1)} ${(24 + r * Math.sin(a)).toFixed(1)}`;
    };
    const outer = Array.from({ length: 10 }, (_, i) => pt(21, i, 10)).join("L");
    const inner = Array.from({ length: 5 }, (_, i) => pt(11, i, 5, 0)).join("L");
    const spokes = Array.from({ length: 5 }, (_, i) => `M${pt(11, i, 5)}L${pt(21, i * 2, 10)}`).join("");
    return (
      <>
        <path d={`M${outer}Z`} fill={fill} />
        <path d={`M${inner}Z`} fill={light} />
        <path d={spokes} fill="none" stroke={shade} />
      </>
    );
  },
  mug: ({ fill, shade }) => (
    <>
      <Rod d="M33 18h3c5 0 5 11-1 11h-2" w={2.4} color={shade} />
      <path d="M9 13h24v21c0 5-3 9-8 9h-8c-5 0-8-4-8-9Z" fill={fill} />
      <path d="M9 18h24" fill="none" stroke={shade} />
    </>
  ),
  bottle: ({ fill, shade, light }) => (
    <>
      <rect x="19" y="3" width="10" height="7" rx="1.5" fill={shade} />
      <path d="M17 10h14v4l3 5v21c0 2-2 4-4 4H18c-2 0-4-2-4-4V19l3-5Z" fill={fill} />
      <rect x="17" y="25" width="14" height="10" rx="1.5" fill={light} stroke="none" />
    </>
  ),
  // A banknote on its side: framed border, a round portrait and the number on it.
  bill: ({ fill, shade, light, spec }) => {
    const denom = String(spec.bill?.denom ?? "");
    return (
      <>
        <rect x="1.5" y="13" width="45" height="22" rx="2.2" fill={fill} />
        <rect x="4.5" y="16" width="39" height="16" rx="1.2" fill="none" stroke={light} strokeWidth="0.9" />
        <circle cx="13.5" cy="24" r="5" fill={light} stroke="none" opacity="0.85" />
        <circle cx="13.5" cy="22.6" r="1.9" fill={shade} stroke="none" />
        <path d="M9.6 28.4c0-2.4 1.8-3.4 3.9-3.4s3.9 1 3.9 3.4Z" fill={shade} stroke="none" />
        <text
          x="32.5"
          y="27.6"
          textAnchor="middle"
          fontSize={denom.length > 3 ? 8 : denom.length > 2 ? 10 : 12.5}
          fontWeight="800"
          fill={shade}
          stroke="none"
          style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
        >
          {denom}
        </text>
      </>
    );
  },
  // A plastic card: bank and transit cards show a chip, a logo and a swoosh of the second color; IDs
  // a photo and lines of text under a band of it.
  card: ({ fill, shade, light, pale, spec }) => {
    const ink = pale ? shade : light;
    return (
      <>
        <rect x="2" y="10" width="44" height="28" rx="3.6" fill={fill} />
        {spec.card === "id" ? (
          <>
            <path d="M2 17.5v-4A3.5 3.5 0 0 1 5.5 10h37a3.5 3.5 0 0 1 3.5 3.5v4Z" fill={spec.accent ?? shade} stroke="none" />
            <rect x="6" y="20.5" width="12" height="14" rx="1.5" fill={pale ? "#cdd7e0" : light} stroke="none" />
            <circle cx="12" cy="25.4" r="2.6" fill={shade} stroke="none" />
            <path d="M7.6 34.5c0-3.2 2-4.8 4.4-4.8s4.4 1.6 4.4 4.8Z" fill={shade} stroke="none" />
            <path d="M22 23.5h19M22 28h19M22 32.5h12" fill="none" stroke={ink} strokeWidth="1.8" />
          </>
        ) : spec.card === "transit" ? (
          <>
            {/* A transit pass: a bus on the left and the contactless waves on the right, in the second color when there is one. */}
            <rect x="6" y="16" width="19" height="14" rx="3" fill={spec.accent ?? ink} stroke="none" />
            <rect x="8.5" y="18.5" width="14" height="5.5" rx="1" fill={fill} stroke="none" />
            <path d="M15.500 18.500v5.500" fill="none" stroke={spec.accent ?? ink} strokeWidth="1.2" />
            <circle cx="11" cy="31" r="2.3" fill={spec.accent ?? ink} stroke={fill} strokeWidth="1.2" />
            <circle cx="20" cy="31" r="2.3" fill={spec.accent ?? ink} stroke={fill} strokeWidth="1.2" />
            <path d="M32 20q2.600 4 0 8M36 17.500q4.500 6.500 0 13M40 15q6 9 0 18" fill="none" stroke={spec.accent ?? ink} strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <rect x="6" y="15" width="9.5" height="7.5" rx="1.6" fill="#e2c05a" stroke={shade} strokeWidth="1" />
            <circle cx="36" cy="19" r="3.9" fill={spec.accent ?? ink} stroke="none" opacity="0.9" />
            <circle cx="40.2" cy="19" r="3.9" fill={ink} stroke="none" opacity="0.7" />
            <path d="M6.5 28h4M12.5 28h4M18.5 28h4M24.5 28h4" fill="none" stroke={ink} strokeWidth="2.4" />
            {spec.accent && (
              <path d="M2 32Q22 26.5 46 31.5v2.9a3.6 3.6 0 0 1-3.6 3.6H5.6A3.6 3.6 0 0 1 2 34.4Z" fill={spec.accent} stroke="none" />
            )}
          </>
        )}
      </>
    );
  },
  // An HDMI cable: a black cord between two plugs with flat silver tips.
  hdmi: ({ fill }) => (
    <>
      <Rod d="M16 33C28 33 20 15 32 15" w={3.4} color={fill} />
      <rect x="9" y="28" width="8.5" height="10" rx="2" fill={fill} />
      <path d="M2.5 29.5h6.5v7h-4.5l-2-2Z" fill="#c8ccd2" />
      <rect x="30.5" y="10" width="8.5" height="10" rx="2" fill={fill} />
      <path d="M39 11.5h6.5v5l-2 2H39Z" fill="#c8ccd2" />
    </>
  ),
  // A cable as just its two ends: a USB-A plug (or USB-C) and a USB-C plug, in the cable's color.
  usbcable: ({ fill, spec }) => {
    // Micro-USB hangs as a U, so its small slanted plug reads apart from the USB-A one.
    if (spec.cable === "micro") {
      return (
        <>
          <Rod d="M14 18v10q0 12 10 12t10-12v-8" w={3} color={mix(fill, "#ffffff", 0.18)} />
          <rect x="9" y="11" width="10" height="9" rx="2" fill={fill} />
          <rect x="10.5" y="4" width="7" height="7" fill="#c8ccd2" strokeWidth="1.6" />
          <rect x="29.5" y="13" width="9" height="9" rx="2" fill={fill} />
          <path d="M31.5 8h5l-1 5h-3Z" fill="#c8ccd2" strokeWidth="1.6" />
        </>
      );
    }
    const cc = spec.cable === "cc";
    return (
      <>
        {/* A short S of cord joining the two ends. */}
        <Rod d="M24 16C34 16 14 33 24 33" w={2.4} color={fill} />
        <rect x="14" y="9" width="11" height="14" rx="3" fill={fill} />
        {cc ? (
          <>
            <rect x="3" y="11.5" width="12" height="9" rx="4.5" fill="#c8ccd2" />
            <rect x="6" y="15" width="7" height="2" rx="1" fill="#3b4351" stroke="none" />
          </>
        ) : (
          <>
            <rect x="3" y="11.5" width="12" height="9" rx="1" fill="#c8ccd2" />
            <rect x="5" y="15.5" width="9" height="2.6" fill={spec.port ?? "#eef2f5"} stroke="none" />
          </>
        )}
        <rect x="23" y="26" width="11" height="14" rx="3" fill={fill} />
        <rect x="33" y="28.5" width="12" height="9" rx="4.5" fill="#c8ccd2" />
        <rect x="36" y="32" width="7" height="2" rx="1" fill="#3b4351" stroke="none" />
      </>
    );
  },
  // An extension cord as its two ends: a three-prong plug and a one-outlet socket, in the cord's color.
  extcord: ({ fill }) => (
    <>
      <Rod d="M24 16C34 16 14 33 24 33" w={2.4} color={fill} />
      <rect x="14" y="8" width="11" height="16" rx="3" fill={fill} />
      <g strokeWidth="1">
        <rect x="3" y="9.500" width="11" height="2.800" rx="0.6" fill="#c8ccd2" />
        <rect x="3" y="14.600" width="8" height="2.800" rx="1.400" fill="#c8ccd2" />
        <rect x="3" y="19.700" width="11" height="2.800" rx="0.6" fill="#c8ccd2" />
      </g>
      <rect x="23" y="25" width="22" height="16" rx="3.500" fill={fill} />
      <rect x="29" y="27.500" width="2.200" height="6" rx="0.8" fill={OUTLINE} stroke="none" />
      <rect x="36.800" y="27.500" width="2.200" height="6" rx="0.8" fill={OUTLINE} stroke="none" />
      <circle cx="34" cy="37.200" r="1.500" fill={OUTLINE} stroke="none" />
    </>
  ),
  plugadapter: ({ fill, spec }) =>
    spec.pair ? (
      <>
        <g transform="translate(10 2) scale(0.85)"><Adapter fill={fill} /></g>
        <g transform="translate(2 19) scale(0.85)"><Adapter fill={fill} /></g>
      </>
    ) : (
      <g transform="translate(6 10)"><Adapter fill={fill} /></g>
    ),
  // A smart plug from the front: a Wi-Fi mark over the three holes.
  smartsocket: ({ fill }) => (
    <>
      <rect x="9" y="5" width="30" height="38" rx="7" fill={fill} />
      <path d="M16.500 15Q24 8.500 31.500 15M19.800 18.500Q24 14.800 28.200 18.500" fill="none" stroke="#3f7fe0" strokeWidth="1.600" />
      <circle cx="24" cy="21.500" r="1.300" fill="#3f7fe0" stroke="none" />
      <rect x="16.500" y="26" width="2.400" height="6" rx="0.8" fill={OUTLINE} stroke="none" />
      <rect x="29.100" y="26" width="2.400" height="6" rx="0.8" fill={OUTLINE} stroke="none" />
      <circle cx="24" cy="37" r="1.800" fill={OUTLINE} stroke="none" />
    </>
  ),
  // A Google Home Mini: a fabric dome with four colored lights and its power cable.
  speaker: ({ fill }) => (
    <>
      <Rod d="M36 41Q40 47 45 43" w={1.6} color="#6f7a89" />
      <path d="M5 37C5 19 13 13 24 13S43 19 43 37Q43 41 39 41H9Q5 41 5 37Z" fill={fill} />
      <path d="M5.400 35H42.600" fill="none" stroke="#9aa7b5" strokeWidth="1.200" />
      <circle cx="15" cy="27.500" r="1.700" fill="#4285f4" stroke="none" />
      <circle cx="21" cy="25" r="1.700" fill="#e0584d" stroke="none" />
      <circle cx="27" cy="25" r="1.700" fill="#e8c547" stroke="none" />
      <circle cx="33" cy="27.500" r="1.700" fill="#3fae6a" stroke="none" />
    </>
  ),
  // Small round watch batteries: two coin cells, the front one marked 3V.
  coincell: () => (
    <>
      <circle cx="17" cy="16" r="11" fill="#a9b0ba" />
      <circle cx="17" cy="16" r="7.500" fill="none" stroke="#7d8794" strokeWidth="1" />
      <circle cx="29" cy="29" r="11" fill="#c8ccd2" />
      <circle cx="29" cy="29" r="7.500" fill="none" stroke="#9aa7b5" strokeWidth="1" />
      <text x="29" y="32.300" textAnchor="middle" fontSize="8.500" fontWeight="800" fill="#3b4351" stroke="none" style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
        3V
      </text>
    </>
  ),
  // One AA battery, standing: a dark body with a gold band and a nub on top.
  batteryAA: () => (
    <>
      <rect x="20" y="3" width="8" height="5" rx="1.200" fill="#c8ccd2" />
      <rect x="14" y="7" width="20" height="37" rx="4" fill="#454d5a" />
      <rect x="15.200" y="11" width="17.600" height="4" fill="#e2c05a" stroke="none" />
      <text x="24" y="31" textAnchor="middle" fontSize="10" fontWeight="800" fill="#e8eef5" stroke="none" style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
        AA
      </text>
    </>
  ),
  // One AAA battery: thinner and shorter than the AA.
  batteryAAA: () => (
    <>
      <rect x="21.400" y="8.500" width="5.200" height="4" rx="1.100" fill="#c8ccd2" />
      <rect x="16.800" y="12" width="14.400" height="32" rx="3.400" fill="#454d5a" />
      <rect x="18" y="15.500" width="12" height="3.500" fill="#e2c05a" stroke="none" />
      <text x="24" y="31" textAnchor="middle" fontSize="6.600" fontWeight="800" fill="#e8eef5" stroke="none" style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
        AAA
      </text>
    </>
  ),
  // A plastic battery holder with three AAs lying inside.
  batterycase: ({ fill }) => (
    <>
      <rect x="4" y="8" width="40" height="32" rx="4" fill={fill} />
      <rect x="19" y="4.500" width="10" height="5" rx="1.500" fill="#6f7f90" strokeWidth="1.400" />
      <g strokeWidth="1.300">
        {[12.500, 21.200, 29.900].map((y) => (
          <g key={y}>
            <rect x="8" y={y} width="29" height="6.500" rx="2.200" fill="#454d5a" />
            <rect x="28" y={y + 0.9} width="6" height="4.700" fill="#e2c05a" stroke="none" />
            <rect x="37" y={y + 1.900} width="2.600" height="2.700" rx="0.8" fill="#c8ccd2" strokeWidth="1" />
          </g>
        ))}
      </g>
    </>
  ),
  // One or two docks for hard drives.
  drivebase: ({ fill, spec }) =>
    spec.pair ? (
      <>
        <g transform="translate(10 2) scale(0.9)"><Dock fill={fill} /></g>
        <g transform="translate(2 19) scale(0.9)"><Dock fill={fill} /></g>
      </>
    ) : (
      <g transform="translate(5 10)"><Dock fill={fill} /></g>
    ),
  // The Mexican flag on a pole: green, white and red with the eagle in the middle.
  flag: () => (
    <>
      <rect x="5" y="3" width="3.400" height="42" rx="1.400" fill="#c8ccd2" strokeWidth="1.600" />
      <rect x="8.400" y="7" width="12.200" height="22" fill="#3fae6a" />
      <rect x="20.600" y="7" width="12.200" height="22" fill="#eef2f5" />
      <rect x="32.800" y="7" width="12.200" height="22" fill="#e0584d" />
      <circle cx="26.700" cy="17.500" r="3.600" fill="#9a6b43" stroke="none" />
      <path d="M22.200 21.400Q26.700 25.800 31.200 21.400" fill="none" stroke="#3fae6a" strokeWidth="1.400" />
    </>
  ),
  // A foldable shopping bag: a tote with its fold creases showing.
  tote: ({ fill, shade }) => (
    <>
      <Rod d="M17 17C17 4 31 4 31 17" w={2.4} color="#c8ccd2" />
      <path d="M9 17H39L42 43H6Z" fill={fill} />
      <path d="M8 27H40M7.400 36H40.600" fill="none" stroke={shade} strokeWidth="1.300" strokeDasharray="3 2" />
      <rect x="19" y="21" width="10" height="3.500" rx="1" fill="#eef2f5" stroke="none" />
    </>
  ),
  carabiner: ({ spec }) =>
    spec.pair ? (
      <>
        <g transform="translate(4 3) scale(0.85) rotate(-14 24 24)"><Carabiner metal="#c8ccd2" gate="#9aa7b5" /></g>
        <g transform="translate(14 8) scale(0.85) rotate(12 24 24)"><Carabiner metal="#e8c547" gate="#c79a1e" /></g>
      </>
    ) : (
      <Carabiner metal="#c8ccd2" gate="#9aa7b5" />
    ),
  // A bundle of zip ties fanned out, each with its locking head.
  ziptie: () => (
    <>
      {[
        { r: -30, c: "#eef2f5" },
        { r: 30, c: "#eef2f5" },
        { r: 0, c: "#454d5a" },
      ].map((t) => (
        <g key={t.r} transform={`rotate(${t.r} 24 44)`}>
          <Rod d="M24 44V14" w={2.800} color={t.c} />
          <rect x="20.500" y="5" width="7" height="9" rx="1.600" fill={t.c} strokeWidth="1.600" />
        </g>
      ))}
    </>
  ),
  // A small desk stapler from the side.
  stapler: ({ fill, light }) => (
    <>
      <rect x="4" y="30" width="40" height="10" rx="2.500" fill="#3b4351" />
      <path d="M4 31C4 24 10 22 17 21L42 18Q46 17.600 46 22V31Z" fill={fill} />
      <path d="M11 27H42" fill="none" stroke={light} strokeWidth="1" opacity="0.8" />
      <circle cx="9" cy="28" r="1.600" fill="#3b4351" stroke="none" />
    </>
  ),
  // A box of staples with two staples on its front.
  staples: ({ fill, shade }) => (
    <>
      <rect x="6" y="16" width="36" height="24" rx="2.500" fill={fill} />
      <rect x="7.200" y="17.200" width="33.600" height="6" fill={shade} stroke="none" />
      <path d="M13 29V35H22V29M26 29V35H35V29" fill="none" stroke="#eef2f5" strokeWidth="1.800" />
    </>
  ),
  // A small tube of glue: a red cap, a white tube with a blue label and a crimped end.
  glue: () => (
    <>
      <rect x="19" y="3" width="10" height="8" rx="2" fill="#e0584d" />
      <path d="M15 11H33L31 39H17Z" fill="#eef2f5" />
      <rect x="17.400" y="19" width="13.200" height="11" fill="#3f7fe0" stroke="none" />
      <rect x="16" y="39" width="16" height="5" rx="1" fill="#c8ccd2" />
    </>
  ),
  // A clear plastic poncho rolled up and held with a band.
  rollponcho: () => (
    <>
      <rect x="5" y="15" width="38" height="20" rx="10" fill="#bfe3fa" />
      <ellipse cx="13" cy="25" rx="3.200" ry="6.500" fill="#8cc5e8" strokeWidth="1.400" />
      <path d="M13 20.500Q16 25 13 29.500" fill="none" stroke="#5aa0d0" strokeWidth="1" />
      <rect x="26" y="14" width="4" height="22" rx="1.200" fill="#3f7fe0" strokeWidth="1.600" />
    </>
  ),
  // A rain poncho laid out: a hood opening and snaps down the front.
  poncho: ({ fill, shade }) => (
    <>
      <path d="M24 5C19 5 16 8 15 13L4 41C16 38 32 38 44 41L33 13C32 8 29 5 24 5Z" fill={fill} />
      <path d="M18 10Q24 18 30 10Q24 3.500 18 10Z" fill={shade} />
      <path d="M24 19V37" fill="none" stroke={shade} strokeWidth="1.200" strokeDasharray="2 2" />
      {[23, 29, 35].map((y) => (
        <circle key={y} cx="24" cy={y} r="1.200" fill={shade} stroke="none" />
      ))}
    </>
  ),
  // Three small keys fanned out: a round head with a hole, a shaft and two teeth.
  keys: () => (
    <g strokeWidth="1.400">
      {[
        { r: -30, c: "#c8ccd2" },
        { r: 30, c: "#c8ccd2" },
        { r: 0, c: "#e8c547" },
      ].map((k) => (
        <g key={k.r} transform={`rotate(${k.r} 24 42)`}>
          <circle cx="24" cy="11" r="5.500" fill={k.c} />
          <circle cx="24" cy="11" r="2" fill={OUTLINE} stroke="none" />
          <rect x="22.500" y="16" width="3" height="26" rx="1" fill="#c8ccd2" />
          <rect x="25.500" y="30" width="3.500" height="3" fill="#c8ccd2" />
          <rect x="25.500" y="35" width="3.500" height="3" fill="#c8ccd2" />
        </g>
      ))}
    </g>
  ),
  // A handful of felt markers fanned out, each with a white cap.
  markers: () => (
    <g strokeWidth="1.600">
      {[
        { r: -28, c: "#a47cf5" },
        { r: 28, c: "#3f7fe0" },
        { r: -14, c: "#f58e4b" },
        { r: 14, c: "#3fae6a" },
        { r: 0, c: "#e0584d" },
      ].map((m) => (
        <g key={m.r} transform={`rotate(${m.r} 24 46)`}>
          <rect x="21" y="14" width="6" height="28" rx="2" fill={m.c} />
          <rect x="21.500" y="6" width="5" height="12" rx="2" fill="#eef2f5" />
        </g>
      ))}
    </g>
  ),
  // Three sticky-note pads, staggered, with the glue strip on the front one.
  postit: () => (
    <>
      <rect x="14" y="4" width="28" height="28" fill="#ef8fc0" />
      <rect x="10" y="10" width="28" height="28" fill="#9fe0b0" />
      <rect x="6" y="16" width="28" height="28" fill="#e8c547" />
      <rect x="7.200" y="17.200" width="25.600" height="5" fill="#c79a1e" stroke="none" />
    </>
  ),
  // Two straps, each with a buckle.
  straps: ({ fill, light }) => (
    <>
      {[11, 28].map((y) => (
        <g key={y}>
          <rect x="3" y={y} width="36" height="8" rx="3.500" fill={fill} />
          <path d={`M7 ${y + 4}H34`} fill="none" stroke={light} strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
          <Rod d={`M37 ${y - 3}H45V${y + 11}H37Z`} w={2.4} color="#c8ccd2" />
        </g>
      ))}
    </>
  ),
  // One plug splitting into three cords with a plug on each.
  splitter: ({ fill }) => (
    <>
      <Rod d="M14 24C24 24 24 11 34 11" w={2.4} color={fill} />
      <Rod d="M14 24H34" w={2.4} color={fill} />
      <Rod d="M14 24C24 24 24 37 34 37" w={2.4} color={fill} />
      <rect x="5" y="19" width="9" height="10" rx="2.500" fill={fill} />
      <rect x="1.500" y="21.500" width="4.500" height="5" fill="#c8ccd2" strokeWidth="1.200" />
      {[7.500, 20.500, 33.500].map((y) => (
        <g key={y}>
          <rect x="34" y={y} width="10" height="7" rx="1.500" fill={fill} />
          <rect x="44" y={y + 1.500} width="3" height="4" fill="#c8ccd2" strokeWidth="1.200" />
        </g>
      ))}
    </>
  ),
  // A long fabric cord coiled up, with a loose tail and a tip on the end.
  cord: ({ fill, light }) => {
    const coil = "M6 26a18 12 0 1 0 36 0a18 12 0 1 0-36 0M13 26a11 7 0 1 0 22 0a11 7 0 1 0-22 0M40 31Q46 40 38 44";
    return (
      <>
        <Rod d="M6 26a18 12 0 1 0 36 0a18 12 0 1 0-36 0" w={4.400} color={fill} />
        <Rod d="M13 26a11 7 0 1 0 22 0a11 7 0 1 0-22 0" w={4.400} color={fill} />
        <Rod d="M40 31Q46 40 38 44" w={4.400} color={fill} />
        <path d={coil} fill="none" stroke={light} strokeWidth="1" strokeDasharray="2 2" />
        <rect x="33.500" y="42" width="5" height="5" rx="1" fill="#3b4351" strokeWidth="1.200" />
      </>
    );
  },
  // A glasses case with a pair of dark glasses peeking out of the top.
  glasses: ({ fill, shade }) => (
    <>
      <circle cx="16" cy="14" r="6" fill="#3b4351" strokeWidth="1.800" />
      <circle cx="32" cy="14" r="6" fill="#3b4351" strokeWidth="1.800" />
      <path d="M22 13Q24 11 26 13" fill="none" strokeWidth="1.800" />
      <rect x="4" y="20" width="40" height="22" rx="9" fill={fill} />
      <path d="M5 31H43" fill="none" stroke={shade} strokeWidth="1.200" />
      <rect x="20" y="28" width="8" height="6" rx="1.500" fill="#e2c05a" strokeWidth="1.400" />
    </>
  ),
  // A hand grip strengthener: two curved handles joined by a spring.
  gripper: ({ fill }) => (
    <>
      <Rod d="M13 5C9 16 12 28 19 36" w={6.500} color={fill} />
      <Rod d="M35 5C39 16 36 28 29 36" w={6.500} color={fill} />
      <Rod d="M19 38Q24 46 29 38" w={2.600} color="#c8ccd2" />
      <path d="M21 41.500L22.500 43.500M24 43L25.500 43.500" fill="none" stroke="#7d8794" strokeWidth="1" />
    </>
  ),
  // A nail clipper shaped like tweezers: two long arms and a curved cutting tip.
  nailtweezers: () => (
    <>
      <Rod d="M12 44L21 8" w={3.600} color="#c8ccd2" />
      <Rod d="M36 44L27 8" w={3.600} color="#c8ccd2" />
      <Rod d="M21 8Q24 3 27 8" w={2.600} color="#c8ccd2" />
      <circle cx="12" cy="43" r="3" fill="#3b4351" strokeWidth="1.600" />
      <circle cx="36" cy="43" r="3" fill="#3b4351" strokeWidth="1.600" />
    </>
  ),
  // A lever nail clipper with a guard on each side of the jaws.
  nailclip: () => (
    <>
      <rect x="4" y="27" width="40" height="8" rx="3" fill="#c8ccd2" />
      <Rod d="M6 19Q24 12 43 17" w={4} color="#c8ccd2" />
      <circle cx="42" cy="23" r="2.200" fill="#3b4351" strokeWidth="1.200" />
      <rect x="3" y="21" width="5" height="12" rx="1.400" fill="#3f7fe0" strokeWidth="1.600" />
      <rect x="3" y="35" width="5" height="4" rx="1.200" fill="#3f7fe0" strokeWidth="1.400" />
    </>
  ),
  // Wired earbuds: two buds on a Y of cable ending in a headphone jack.
  wiredbuds: ({ fill }) => (
    <>
      <Rod d="M13 14C13 30 24 28 24 36" w={1.800} color={fill} />
      <Rod d="M35 14C35 30 24 28 24 36" w={1.800} color={fill} />
      <Rod d="M24 34V40" w={2.200} color={fill} />
      <circle cx="13" cy="9.500" r="4.600" fill="#eef2f5" />
      <circle cx="35" cy="9.500" r="4.600" fill="#eef2f5" />
      <rect x="21.500" y="39" width="5" height="5" rx="1" fill="#c8ccd2" strokeWidth="1.600" />
      <rect x="23" y="44" width="2" height="3" fill="#c8ccd2" strokeWidth="1.200" />
    </>
  ),
  // A black folding knife, blade out to the left.
  knife: ({ fill, light }) => (
    <>
      <path d="M2.5 28 8 21.5Q15 17.5 26 18V28.5Z" fill={fill} />
      <path d="M8 22.5Q15 19.5 24 19.8" fill="none" stroke={light} strokeWidth="1" opacity="0.55" />
      <path d="M24 17H43Q46 17 46 20V27Q46 30 43 30H27Q24 30 24 28Z" fill={fill} />
      <circle cx="29.5" cy="23.5" r="1.7" fill={light} stroke="none" />
      <path d="M36 25h8M36 27.5h8" fill="none" stroke={light} strokeWidth="1.2" opacity="0.7" />
      <circle cx="43.5" cy="20.3" r="1.1" fill={light} stroke="none" />
    </>
  ),
  // A hammer multi-tool: a cap on one end, a claw over it and the body running down to the right.
  hammer: ({ fill, shade, light }) => (
    <>
      <path d="M19 14 34 12 42 37Q44 44 37 44H31Q27 44 26 40Z" fill={fill} />
      <path d="M14 12Q22 5 34 8Q40 10 41 14Q31 12 22 16L14 20Z" fill={fill} />
      <rect x="3.5" y="10" width="11" height="13" rx="3" fill={shade} />
      <circle cx="31" cy="38" r="2" fill={light} stroke="none" />
      <path d="M28 20 33 34" fill="none" stroke={light} strokeWidth="1.2" opacity="0.6" />
    </>
  ),
  // A piano keyboard: a dark panel over a row of white keys with the black ones between.
  piano: () => (
    <>
      <rect x="2" y="10" width="44" height="10" rx="2.5" fill="#3b4351" />
      <rect x="2" y="19" width="44" height="19" rx="2" fill="#f4f6f8" />
      <path d="M8.3 26v12M14.6 26v12M20.9 26v12M27.1 26v12M33.4 26v12M39.7 26v12" fill="none" strokeWidth="1" />
      {[6, 12.3, 24.8, 31, 37.4].map((x) => (
        <rect key={x} x={x} y="19" width="4.2" height="11" rx="1" fill="#3b4351" />
      ))}
    </>
  ),
  // A box of lego: a brick with studs on top.
  lego: ({ fill, shade, light }) => (
    <>
      <rect x="11" y="12" width="7" height="6" rx="2" fill={fill} />
      <rect x="20.5" y="12" width="7" height="6" rx="2" fill={fill} />
      <rect x="30" y="12" width="7" height="6" rx="2" fill={fill} />
      <rect x="6" y="17" width="36" height="22" rx="3" fill={fill} />
      <path d="M6 24h36" fill="none" stroke={shade} strokeWidth="1.4" />
      <rect x="14" y="28" width="20" height="6" rx="1.5" fill={light} stroke="none" opacity="0.8" />
    </>
  ),
  // A streaming box (a Roku): a small flat box with a light and the logo dot.
  streamer: ({ fill, light }) => (
    <>
      <rect x="5" y="18" width="38" height="15" rx="4.5" fill={fill} />
      <circle cx="14" cy="25.5" r="2.4" fill={light} stroke="none" />
      <path d="M22 25.5h14" fill="none" stroke={light} strokeWidth="1.6" opacity="0.7" />
      <path d="M43 27h3" fill="none" strokeWidth="2" />
    </>
  ),
  // Bedding folded in a stack: stripes in the second color when it has one.
  bedding: ({ fill, shade, spec }) => (
    <>
      <rect x="4" y="14" width="40" height="22" rx="4.5" fill={fill} />
      {spec.accent && <path d="M11 14.8v20.4M19 14.8v20.4M27 14.8v20.4M35 14.8v20.4" fill="none" stroke={spec.accent} strokeWidth="3.4" strokeLinecap="butt" />}
      <path d="M4 25.5h40" fill="none" stroke={shade} strokeWidth="1.3" />
      <rect x="4" y="14" width="40" height="22" rx="4.5" fill="none" />
    </>
  ),
  // One pillow, or two when it is a pair: plump, with a seam along the edge.
  pillow: ({ fill, shade, spec }) => {
    const one = (
      <>
        <path d="M6 16Q24 9 42 16Q46 25 42 34Q24 40 6 34Q2 25 6 16Z" fill={fill} />
        <path d="M10 20Q24 15 38 20M10 30Q24 35 38 30" fill="none" stroke={shade} strokeWidth="1.2" opacity="0.7" />
      </>
    );
    return spec.pair ? (
      <>
        <g transform="translate(-7 -6) scale(0.85)">{one}</g>
        <g transform="translate(5 4) scale(0.85)">{one}</g>
      </>
    ) : (
      one
    );
  },
  // A Mexican passport: a green booklet with the gold coat of arms and the title in gold.
  passport: ({ fill, shade }) => (
    <>
      <rect x="10" y="4" width="28" height="40" rx="2.5" fill={fill} />
      <path d="M14 4.5v39" fill="none" stroke={shade} strokeWidth="1.2" />
      <circle cx="25.5" cy="18.5" r="7" fill="none" stroke="#e2c05a" strokeWidth="1.6" />
      <path d="M22.3 15h6.4l-.6 5.2-2.6 2.8-2.6-2.8Z" fill="#e2c05a" stroke="none" />
      <path d="M18.5 31h14M20.5 35h10" fill="none" stroke="#e2c05a" strokeWidth="1.6" />
    </>
  ),
  // A keychain: a split ring, a short chain and a name tag.
  keychain: ({ fill, shade, light }) => (
    <>
      <Rod d="M18 9a6 6 0 1 0 12 0a6 6 0 1 0-12 0" w={2.4} color="#c8ccd2" />
      <Rod d="M24 15v7" w={2} color="#c8ccd2" />
      <rect x="12" y="21" width="24" height="21" rx="4.5" fill={fill} />
      <circle cx="24" cy="26.2" r="2.1" fill={shade} stroke="none" />
      <path d="M17.5 33.2h13M17.5 37.6h8.5" fill="none" stroke={light} strokeWidth="2" />
    </>
  ),
  folder: ({ fill, shade, light }) => (
    <>
      <path d="M6 11h14l4 4h18v24H6Z" fill={shade} />
      <rect x="10" y="12" width="26" height="14" rx="1" fill={light} stroke="none" />
      <path d="M6 19h36v20H6Z" fill={fill} />
    </>
  ),
  stool: ({ fill, shade }) => (
    <>
      <path d="M12 20 9 43M36 20l3 23" fill="none" stroke={shade} strokeWidth="4" />
      <rect x="7" y="11" width="34" height="10" rx="3.5" fill={fill} />
    </>
  ),
  // A desk taken apart: four white wooden planks, stacked a little askew.
  deskparts: () => (
    <>
      {[
        { y: 31, r: -2, x: 3 },
        { y: 24, r: 2, x: 5 },
        { y: 17, r: -1.5, x: 2 },
        { y: 10, r: 2.5, x: 4 },
      ].map((p, i) => (
        <g key={i} transform={`rotate(${p.r} 24 ${p.y + 3})`}>
          <rect x={p.x} y={p.y} width="40" height="6.5" rx="1.2" fill="#f3f4f6" />
          <path d={`M${p.x + 5} ${p.y + 3.3}h14M${p.x + 24} ${p.y + 3.3}h11`} fill="none" stroke="#c9ced6" strokeWidth="1" />
        </g>
      ))}
    </>
  ),
  tablet: ({ fill, shade, light }) => (
    <>
      <rect x="3" y="9" width="42" height="30" rx="4" fill={fill} />
      <rect x="7" y="13" width="34" height="22" rx="1.5" fill={shade} stroke="none" />
      <path d="M11 29 21 17" fill="none" stroke={light} strokeWidth="1.4" opacity="0.5" />
      <circle cx="5.2" cy="24" r="0.9" fill={light} stroke="none" />
    </>
  ),
  swim: ({ fill, shade, light, spec }) => (
    // Swim trunks: a scalloped hem, a tied waist and a wave band; palm-print ones get leaves.
    <>
      <path d="M11 7h26l4 26c-4 3-9 3-13 0l-4-9-4 9c-4 3-9 3-13 0Z" fill={fill} />
      <path d="M11 7h26v5H11Z" fill={shade} stroke="none" />
      <path d="M22 12l-3 8M26 12l3 8" fill="none" stroke={light} strokeWidth="1.3" />
      {spec.pattern === "palm" ? (
        <g fill="#3fae6a" stroke="none">
          <path d="M13 22q4-7 8-1q-4 3-8 1ZM13 22q2 6 6 5q-1-4-6-5ZM30 20q4-7 8-1q-4 3-8 1ZM29 27q3-5 7-1q-3 3-7 1Z" />
        </g>
      ) : (
        <path d="M8 27q4-3 8 0t8 0t8 0t8 0" fill="none" stroke={light} strokeWidth="1.6" />
      )}
    </>
  ),
  cleats: ({ fill, shade }) => (
    <>
      <path d="M5 28c0-8 6-12 10-12l4 4c4 2 10 2 16 6 5 2 8 4 8 7v1H5Z" fill={fill} />
      <path d="M5 33h38v3H5Z" fill={shade} />
      <path d="M9 36l2 6 2-6M19 36l2 6 2-6M30 36l2 6 2-6M39 36l2 5 2-5" fill={shade} />
    </>
  ),
  // A baseball glove: a rounded mitt with four finger seams, a laced web and a thumb on the side.
  // A pair of batting gloves: two small gloves with separate fingers, a thumb and a strap at the wrist.
  batting: ({ fill, shade, light }) => {
    const one = "M8 40V26c-3-2-2-7 1-6l2 3V9q2-2 4 0v10l1-12q2-2 4 0l1 12 1-10q2-2 4 0v12l1-6q2-2 4 1l-1 14q0 7-6 10Z";
    return (
      <>
        <g transform="translate(-2 1) scale(0.95)">
          <path d={one} fill={fill} />
          <path d="M8 33h19" fill="none" stroke={light} strokeWidth="2" />
        </g>
        <g transform="translate(18 3) scale(0.95)">
          <path d={one} fill={fill} />
          <path d="M8 33h19" fill="none" stroke={light} strokeWidth="2" />
          <path d="M12 26h10" fill="none" stroke={shade} strokeWidth="1" />
        </g>
      </>
    );
  },
  glove: ({ fill, shade, light }) => (
    <>
      <path d="M10 43C4 31 8 15 18 10 27 5 37 8 41 16c4 8 2 20-2 27Z" fill={fill} />
      <path d="M10 27c-6-2-8 8 0 14Z" fill={fill} />
      <path d="M18 11q3 8 0 15M25 8q3 9 0 18M32 10q2 8 0 16" fill="none" stroke={shade} strokeWidth="1.4" />
      <path d="M13 31q12-9 25 0" fill="none" stroke={light} strokeWidth="1.2" strokeDasharray="2 2" />
      <path d="M15 40q10 3 22 0" fill="none" stroke={shade} strokeWidth="1.6" />
    </>
  ),
  box: ({ fill, shade }) => (
    <>
      <path d="M24 4 42 13v22L24 44 6 35V13Z" fill={fill} />
      <path d="M6 13l18 9 18-9M24 22v22" fill="none" stroke={shade} />
    </>
  ),
};

const SCHEMES = {
  classic: ["#f2d13b", "#2f6fdc", "#e0584d"],
  phantom: ["#3a414d", "#4a525e", "#2c323c"],
  mirror: ["#d4a93a", "#c8ccd2", "#e2c05a"],
};

/** A Rubik's-style cube: three visible faces, each a grid of stickers. */
function Cube({ grid, scheme }: { grid: number; scheme: keyof typeof SCHEMES }) {
  const [top, left, right] = SCHEMES[scheme];
  // Corners of the hexagon outline.
  const c = [24, 24], t = [24, 4], ur = [41.3, 14], b = [24, 44], ul = [6.7, 14];
  const face = (o: number[], u: number[], v: number[], color: string, shadeBy: number) => {
    const cells = [];
    const g = 0.07;
    for (let i = 0; i < grid; i++) {
      for (let j = 0; j < grid; j++) {
        const a = [(i + g) / grid, (j + g) / grid], z = [(i + 1 - g) / grid, (j + 1 - g) / grid];
        const p = (s: number, r: number) => `${(o[0] + (u[0] - o[0]) * s + (v[0] - o[0]) * r).toFixed(1)} ${(o[1] + (u[1] - o[1]) * s + (v[1] - o[1]) * r).toFixed(1)}`;
        const mirror = scheme === "mirror" && (i + j) % 2 === 1;
        cells.push(
          <path
            key={`${i}-${j}`}
            d={`M${p(a[0], a[1])}L${p(z[0], a[1])}L${p(z[0], z[1])}L${p(a[0], z[1])}Z`}
            fill={mix(mirror ? SCHEMES.mirror[1] : color, "#000000", shadeBy)}
            stroke="none"
          />,
        );
      }
    }
    return cells;
  };
  return (
    <>
      <path d="M24 4 41.3 14v20L24 44 6.7 34V14Z" fill="#0a1a2a" />
      {face(t, ur, ul, top, 0)}
      {face(c, ul, b, left, 0.12)}
      {face(c, ur, b, right, 0.25)}
    </>
  );
}

/** One item, centered on (0, 0). Position and spin it with a wrapping group. */
export function ItemArt({ spec, size = 52 }: { spec: ArtSpec; size?: number }) {
  const shade = mix(spec.fill, "#0a1a2a", 0.35);
  const light = mix(spec.fill, "#ffffff", 0.55);
  return (
    <g
      transform={`scale(${size / BOX}) translate(${-BOX / 2} ${-BOX / 2})`}
      stroke={OUTLINE}
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {DRAW[spec.kind]({ fill: spec.fill, shade, light, pale: isPale(spec.fill), spec })}
    </g>
  );
}
