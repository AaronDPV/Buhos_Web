export type Photo = {
  src: string;
  alt: string;
  x: number;
  y: number;
  zoom: number;
};

// Fotos artísticas referenciales de Unsplash (licencia Unsplash, uso libre).
// Reemplazar por las fotos reales del local cuando las envíen: basta cambiar `src`
// por una ruta propia (por ejemplo "/images/mi-foto.jpg") o ajustar el id de Unsplash.
const unsplash = (id: string, alt: string, x = 50, y = 50): Photo => ({
  src: `https://images.unsplash.com/photo-${id}`,
  alt,
  x,
  y,
  zoom: 1,
});

export const photos = {
  latte: unsplash(
    "1517958911667-09c05f6cd698",
    "Cappuccino con arte latte en una mesa de madera",
  ),
  camaras: unsplash(
    "1580067366068-445d9fecd0f4",
    "Cámaras analógicas antiguas sobre una mesa de madera",
    45,
    45,
  ),
  rincon: unsplash(
    "1783949247747-210d1403da8a",
    "Rincón de cafetería con paredes de madera y un cuadro de flores",
  ),
  croissantDesayuno: unsplash(
    "1769138886449-de3cb1c482a7",
    "Croissant artesanal con café y granos sobre la mesa",
    55,
    40,
  ),
  croissantCarrete: unsplash(
    "1736173985657-a08ba56d5a28",
    "Taza de café y croissant sobre una mesa clara",
    65,
    50,
  ),
  matchaFavorito: unsplash(
    "1765162007488-077bb985ae4c",
    "Mano sosteniendo un vaso de matcha helado con sorbete",
    40,
    55,
  ),
  matchaCarrete: unsplash(
    "1742790104414-c3a42088942d",
    "Taza de matcha latte sobre una mesa de madera",
  ),
  affogatoFavorito: unsplash(
    "1589880442905-546b351e81dc",
    "Helado con espresso servido en copa sobre la mesa",
    50,
    55,
  ),
  affogatoCarrete: unsplash(
    "1623075769830-f74f021acf2a",
    "Espresso vertido sobre un postre helado",
    50,
    45,
  ),
  torta: unsplash(
    "1505253599537-305b179737ce",
    "Porción de torta de chocolate en un plato",
    55,
    60,
  ),
  ambiente: unsplash(
    "1769184613600-1a309a70196b",
    "Cafetería con plantas colgantes, barra y asientos",
    40,
    55,
  ),
  fotografia: unsplash(
    "1722173205749-d69385fa686a",
    "Cámara de película sobre un libro abierto con fotos antiguas",
    40,
    50,
  ),
  barista: unsplash(
    "1758593386033-cb1f842d550c",
    "Máquina de espresso en una barra de cafetería",
    55,
    45,
  ),
  matchaLatte: unsplash(
    "1717603545758-88cc454db69b",
    "Matcha latte helado en un vaso sobre una mesa de madera",
  ),
  frappe: unsplash(
    "1756132540577-0a8da3e0f0f6",
    "Café helado con caramelo y crema batida",
  ),
  sodaLimon: unsplash(
    "1621330716555-5cad596c4562",
    "Vaso con hielo y limón, una bebida fría para refrescarse",
  ),
} satisfies Record<string, Photo>;

export const essence = [
  {
    title: "Dulce Composición",
    text: "Un matcha para hacer match con tu felicidad.",
    photo: photos.matchaLatte,
    tilt: -3,
  },
  {
    title: "Un gusto Revelado",
    text: "La dieta empieza después de este frappé.",
    photo: photos.frappe,
    tilt: 2.5,
  },
  {
    title: "Una buena Impresión",
    text: "Advertencia: esta bebida puede mejorar tu humor.",
    photo: photos.sodaLimon,
    tilt: -2,
  },
];

export const gallery = [
  {
    title: "Desayuno Búhos",
    item: "Búhos",
    photo: photos.croissantCarrete,
    text: "Café americano o cappuccino, jugo a elección y focaccia de pollo y palta.",
  },
  {
    title: "Strawberry Matcha",
    item: "Strawberry Matcha",
    photo: photos.matchaCarrete,
    text: "Matcha cremoso con fresa, fresco y suave. Se sirve bien helado.",
  },
  {
    title: "Affogato de lúcuma",
    item: "Affogato de lúcuma",
    photo: photos.affogatoCarrete,
    text: "Helado de lúcuma con un espresso recién servido por encima.",
  },
  {
    title: "Torta de chocolate",
    item: "Torta de chocolate",
    photo: photos.torta,
    text: "Porción artesanal, húmeda e intensa. Sujeta a disponibilidad.",
  },
];
