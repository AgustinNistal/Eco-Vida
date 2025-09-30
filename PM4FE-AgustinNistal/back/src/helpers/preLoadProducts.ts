import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
    {
    name: "Banco de Plástico Reciclado Quanta",
    price: 18500,
    description:
      "Banco resistente para exterior, fabricado con plástico reciclado postconsumo. Ideal para plazas, patios o balcones.",
    image: "https://ik.imagekit.io/ankxi835d/Banco-de-Jard%C3%ADn-Doble---Negro-y-gris-156.png?updatedAt=1752775938762",
    categoryId: 1,
    stock: 8,
  },
  {
    name: "Maceta Hexagonal Ecolif",
    price: 3200,
    description:
      "Maceta decorativa hecha 100% con tapitas recicladas. Diseño moderno y colores vibrantes. Apta para interior y exterior.",
    image: "https://http2.mlstatic.com/D_NQ_NP_669142-MLA49445255774_032022-O.webp",
    categoryId: 4,
    stock: 20,
  },
  {
    name: "Reloj Waltic de Plástico Reciclado",
    price: 42000,
    description:
      "Primer reloj del mundo hecho con plástico reciclado argentino. Diseño minimalista, correa ecológica y packaging sin plástico.",
    image: "https://ik.imagekit.io/ankxi835d/51XKU2ovrGL._AC_SX679_.jpg?updatedAt=1752293521012",
    categoryId: 2,
    stock: 5,
  },
  {
    name: "Set de Lentes EcoLentes",
    price: 9500,
    description:
      "Anteojos de sol fabricados con plástico reciclado. Ligeros, resistentes y con estuche de cartón reciclado.",
    image: "https://econolentes.com.pe/cdn/shop/files/8056597945769_1_ddffdafb-27db-4833-a2c5-5dc0a9a3d6ff_720x720.png?v=1720001886",
    categoryId: 2,
    stock: 15,
  },
  {
    name: "Juguete Vaivén Infantil Reciclado",
    price: 28900,
    description:
      "Juguete de plaza hecho con plástico reciclado. Seguro, colorido y duradero. Ideal para jardines y espacios públicos.",
    image: "https://ik.imagekit.io/ankxi835d/juego%20plaza.png?updatedAt=1752775938781",
    categoryId: 1,
    stock: 3,
  },
  {
    name: "Mesa de Picnic Reciclada",
    price: 38500,
    description:
      "Mesa con bancos integrados, fabricada con materiales reciclados. Resistente a la intemperie y sin mantenimiento.",
    image: "https://ik.imagekit.io/ankxi835d/picnic.jpg?updatedAt=1752777225752",
    categoryId: 1,
    stock: 4,
  },
  {
  name: "Camión Reciclado EcoTruck",
  price: 12800,
  description:
    "Camión de juguete robusto, fabricado con plástico 100% reciclado. Ideal para juegos al aire libre, resistente y ecológico.",
  image: "https://ik.imagekit.io/ankxi835d/camion_jugurtr.png?updatedAt=1752775938645",
  categoryId: 3,
  stock: 6,
},
{
  name: "Auto Reciclado EcoRacer",
  price: 9500,
  description:
    "Auto deportivo de juguete, diseñado con plástico reciclado. Ligero, duradero y pensado para pequeños corredores con conciencia ambiental.",
  image: "https://ik.imagekit.io/ankxi835d/auto_juguete.png?updatedAt=1752775938755",
  categoryId: 3,
  stock: 10,
},
{
  name: "Avión Reciclado EcoFlyer",
  price: 11200,
  description:
    "Avión de juguete con alas amplias, hecho íntegramente de plástico reciclado. Perfecto para aventuras imaginarias y juego responsable.",
  image: "https://ik.imagekit.io/ankxi835d/avion_juguete.png?updatedAt=1752775938672",
  categoryId: 3,
  stock: 5,
},
{
  name: "Silla Reciclada EcoDesign",
  price: 18400,
  description:
    "Silla de interior con diseño moderno, fabricada con plástico reciclado. Ideal para comedores y espacios creativos. Cómoda, liviana y resistente.",
  image: "https://ik.imagekit.io/ankxi835d/82c92265b414068e81990d6088fc3343.jpg?updatedAt=1752775938635",
  categoryId: 4,
  stock: 8,
},
{
  name: "Living Reciclado EcoLounge",
  price: 68200,
  description:
    "Conjunto de living para exteriores, compuesto por sofá, mesa y sillones, todo hecho con plástico reciclado. Resistente a la intemperie, sin mantenimiento y con estilo.",
  image: "https://ik.imagekit.io/ankxi835d/living_jardin.jpg?updatedAt=1752777225509",
  categoryId: 1,
  stock: 3,
},
{
  name: "Cama Reciclada EcoPet",
  price: 15800,
  description:
    "Cama para mascotas, fabricada con plástico 100% reciclado. Diseño ergonómico y fácil de limpiar. Pensada para el descanso ecológico de tu compañero peludo.",
  image: "https://ik.imagekit.io/ankxi835d/cuna-de-plastico-colchoneta-para-perros.jpg?updatedAt=1752777225328",
  categoryId: 4,
  stock: 7,
}


];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
