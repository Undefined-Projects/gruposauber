export const products = [
  {
    slug: "dgrade",
    name: "D’grade",
    cardName: "D’grade - Desengrasante profesional 1 Lt.",
    category: "Desengrasante profesional",
    presentation: "1 litro",
    description:
      "Desarrollado para remover grasa, aceite y suciedad adherida en superficies lavables. Su aplicación combina dilución, tiempo de contacto y acción mecánica según la tarea.",
    image: "/img/dgradeImg.png",
    effect: "/svg/bottomEffectOrange.svg",
    topSeller: false,
    features: [
      "Ayuda a desprender grasa y suciedad adherida",
      "Desarrollado para superficies lavables",
      "Para uso doméstico e industrial",
    ],
  },
  {
    slug: "lumi",
    name: "Lumi",
    cardName: "Lumi - Desengrasante 1 Lt.",
    category: "Producto Grupo Sauber",
    presentation: "1 litro",
    description:
      "Consulta con el equipo de Grupo Sauber la información técnica y las indicaciones de uso de Lumi.",
    image: null,
    effect: "/svg/bottomEffectBlue.svg",
    topSeller: false,
    features: ["Presentación de 1 litro", "Consulta las recomendaciones de uso"],
  },
  {
    slug: "sarri-clean",
    name: "Sarri Clean",
    cardName: "Sarri Clean - Desengrasante 1 Lt.",
    category: "Producto Grupo Sauber",
    presentation: "1 litro",
    description:
      "Consulta con el equipo de Grupo Sauber la información técnica y las indicaciones de uso de Sarri Clean.",
    image: null,
    effect: "/svg/bottomEffectGreen.svg",
    topSeller: false,
    features: ["Presentación de 1 litro", "Consulta las recomendaciones de uso"],
  },
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}
