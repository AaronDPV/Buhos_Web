import { photos } from "./photos";

export const favorites = [
  {
    item: "Búhos",
    name: "Desayuno Búhos",
    text: "Café americano o cappuccino, jugo a elección y focaccia de pollo y palta.",
    photo: photos.croissantDesayuno,
    tilt: -1.5,
  },
  {
    item: "Strawberry Matcha",
    name: "Strawberry Matcha",
    text: "Matcha con fresa en vaso de 16 oz, para tomar con calma.",
    photo: photos.matchaFavorito,
    tilt: 1.5,
  },
  {
    item: "Affogato de lúcuma",
    name: "Affogato de lúcuma",
    text: "Espresso sobre helado de lúcuma: el postre que también es café.",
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
