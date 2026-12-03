import { billColor, billOf, type Bill } from "./cash";
import { categoryColor } from "./palette";
import type { Item } from "./types";

export type ArtKind =
  | "bill"
  | "card"
  | "keychain"
  | "hdmi"
  | "usbcable"
  | "extcord"
  | "plugadapter"
  | "smartsocket"
  | "speaker"
  | "coincell"
  | "batteryAA"
  | "batteryAAA"
  | "batterycase"
  | "drivebase"
  | "flag"
  | "tote"
  | "carabiner"
  | "ziptie"
  | "stapler"
  | "staples"
  | "glue"
  | "rollponcho"
  | "poncho"
  | "keys"
  | "markers"
  | "postit"
  | "straps"
  | "splitter"
  | "cord"
  | "glasses"
  | "gripper"
  | "nailclip"
  | "nailtweezers"
  | "wiredbuds"
  | "knife"
  | "hammer"
  | "piano"
  | "lego"
  | "streamer"
  | "bedding"
  | "pillow"
  | "passport"
  | "tee"
  | "teeLong"
  | "polo"
  | "poloLong"
  | "dress"
  | "dressLong"
  | "sweater"
  | "jersey"
  | "vest"
  | "tank"
  | "boxers"
  | "towel"
  | "winterGlove"
  | "balaclava"
  | "cloths"
  | "baseball"
  | "laptopstand"
  | "hamper"
  | "degree"
  | "envelope"
  | "blazer"
  | "jacket"
  | "hoodie"
  | "coat"
  | "belt"
  | "scarf"
  | "pants"
  | "shorts"
  | "sportShorts"
  | "swim"
  | "cleats"
  | "glove"
  | "batting"
  | "tablet"
  | "sock"
  | "shoe"
  | "boot"
  | "slipper"
  | "sandal"
  | "cap"
  | "book"
  | "spiral"
  | "notebook"
  | "laptop"
  | "coolbase"
  | "watch"
  | "headset"
  | "mask"
  | "strips"
  | "keyboard"
  | "mouse"
  | "controller"
  | "console"
  | "device"
  | "camera"
  | "drive"
  | "hub"
  | "charger"
  | "laptopcharger"
  | "phone"
  | "tv"
  | "monitor"
  | "kindle"
  | "earbuds"
  | "earphones"
  | "thermometer"
  | "lamp"
  | "scratcher"
  | "cube"
  | "megaminx"
  | "mug"
  | "bottle"
  | "folder"
  | "stool"
  | "deskparts"
  | "box";

type ItemLike = Pick<Item, "name" | "category"> & Partial<Pick<Item, "clothesType" | "color" | "cover" | "notes" | "closetSpot">>;

