export const brand = {
  name: "Búhos Fotocafé",
  slogan: "Historias que se revelan con un café",
};

export const contact = {
  address: "Av. Gran Chimú 1027",
  area: "Zárate, San Juan de Lurigancho, Lima, Perú",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Av.+Gran+Chim%C3%BA+1027,+Z%C3%A1rate,+San+Juan+de+Lurigancho,+Lima,+Per%C3%BA&hl=es&z=16&output=embed",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Gran+Chim%C3%BA+1027+Z%C3%A1rate+San+Juan+de+Lurigancho+Lima+Per%C3%BA",
  whatsapp: {
    display: "924 913 087",
    number: "51924913087",
    message: "Hola, Búhos Fotocafé. Quisiera hacer un pedido, por favor.",
  },
  instagram: {
    handle: "@buhosfotocafe",
    url: "https://www.instagram.com/buhosfotocafe/?hl=es",
  },
};

export const whatsappUrl = (message = contact.whatsapp.message) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export type Schedule = { days: string; hours: string };

export const schedule: Schedule[] = [
  { days: "Lunes a domingo", hours: "10:00 a. m. – 10:00 p. m." },
];

export const scheduleFallback = "Escríbenos por WhatsApp para confirmar el horario.";

export type MenuItem = { name: string; price: number; description?: string };

export type MenuCategory = {
  id: string;
  label: string;
  size?: string;
  note?: string;
  itemPrefix?: string;
  items: MenuItem[];
};

export const cardNote = "Los pagos con tarjeta están sujetos a un recargo del 5%.";

export const menu: MenuCategory[] = [
  {
    id: "desayunos",
    label: "Desayunos",
    itemPrefix: "Desayuno",
    items: [
      {
        name: "Clásico",
        price: 23,
        description: "Café americano + jugo a elección + croissant de jamón y queso",
      },
      {
        name: "Americano",
        price: 23,
        description:
          "Café americano o cappuccino + jugo a elección + croissant con huevos revueltos y palta",
      },
      {
        name: "Búhos",
        price: 25,
        description: "Café americano o cappuccino + jugo a elección + focaccia de pollo y palta",
      },
    ],
  },
  {
    id: "calientes",
    label: "Cafés calientes",
    items: [
      { name: "Espresso", price: 7 },
      { name: "Americano", price: 8 },
      { name: "Cappuccino", price: 10 },
      { name: "Flat white", price: 12 },
      { name: "Latte", price: 12 },
      { name: "Mocaccino", price: 13 },
      { name: "Chocolate espumoso", price: 12 },
    ],
  },
  {
    id: "frios",
    label: "Cafés fríos",
    items: [
      { name: "Iced americano", price: 12 },
      { name: "Iced chocolate", price: 14 },
      { name: "Iced latte", price: 14 },
      { name: "Iced vainilla latte", price: 15 },
      { name: "Iced mocha", price: 15 },
      { name: "Iced caramel latte", price: 15 },
      { name: "Affogato de lúcuma", price: 15 },
    ],
  },
  {
    id: "cold-brew",
    label: "Cold Brew",
    items: [
      { name: "Orange Brew", price: 15 },
      { name: "Cold Brew Tonic", price: 15 },
      { name: "Maracuyá Brew", price: 15 },
    ],
  },
  {
    id: "frappes",
    label: "Frappés",
    items: [
      { name: "Frappé de café", price: 15 },
      { name: "Frappé de caramelo", price: 15 },
      { name: "Frappé de oreo", price: 15 },
    ],
  },
  {
    id: "matcha",
    label: "Matcha",
    size: "16 oz",
    items: [
      { name: "Iced Matcha Latte", price: 15 },
      { name: "Strawberry Matcha", price: 17 },
    ],
  },
  {
    id: "jugos",
    label: "Jugos naturales",
    size: "16 oz",
    items: [
      { name: "Papaya", price: 12 },
      { name: "Piña", price: 12 },
      { name: "Fresa", price: 12 },
    ],
  },
  {
    id: "limonadas",
    label: "Limonadas y sodas",
    items: [
      { name: "Limonada clásica", price: 10 },
      { name: "Limonada de hierba luisa", price: 11 },
      { name: "Soda lemonade de mango", price: 12 },
      { name: "Soda lemonade de fresa", price: 12 },
      { name: "Soda lemonade de Blue curacao", price: 12 },
    ],
  },
  {
    id: "infusiones",
    label: "Infusiones",
    note: "Infusiones frías + S/ 1",
    items: [
      { name: "Atardecer tropical", price: 9 },
      { name: "Tentación de los Andes", price: 9 },
      { name: "Dulzura de lúcuma", price: 9 },
    ],
  },
  {
    id: "embotelladas",
    label: "Bebidas embotelladas",
    items: [
      { name: "Agua San Mateo", price: 4 },
      { name: "Inca Kola", price: 6 },
      { name: "Coca-Cola", price: 6 },
    ],
  },
  {
    id: "bocados",
    label: "Pequeños bocados",
    items: [
      { name: "Pancitos con pollo x 6", price: 16 },
      { name: "Mini triples x 4", price: 18 },
    ],
  },
  {
    id: "salados",
    label: "Salados",
    items: [
      { name: "Empanada de pollo", price: 12 },
      { name: "Empanada de carne", price: 13 },
      { name: "Empanada de chanchito al cilindro", price: 14 },
      { name: "Croissant de jamón y queso", price: 14 },
      { name: "Croissant de pollo", price: 16 },
      { name: "Focaccia de pollo y palta", price: 20 },
    ],
  },
  {
    id: "postres",
    label: "Postres artesanales",
    note: "Sujeto a disponibilidad",
    items: [
      { name: "Torta de chocolate", price: 15 },
      { name: "Carrot cake", price: 15 },
      { name: "Crema volteada", price: 14 },
      { name: "Cheesecake de maracuyá", price: 16 },
      { name: "Cheesecake de frutos rojos", price: 16 },
      { name: "Pie de manzana", price: 12 },
      { name: "Pie de limón", price: 12 },
    ],
  },
  {
    id: "antojos",
    label: "Dulces antojos",
    items: [
      { name: "Keke de arándanos", price: 10 },
      { name: "Galleta de chocochips", price: 6 },
      { name: "Galleta red velvet", price: 6 },
      { name: "Brownie Secreto", price: 10 },
      { name: "Bola de helado de lúcuma", price: 8 },
    ],
  },
];

export type OrderLine = { id: string; label: string; price: number; size?: string };

export const orderLine = (category: MenuCategory, item: MenuItem): OrderLine => ({
  id: `${category.id}:${item.name}`,
  label: category.itemPrefix ? `${category.itemPrefix} ${item.name}` : item.name,
  price: item.price,
  size: category.size,
});

export const findItem = (name: string) => {
  for (const category of menu) {
    const item = category.items.find((entry) => entry.name === name);
    if (item) return { ...item, size: category.size, line: orderLine(category, item) };
  }
  return undefined;
};

export const priceLabel = (price: number, size?: string) =>
  size ? `S/ ${price} · ${size}` : `S/ ${price}`;
