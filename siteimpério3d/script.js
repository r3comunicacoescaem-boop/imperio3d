const whatsapp = "5574981372896";

const products = [
  // NATAL
  { name: "Presépio Tradicional", category: "natal", emoji: "🕯️", description: "10 × 8 cm • 45 g", price: "R$ 24,90" },
  { name: "Presépio Moderno", category: "natal", emoji: "⭐", description: "9 × 7 cm • 40 g", price: "R$ 22,90" },
  { name: "Menino Jesus", category: "natal", emoji: "👶", description: "6 × 5 cm • 18 g", price: "R$ 11,90" },
  { name: "Sagrada Família", category: "natal", emoji: "🤍", description: "8 × 7 cm • 35 g", price: "R$ 19,90" },
  { name: "Presépio Estilizado", category: "natal", emoji: "🏠", description: "10 × 7 cm • 28 g", price: "R$ 16,90" },
  { name: "Feliz Natal Vermelho", category: "natal", emoji: "🎄", description: "10 × 6 cm • 25 g", price: "R$ 14,90" },
  { name: "Feliz Natal Verde", category: "natal", emoji: "🎄", description: "10 × 6 cm • 25 g", price: "R$ 14,90" },
  { name: "Árvore Moderna", category: "natal", emoji: "🌲", description: "8 × 10 cm • 22 g", price: "R$ 13,90" },
  { name: "Árvore Articulada", category: "natal", emoji: "🌲", description: "7 × 8 cm • 18 g", price: "R$ 13,90" },
  { name: "Boneco de Neve", category: "natal", emoji: "☃️", description: "8 × 7 cm • 20 g", price: "R$ 12,90" },
  { name: "Papai Noel", category: "natal", emoji: "🎅", description: "8 × 7 cm • 22 g", price: "R$ 13,90" },
  { name: "Rena", category: "natal", emoji: "🦌", description: "7 × 7 cm • 20 g", price: "R$ 12,90" },
  { name: "Bola de Natal", category: "natal", emoji: "🔴", description: "5 cm • 12 g", price: "R$ 7,90" },
  { name: "Meia Natalina", category: "natal", emoji: "🧦", description: "5 × 4 cm • 8 g", price: "R$ 6,90" },
  { name: "Presentes Decorativos", category: "natal", emoji: "🎁", description: "5 cm • 10 g", price: "R$ 7,90" },
  { name: "Bengala Natalina", category: "natal", emoji: "🍬", description: "7 × 5 cm • 12 g", price: "R$ 7,90" },
  { name: "Flor de Natal", category: "natal", emoji: "🌺", description: "8 cm • 10 g", price: "R$ 7,90" },
  { name: "Biscoito de Natal", category: "natal", emoji: "🍪", description: "7 × 6 cm • 14 g", price: "R$ 8,90" },
  { name: "Kit 1 — Encanto de Natal", category: "natal", emoji: "🎄", description: "2 estrelas, 2 sinos, 2 árvores e 2 flocos de neve", price: "R$ 29,90" },
  { name: "Kit 2 — Árvore Personalizada", category: "natal", emoji: "🎁", description: "5 enfeites com nomes, 3 estrelas e 2 corações", price: "R$ 49,90" },
  { name: "Kit 3 — Mini Árvore", category: "natal", emoji: "🌲", description: "Árvore de 20 cm, 5 enfeites e 1 estrela", price: "R$ 59,90" },
  { name: "Kit 4 — Presépio Especial", category: "natal", emoji: "🕊️", description: "Maria, José, Menino Jesus, manjedoura e estrela", price: "R$ 89,90" },
  { name: "Kit 5 — Mesa Natalina", category: "natal", emoji: "✨", description: "Árvore pequena, 4 porta-guardanapos, estrela e placa", price: "R$ 99,90" },
  { name: "Kit 6 — Natal Premium", category: "natal", emoji: "🎅", description: "Árvore maior, Papai Noel, estrela, presentes e placa", price: "R$ 139,90" },

  // CHAVEIROS
  { name: "Chaveiro para Mercado", category: "chaveiros", emoji: "🛒", description: "Personalizado para mercados e mercearias", price: "Consulte a tabela" },
  { name: "Chaveiro para Farmácia", category: "chaveiros", emoji: "💊", description: "Personalizado para farmácias", price: "Consulte a tabela" },
  { name: "Chaveiro para Sorveteria", category: "chaveiros", emoji: "🍦", description: "Personalizado para sorveterias", price: "Consulte a tabela" },
  { name: "Chaveiro para Pizzaria", category: "chaveiros", emoji: "🍕", description: "Personalizado para pizzarias", price: "Consulte a tabela" },
  { name: "Chaveiro para Loja", category: "chaveiros", emoji: "🏪", description: "Personalizado com a identidade da sua loja", price: "Consulte a tabela" },
  { name: "Chaveiro para Lanchonete", category: "chaveiros", emoji: "🍔", description: "Personalizado para lanchonetes", price: "Consulte a tabela" },
  { name: "Chaveiro para Açougue", category: "chaveiros", emoji: "🥩", description: "Personalizado para açougues", price: "Consulte a tabela" },
  { name: "Chaveiro Personalizado", category: "chaveiros", emoji: "🔑", description: "Crie um modelo com sua própria identidade", price: "Consulte a tabela" },

  // DECORAÇÃO
  { name: "Vaso Elegance", category: "decoracao", emoji: "🏺", description: "20 cm • 146 g", price: "R$ 69,90" },
  { name: "Vaso Cintilante", category: "decoracao", emoji: "🏺", description: "18 cm • 120 g", price: "R$ 59,90" },
  { name: "Vaso Geométrico", category: "decoracao", emoji: "🏺", description: "16 cm • 100 g", price: "R$ 49,90" },
  { name: "Vaso Luxo", category: "decoracao", emoji: "🏺", description: "25 cm • 180 g", price: "R$ 89,90" },
  { name: "Vaso Diamante", category: "decoracao", emoji: "💎", description: "26 cm • 190 g", price: "R$ 94,90" },
  { name: "Kit Romântico", category: "decoracao", emoji: "❤️", description: "Vaso + coração LED", price: "R$ 99,90" },
  { name: "Kit Presente", category: "decoracao", emoji: "🎁", description: "Vaso + arranjo", price: "R$ 119,90" },
  { name: "Kit Personalizado", category: "decoracao", emoji: "🎀", description: "Montado conforme o pedido", price: "R$ 139,90" },

  // BRINDES
  { name: "Fidget Spinner", category: "brindes", emoji: "🌀", description: "6 × 6 cm • 12 g", price: "R$ 9,90" },
  { name: "Cubo Infinito", category: "brindes", emoji: "🧊", description: "5 × 5 cm • 20 g", price: "R$ 12,90" },
  { name: "Porta Celular", category: "brindes", emoji: "📱", description: "10 cm • 55 g", price: "R$ 24,90" },
  { name: "Porta Canetas", category: "brindes", emoji: "✏️", description: "10 cm • 45 g", price: "R$ 19,90" },
  { name: "Cachorrinho", category: "brindes", emoji: "🐶", description: "7 × 6 cm • 18 g", price: "R$ 7,90" },
  { name: "Cão Articulado", category: "brindes", emoji: "🐕", description: "7 x 6 cm • 18 g", price: "R$11,90" }
];