/** Name hints, checked in order: the most specific first ("Laptop charger" is a charger, not a laptop). */
const BY_NAME: [RegExp, ArtKind][] = [
  [/^\s*\d+\s*(cad|usd|mxn|eur)\s*bills?\b/i, "bill"],
  [/key ?chain|key ?ring/i, "keychain"],
  [/\bdiploma\b|\bdegree\b/i, "degree"],
  [/envelope/i, "envelope"],
  [/hamper/i, "hamper"],
  [/micropore|micro ?fib(er|re)|\bcloths\b/i, "cloths"],
  [/^base ?ball\b(?!\s*(glove|cap|hat|bat|jersey|shirt|cleats?))/i, "baseball"],
  [/laptop (holder|stand|riser)/i, "laptopstand"],
  [/\btowels?\b/i, "towel"],
  [/balaclava|pasamonta|ski mask/i, "balaclava"],
  // Winter gloves, before the softball glove rule.
  [/\b(wool|snow|winter|fur)\b.*gloves?\b|\bgloves?\b.*\b(wool|fur)\b/i, "winterGlove"],
  // Before the shirt and shorts rules: "US Polo Assn ... boxer underwear" is underwear.
  [/\bboxers?\b|underwear|\bbriefs\b/i, "boxers"],
  // Small things in a box: more specific than the cable, watch, charger and earbud rules below, so they come first.
  [/zip ?ties?|cable ties?/i, "ziptie"],
  [/google home|nest (mini|hub|audio)|smart speaker/i, "speaker"],
  [/smart (electric )?(socket|plug|outlet)/i, "smartsocket"],
  [/extension (cord|cable)|power strip/i, "extcord"],
  [/(socket|plug|outlet) adapters?|\d[- ]?pins? to \d[- ]?pins?/i, "plugadapter"],
  [/batter(y|ies) (container|case|holder|box)/i, "batterycase"],
  [/coin cells?|button cells?|watch batter(y|ies)/i, "coincell"],
  [/\bAAA\b.*batter|batter.*\bAAA\b/i, "batteryAAA"],
  [/\bAA\b.*batter|batter.*\bAA\b/i, "batteryAA"],
  [/(hdd|hard drive|drive) (bases?|docks?|stands?)/i, "drivebase"],
  [/wired (earbud|earphone)s?/i, "wiredbuds"],
  [/hdmi/i, "hdmi"],
  // Any other cable (USB, HDD, ...) is drawn as its two ends, not as a charger.
  [/\bcable\b/i, "usbcable"],
  [/\bflag\b/i, "flag"],
  [/shopping bag|\btote\b|reusable bag/i, "tote"],
  [/carabiner/i, "carabiner"],
  [/stapler/i, "stapler"],
  [/\bstaples\b/i, "staples"],
  [/\bglue\b/i, "glue"],
  [/rolled poncho/i, "rollponcho"],
  [/poncho/i, "poncho"],
  [/(bike|chain) keys?/i, "keys"],
  [/\bmarkers?\b/i, "markers"],
  [/post-?its?|sticky notes?/i, "postit"],
  [/\bstraps?\b/i, "straps"],
  [/multi.?connector|splitter|\b1 ?(to|-) ?3\b/i, "splitter"],
  [/fabric cord|\brope\b|lanyard|paracord/i, "cord"],
  [/glasses/i, "glasses"],
  [/grip strengthener|hand grip/i, "gripper"],
  [/tweezers?.*nail clipper|nail clipper.*tweezers?/i, "nailtweezers"],
  [/nail clipper/i, "nailclip"],
  [/knife/i, "knife"],
  [/hammer/i, "hammer"],
  [/piano/i, "piano"],
  [/lego/i, "lego"],
  [/roku|chromecast|fire ?stick/i, "streamer"],
  [/duvet|blanket|bedsheet|comforter|quilt/i, "bedding"],
  [/pillow/i, "pillow"],
  [/passport/i, "passport"],
  [/controller|gamepad|joystick/i, "controller"],
  [/keyboard/i, "keyboard"],
  [/\bmouse\b/i, "mouse"],
  [/\bps[2-5]\b|playstation|xbox|console/i, "console"],
  [/camera/i, "camera"],
  [/hard drive|\bdrive\b|\bssd\b|\bhdd\b/i, "drive"],
  [/\bhub\b/i, "hub"],
  [/headset|headphone/i, "headset"],
  // Cheap "wireless" earbuds are two earphones joined by a cable with a small Bluetooth receiver on it, not a pair in a case.
  [/generic.*(earbud|earphone)/i, "earphones"],
  [/earbud|earphone|airpod/i, "earbuds"],
  [/\bwatch\b(?!.*charger)/i, "watch"],
  [/eye mask|sleep mask/i, "mask"],
  [/nose strip/i, "strips"],
  [/kindle|e-?reader/i, "kindle"],
  [/thermometer/i, "thermometer"],
  [/\blamp\b|\b(desk|clamp|floor|reading) light\b/i, "lamp"],
  [/scratcher/i, "scratcher"],
  [/(laptop|victus).*charger/i, "laptopcharger"],
  [/charger|cable|adapter|power cord/i, "charger"],
  [/\btv\b|television/i, "tv"],
  [/monitor|display/i, "monitor"],
  [/cooling base|laptop cooler/i, "coolbase"],
  [/tablet|\btab a\d/i, "tablet"],
  [/laptop|\bscreen\b/i, "laptop"],
  [/megaminx|dodecahedron/i, "megaminx"],
  [/\bcube\b/i, "cube"],
  [/\b(phone|iphone|poco|pixel|redmi)\b/i, "phone"],
  [/batting glove/i, "batting"],
  [/glove|mitt/i, "glove"],
  [/notebook|journal/i, "notebook"],
  [/slipper|pantufla/i, "slipper"],
  [/teva|sandal|flip.?flop/i, "sandal"],
  [/\bboots?\b/i, "boot"],
  [/cleats?/i, "cleats"],
  [/shoe|sneaker|\bvans\b/i, "shoe"],
  [/\b(cap|caps|hat|beanie)\b/i, "cap"],
  [/\bsocks?\b/i, "sock"],
  [/trunks|swim/i, "swim"],
  [/\bbelts?\b/i, "belt"],
  [/\bshorts\b/i, "shorts"],
  [/pants|jeans|trousers|chino|sweatpants|leggings/i, "pants"],
  [/\bvest\b/i, "vest"],
  [/sleeveless|tank ?top/i, "tank"],
  [/blazer|sport coat/i, "blazer"],
  // A hoodie has a hood and a front pocket; a coat is long; a jacket is short with a zipper.
  [/hoodie|hooded sweatshirt/i, "hoodie"],
  [/\bcoat\b|parka|overcoat|peacoat/i, "coat"],
  [/jacket|windbreaker|bomber|anorak/i, "jacket"],
  [/scarf/i, "scarf"],
  [/jersey/i, "jersey"],
  [/sweater|sweatshirt|pullover/i, "sweater"],
  [/\bpolo\b/i, "polo"],
  [/dress shirt/i, "dress"],
  [/mug|cup|teapot|tea set|coffee/i, "mug"],
  [/bottle|toiletr|shampoo|lotion|sunscreen/i, "bottle"],
  // Bank, transit and ID cards and licences. Not the kind that goes in a reader.
  [/\bcard\b(?!\s*reader)|licen[cs]e|\bine\b|\bus visa\b/i, "card"],
  [/folder|document|passport|ticket|boarding/i, "folder"],
];

