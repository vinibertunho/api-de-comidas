import "dotenv/config";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando seed...");

  await prisma.comidas.createMany({
    data: [
      {
        nome: "Hambúrguer Artesanal",
        descricao: "Hambúrguer bovino com queijo, alface e tomate",
        preco: 28.9,
        categoria: "Lanche",
        avaliacao: 4.6,
      },
      {
        nome: "Pizza Margherita",
        descricao: "Pizza de molho de tomate, mussarela e manjericão",
        preco: 45.0,
        categoria: "Pizza",
        avaliacao: 4.8,
      },
      {
        nome: "Lasanha à Bolonhesa",
        descricao: "Lasanha tradicional com carne moída e molho de tomate",
        preco: 39.9,
        categoria: "Massas",
        avaliacao: 4.7,
      },
      {
        nome: "Coxinha",
        descricao: "Salgado frito recheado com frango",
        preco: 7.5,
        categoria: "Salgados",
        avaliacao: 4.5,
      },
      {
        nome: "Pastel de Queijo",
        descricao: "Pastel crocante recheado com queijo",
        preco: 8.0,
        categoria: "Salgados",
        avaliacao: 4.4,
      },
      {
        nome: "Feijoada",
        descricao: "Prato brasileiro com feijão preto e carnes",
        preco: 49.9,
        categoria: "Prato Principal",
        avaliacao: 4.9,
      },
      {
        nome: "Strogonoff de Frango",
        descricao: "Frango ao molho cremoso com champignon",
        preco: 36.0,
        categoria: "Prato Principal",
        avaliacao: 4.6,
      },
      {
        nome: "Espaguete Carbonara",
        descricao: "Massa com molho de ovos, queijo e bacon",
        preco: 42.0,
        categoria: "Massas",
        avaliacao: 4.7,
      },
      {
        nome: "Risoto de Cogumelos",
        descricao: "Risoto cremoso com cogumelos frescos",
        preco: 44.5,
        categoria: "Prato Principal",
        avaliacao: 4.5,
      },
      {
        nome: "Sushi Combo",
        descricao: "Seleção de sushis variados",
        preco: 69.9,
        categoria: "Japonesa",
        avaliacao: 4.8,
      },
      {
        nome: "Yakissoba",
        descricao: "Macarrão oriental com legumes e carne",
        preco: 35.9,
        categoria: "Japonesa",
        avaliacao: 4.6,
      },
      {
        nome: "Taco Mexicano",
        descricao: "Tortilha recheada com carne, queijo e legumes",
        preco: 22.0,
        categoria: "Mexicana",
        avaliacao: 4.4,
      },
      {
        nome: "Burrito",
        descricao: "Tortilha grande recheada com carne, arroz e feijão",
        preco: 27.9,
        categoria: "Mexicana",
        avaliacao: 4.5,
      },
      {
        nome: "Salada Caesar",
        descricao: "Alface, frango grelhado, parmesão e molho caesar",
        preco: 26.0,
        categoria: "Saladas",
        avaliacao: 4.3,
      },
      {
        nome: "Açaí na Tigela",
        descricao: "Açaí com granola e banana",
        preco: 18.5,
        categoria: "Sobremesa",
        avaliacao: 4.7,
      },
      {
        nome: "Brownie de Chocolate",
        descricao: "Brownie macio com chocolate meio amargo",
        preco: 12.0,
        categoria: "Sobremesa",
        avaliacao: 4.8,
      },
      {
        nome: "Pudim",
        descricao: "Pudim de leite condensado tradicional",
        preco: 10.0,
        categoria: "Sobremesa",
        avaliacao: 4.6,
      },
      {
        nome: "Panqueca de Carne",
        descricao: "Panqueca recheada com carne moída",
        preco: 29.9,
        categoria: "Prato Principal",
        avaliacao: 4.5,
      },
      {
        nome: "Frango Grelhado",
        descricao: "Peito de frango grelhado com temperos",
        preco: 24.0,
        categoria: "Fitness",
        avaliacao: 4.2,
      },
      {
        nome: "Batata Frita",
        descricao: "Batatas fritas crocantes",
        preco: 15.0,
        categoria: "Acompanhamento",
        avaliacao: 4.4,
      },
    ],
  });

  console.log("✅ Seed concluído!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