function createProductCard(product) {
  const message =
    `Olá! Tudo bem? 😊

Estava olhando o catálogo da Império 3D e tenho interesse no produto "${product.name}".

Gostaria de receber mais informações sobre ele e saber como faço para realizar meu pedido.

Aguardo o retorno. Obrigado(a)!`;

  return `
    <article class="product">
      <div class="emoji">${product.emoji}</div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price">${product.price}</div>
      <div class="subprice">
        Consulte disponibilidade e opções de cores.
      </div>
      <a class="ask"
         href="https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}"
         target="_blank"
         rel="noopener">
        Pedir pelo WhatsApp ↗️
      </a>
    </article>
  `;
}

// MOSTRAR PRODUTOS POR CATEGORIA
function showCategory(category) {
  const container = document.getElementById(`products-${category}`);
  if (!container) return;

  const filtered = products.filter(
    product => product.category === category
  );

  container.innerHTML = filtered.length
    ? filtered.map(createProductCard).join("")
    : `<div class="empty">Nenhum produto cadastrado nesta categoria.</div>`;
}

// MOSTRAR TODAS AS CATEGORIAS
showCategory("natal");
showCategory("chaveiros");
showCategory("decoracao");
showCategory("brindes");

// PESQUISAR PRODUTOS
const search = document.getElementById("search");
const searchResults = document.getElementById("search-results");

if (search && searchResults) {
  search.addEventListener("input", function() {
    const term = this.value
      .toLocaleLowerCase("pt-BR")
      .trim();

    if (!term) {
      searchResults.innerHTML = "";
      return;
    }

    const results = products.filter(product =>
      product.name.toLocaleLowerCase("pt-BR").includes(term) ||
      product.description.toLocaleLowerCase("pt-BR").includes(term)
    );

    searchResults.innerHTML = results.length
      ? results.map(createProductCard).join("")
      : `<div class="empty">Nenhum produto encontrado.</div>`;
  });
}

// ANO AUTOMÁTICO
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}