/** Cards with a photo and lines of text (IDs, licences, visas, health and library cards) versus bank and transit cards with a chip. */
/** Bus, train and metro passes: drawn with a bus and the contactless waves, not a chip, so they do not read as a credit card. */
const TRANSIT_CARD = /presto|transit|bus (card|pass)|metro|subway|\bopus\b|oyster|\bttc\b|compass|clipper|ventra|suica|go card/i;
export const isTransitCard = (item: ItemLike) => artKind(item) === "card" && TRANSIT_CARD.test(item.name);

const ID_CARD =/licen[cs]e|\bine\b|\bvisa\b|health|student|dental|library|\bid\b/i;

const BY_CATEGORY: Record<string, ArtKind> = {
  Clothes: "tee",
  Electronics: "device",
  Books: "book",
  Documents: "folder",
  Furniture: "stool",
  Kitchen: "mug",
  Toiletries: "bottle",
  Misc: "box",
};

const isLong = (item: ItemLike) =>
  /long[- ]sleeve/i.test(item.name) || /long sleeves/i.test(item.clothesType ?? "");

/** The shirt-family kinds come in a short- and a long-sleeved drawing. */
function sleeved(kind: ArtKind, long: boolean): ArtKind {
  if (kind === "tee") return long ? "teeLong" : "tee";
  if (kind === "polo") return long ? "poloLong" : "polo";
  if (kind === "dress") return long ? "dressLong" : "dress";
  return kind;
}

/** What Notion's own "Clothes type" says, for clothes whose name gives no hint. */
function byClothesType(type: string): ArtKind | null {
  if (/shorts|bathing/i.test(type)) return "shorts";
  if (/pants|denim|chino|cargo/i.test(type)) return "pants";
  if (/elegant casual/i.test(type)) return "dress";
  if (/sleeves/i.test(type)) return "tee";
  return null;
}

/** Gym and sweat shorts versus everyday ones. */
const isSport = (item: ItemLike) => /sport|athletic|sweat|active|running/i.test(`${item.name} ${item.clothesType ?? ""}`);

export function artKind(item: ItemLike): ArtKind {
  if (item.category === "Furniture" && /desk|table/i.test(item.name) && /disassembled/i.test(item.notes ?? "")) {
    return "deskparts";
  }
  if (/spiral|comb[- ]bound/i.test(item.notes ?? "")) return "spiral";
  for (const [re, kind] of BY_NAME) {
    if (re.test(item.name)) return kind === "shorts" && isSport(item) ? "sportShorts" : sleeved(kind, isLong(item));
  }
  if (item.category === "Clothes" && item.clothesType) {
    const kind = byClothesType(item.clothesType);
    if (kind) return kind === "shorts" && isSport(item) ? "sportShorts" : sleeved(kind, isLong(item));
  }
  const kind = (item.category && BY_CATEGORY[item.category]) || "box";
  return sleeved(kind, isLong(item));
}

