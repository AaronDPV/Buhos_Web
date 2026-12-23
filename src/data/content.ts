import { photos } from "./photos";

export const favorites = [
  {
    item: "Búhos",
    name: "Desayuno Búhos",
    text: "Café americano o cappuccino, jugo a elección y focaccia de pollo y palta.",
    short: "Café, jugo y focaccia de pollo y palta",
    photo: photos.croissantDesayuno,
    tilt: -1.5,
  },
  {
    item: "Strawberry Matcha",
    name: "Strawberry Matcha",
    text: "Matcha con fresa en vaso de 16 oz, para tomar con calma.",
    short: "Matcha con fresa, fresco y suave",
    photo: photos.matchaFavorito,
    tilt: 1.5,
  },
  {
    item: "Affogato de lúcuma",
    name: "Affogato de lúcuma",
    text: "Espresso sobre helado de lúcuma: el postre que también es café.",
    short: "Espresso sobre helado de lúcuma",
    photo: photos.affogatoFavorito,
    tilt: -1,
  },
];

export const experience = [
  {
    title: "Rincón para desconectar",
    text: "Ambiente tranquilo y cálido en Zárate, ideal para conversar, trabajar o leer.",
    photo: photos.ambiente,
    tilt: -2,
  },
  {
    title: "Estética fotográfica",
    text: "Cada rincón y taza está pensado para fotografiar y revelar recuerdos.",
    photo: photos.fotografia,
    tilt: 2,
  },
  {
    title: "Hecho al momento",
    text: "Cafés de especialidad, cold brew y postres artesanales preparados cada día.",
    photo: photos.barista,
    tilt: -1.5,
  },
];

export const closing = {
  quote: "Tu próxima historia favorita empieza con un buen espresso.",
  cta: "Pedir por WhatsApp",
};

export const orderMessage = (product: string) =>
  `Hola, Búhos Fotocafé. Quisiera pedir un ${product}, por favor.`;

export const nav = [
  { to: "/", label: "Inicio" },
  { to: "/carta", label: "Carta" },
  { to: "/galeria", label: "Galería" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/visitanos", label: "Visítanos" },
];

export const story = [
  "Búhos Fotocafé nació de una idea simple: que una buena taza y una buena foto se parecen. Las dos piden luz, paciencia y un poco de cariño por el detalle.",
  "Por eso cada bebida y cada postre se sirven pensando en la composición, y el local está lleno de cámaras, marcos y rincones para detenerse a mirar.",
];

export const editorial = {
  title: "Café de especialidad, a fuego lento",
  paragraphs: [
    "Trabajamos café de especialidad: granos seleccionados, molienda al momento y preparaciones que respetan el sabor, del espresso al cold brew.",
    "El local, en Zárate, está pensado para quedarse: mesas de madera, plantas, luz cálida y un ritmo tranquilo para conversar, leer o trabajar sin apuro.",
  ],
};

export const finalBand = {
  title: "¿Qué se te antoja hoy?",
  text: "Mira la carta completa o pasa a vernos en Zárate.",
};