/** Colors that read on the dark room and backdrop; "black" is a mid gray so it and its outline both show. */
const COLOR_WORDS: [string, string][] = [
  ["black", "#454d5a"],
  ["light brown", "#b98a5a"],
  ["light green", "#9fe0b0"],
  ["lime green", "#a6e22e"],
  ["lime", "#a6e22e"],
  ["dark green", "#1f7a4d"],
  ["light blue", "#bfe3fa"],
  ["bright blue", "#2f9bff"],
  ["light purple", "#cdb4fb"],
  ["dark blue", "#2f56b0"],
  ["fluorescent green", "#39f06a"],
  ["bright green", "#4be07a"],
  ["dark yellow", "#c79a1e"],
  ["taupe", "#6f655c"],
  ["white", "#eef2f5"],
  ["gray", "#9aa7b5"],
  ["grey", "#9aa7b5"],
  ["navy", "#2f4f8f"],
  ["blue", "#3f7fe0"],
  ["burgundy", "#5e1a30"],
  ["maroon", "#581c22"],
  ["wine", "#5a1c38"],
  ["red", "#e0584d"],
  ["green", "#3fae6a"],
  ["olive", "#8a8f3c"],
  ["teal", "#2fbfb0"],
  ["pink", "#ef8fc0"],
  ["yellow", "#e8c547"],
  ["brown", "#9a6b43"],
  ["beige", "#d8c3a0"],
  ["orange", "#f58e4b"],
  ["purple", "#a47cf5"],
];

/** The color words in the text, in the order they appear ("Blue and black vest" is blue, then black). */
function colorsIn(text: string): string[] {
  // "Old Navy" is a brand, not a color.
  let lower = text.toLowerCase().replace(/old navy/g, "");
  const found: { at: number; hex: string }[] = [];
  // Longest names first, blanking each match, so "light green" is not also read as "green".
  for (const [word, hex] of [...COLOR_WORDS].sort((a, b) => b[0].length - a[0].length)) {
    const at = lower.search(new RegExp(`\\b${word}\\b`));
    if (at < 0) continue;
    found.push({ at, hex });
    lower = lower.slice(0, at) + " ".repeat(word.length) + lower.slice(at + word.length);
  }
  return found.sort((a, b) => a.at - b.at).map((f) => f.hex);
}

const firstColor = (text: string): string | null => colorsIn(text)[0] ?? null;

/** Consoles are dark unless a color says otherwise. */
const KIND_DEFAULT: Partial<Record<ArtKind, string>> = {
  console: "#4b5568",
  tv: "#4b5568",
  monitor: "#4b5568",
  laptop: "#8a96a6",
  controller: "#4b5568",
  camera: "#4b5568",
  cleats: "#4b5568",
  coolbase: "#8fa3b8",
  tablet: "#4b5568",
  mouse: "#6b7683",
  headset: "#2f3745",
  earphones: "#6b7683",
  keyboard: "#4b5568",
  card: "#8a96a6",
  keychain: "#d9b45a",
  hdmi: "#3f4857",
  usbcable: "#4b5568",
  extcord: "#eef2f5",
  plugadapter: "#eef2f5",
  smartsocket: "#eef2f5",
  speaker: "#eef2f5",
  batterycase: "#8fa3b8",
  drivebase: "#5a6678",
  tote: "#2fbfb0",
  stapler: "#e0584d",
  staples: "#3f7fe0",
  poncho: "#e8c547",
  straps: "#454d5a",
  splitter: "#454d5a",
  cord: "#e0584d",
  glasses: "#8a5a36",
  gripper: "#e0584d",
  wiredbuds: "#6b7683",
  knife: "#3b4351",
  hammer: "#3b4351",
  piano: "#3b4351",
  lego: "#e0584d",
  streamer: "#7a4fd1",
  bedding: "#9aa7b5",
  pillow: "#eef2f5",
  passport: "#1e5b3a",
  belt: "#8a5a36",
  balaclava: "#454d5a",
  winterGlove: "#454d5a",
};

/** The color field wins, then a color word in the name, then what that kind of thing usually is. Bills are the color of the real note. */
export function itemTint(item: ItemLike): string {
  const bill = billOf(item);
  if (bill) return billColor(bill);
  const kind = artKind(item);
  return (
    (item.color && firstColor(item.color)) ||
    firstColor(item.name) ||
    KIND_DEFAULT[kind] ||
    categoryColor(item.category)
  );
}

export interface ArtSpec {
  kind: ArtKind;
  fill: string;
  /** Cubes: how many stickers along an edge. */
  grid: number;
  /** Cubes: the sticker scheme. */
  scheme: "classic" | "phantom" | "mirror";
  /** A book's cover image, if it has one. */
  cover: string | null;
  /** A second color, when the color field names two ("white and red"). */
  accent: string | null;
  /** Notebooks: the Greek letter on the label, from the quoted name ('Notebook "Zeta"'). */
  letter: string | null;
  /** Notebooks: the cover's design, from "little squares", "lines on top and bottom" or "plain" in the name or notes. */
  design: "squares" | "bands" | "strap" | null;
  /** A printed pattern or trim: a cover with no image, or what sets one piece of clothing or paper apart. */
  pattern: "sudoku" | "palm" | "bulls" | "plaid" | "hoops" | "line" | "triple" | "rings" | "maple" | "pocket" | "plain" | "fur" | "wool" | "snow" | "figures" | "small" | "arrows" | "check" | null;
  /** A third color, when the color field names three (the toes of striped socks). */
  third: string | null;
  /** Bills: which note this is, for its color and the number on it. */
  bill: Bill | null;
  /** Cards: with a photo (ID) or with a chip (bank, transit). */
  card: "id" | "bank" | "transit" | null;
  /** Cables: both ends USB-C ("cc"), USB-A to USB-C ("ac"), or USB-A to micro-USB ("micro"). */
  cable: "ac" | "cc" | "micro" | null;
  /** Cables: the color inside the USB-A plug, from "(blue port)" in the name. */
  port: string | null;
  /** Pillows: a pair, from "(x2)" in the name. */
  pair: boolean;
  /** Coats and jackets: with a hood, from "hood" in the name or notes. (Hoodies always have one.) */
  hood: boolean;
  /** Belts: hanging from the closet rail by the buckle, with no hanger, instead of lying flat. */
  hung: boolean;
  /** Coats and jackets: worn unzipped, from "open" or "unzipped" in the notes. */
  open: boolean;
}

const PORT_COLORS: Record<string, string> = {
  white: "#eef2f5",
  blue: "#3f7fe0",
  orange: "#f58e4b",
  black: "#3b4351",
  red: "#e0584d",
  green: "#3fae6a",
};

/** The drawing of one bill of this denomination. */
export function billSpec(b: Pick<Bill, "currency" | "denom">): ArtSpec {
  return {
    kind: "bill",
    fill: billColor(b),
    grid: 3,
    scheme: "classic",
    cover: null,
    accent: null,
    pattern: null,
    third: null,
    letter: null,
    design: null,
    bill: { ...b, count: 1 },
    card: null,
    cable: null,
    port: null,
    pair: false,
    hood: false,
    hung: false,
    open: false,
  };
}

/** Kinds drawn twice when the name says "(x2)", "two" or "pair". */
const PAIRED = new Set<ArtKind>(["pillow", "plugadapter", "drivebase", "carabiner"]);

/** A cable's own color from its notes ("generic white cable"): the name's color word is usually the plug port's, not the cord's. */
const CORD_COLOR = /\b(black|white|gray|grey|red|blue|green|orange|yellow|pink|purple|brown)\s+(?:\w+\s+)?cable\b/i;
function cordColor(item: ItemLike): string | null {
  const word = CORD_COLOR.exec(item.notes ?? "")?.[1];
  return word ? firstColor(word) : null;
}

const GREEK: Record<string, string> = {
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "Δ",
  epsilon: "ε",
  zeta: "ζ",
  eta: "η",
  theta: "θ",
  mu: "μ",
  miu: "μ",
  nu: "ν",
  niu: "ν",
};

/** The Greek letter a thing is marked with, from the quoted word in its name ('Box "Miu"'). */
export const greekLetter = (name: string): string | null => GREEK[/"(\w+)"/.exec(name)?.[1]?.toLowerCase() ?? ""] ?? null;

/** What the name and notes say is printed or stitched on it. */
function patternOf(kind: ArtKind, item: ItemLike): ArtSpec["pattern"] {
  const text = `${item.name} ${item.notes ?? ""}`;
  if (/sudoku/i.test(item.name)) return "sudoku";
  if (/palm/i.test(text)) return "palm";
  if (kind === "pants") return /\bbulls\b/i.test(item.name) ? "bulls" : /\b(squares|plaid|checked)\b/i.test(item.name) ? "plaid" : null;
  if (kind === "tee" && /strip/i.test(item.name) && /horizontal/i.test(text)) return "hoops";
  if (kind === "tee" || kind === "teeLong") return /chest pocket/i.test(text) ? "pocket" : null;
  if (kind === "towel") return /figures/i.test(text) ? "figures" : /\bsmall\b/i.test(item.name) ? "small" : null;
  if (kind === "winterGlove") return /\bfur\b/i.test(text) ? "fur" : /\bsnow\b/i.test(item.name) ? "snow" : "wool";
  if (kind === "sportShorts") {
    if (/\ball black\b/i.test(item.name)) return "plain";
    if (/\barrows\b/i.test(item.name)) return "arrows";
    if (/check ?mark|swoosh/i.test(item.name)) return "check";
    return /\bwhite line\b/i.test(item.name) ? "line" : /\b(3|three)\b.*stripes/i.test(item.name) ? "triple" : null;
  }
  if (kind === "sock") return /strip/i.test(item.name) ? "rings" : null;
  return kind === "envelope" && /canad/i.test(text) ? "maple" : null;
}

function coverStyle(item: ItemLike): ArtSpec["design"] {
  const text = `${item.name} ${item.notes ?? ""}`;
  if (/little squares/i.test(text)) return "squares";
  if (/lines on top and bottom/i.test(text)) return "bands";
  return /\bplain\b/i.test(text) ? "strap" : null;
}

export function artOf(item: ItemLike): ArtSpec {
  const n = /(\d)\s*x\s*\d/i.exec(item.name);
  const fields = colorsIn(item.color ?? "");
  const kind = artKind(item);
  return {
    kind,
    bill: kind === "bill" ? billOf(item) : null,
    card: kind === "card" ? (TRANSIT_CARD.test(item.name) ? "transit" : ID_CARD.test(item.name) ? "id" : "bank") : null,
    pair: PAIRED.has(kind) && /x2|two|pair/i.test(item.name),
    cable: kind !== "usbcable" ? null : /micro[- ]?usb/i.test(item.name) ? "micro" : /\bc[- ]?(to|-)[- ]?c\b/i.test(item.name) ? "cc" : "ac",
    port: PORT_COLORS[/\b(\w+) port\b/i.exec(item.name)?.[1]?.toLowerCase() ?? ""] ?? null,
    hood: kind === "hoodie" || ((kind === "coat" || kind === "jacket") && /hood/i.test(`${item.name} ${item.notes ?? ""}`)),
    hung: kind === "belt" && item.closetSpot === "Hanger",
    open: (kind === "coat" || kind === "jacket") && /\bopen(ed)?\b|unzipped|unbuttoned/i.test(item.notes ?? ""),
    fill: kind === "usbcable" ? cordColor(item) ?? itemTint(item) : itemTint(item),
    accent: fields[1] ?? null,
    letter: kind === "notebook" ? greekLetter(item.name) : null,
    design: kind === "notebook" ? coverStyle(item) : null,
    pattern: patternOf(kind, item),
    third: fields[2] ?? null,
    grid: n ? Math.min(5, Math.max(2, Number(n[1]))) : 3,
    scheme: /phantom/i.test(item.name) ? "phantom" : /mirror/i.test(item.name) ? "mirror" : "classic",
    cover: item.cover ?? null,
  };
}

/** Items in an order that groups like things: by category, then by what kind of thing they are, then by name. */
export function groupedItems<T extends ItemLike>(items: T[]): T[] {
  const sorted = [...items].sort(
    (a, b) =>
      (a.category ?? "").localeCompare(b.category ?? "") ||
      artKind(a).localeCompare(artKind(b)) ||
      a.name.localeCompare(b.name),
  );
  // What belongs to something goes right after it: "HDD cable" next to "HDD".
  const out: T[] = [];
  const used = new Set<T>();
  for (const it of sorted) {
    if (used.has(it)) continue;
    out.push(it);
    used.add(it);
    for (const other of sorted) {
      if (!used.has(other) && other.name.startsWith(`${it.name} `)) {
        out.push(other);
        used.add(other);
      }
    }
  }
  return out;
}
