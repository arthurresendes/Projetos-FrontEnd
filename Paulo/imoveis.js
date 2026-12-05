/*
 * Dados dos imóveis do site do Paulo.
 *
 * Origem: array `imoveis` que estava embutido no index.html original (ids 1 a 6)
 * e os três imóveis do carrossel original (ids 7 a 9, marcados com destaque: true).
 * Os valores originais foram preservados; apenas foram estruturados aqui.
 *
 * ATENÇÃO: todos os registros são EXEMPLOS ILUSTRATIVOS (exemplo: true).
 * Substitua por imóveis reais, com autorização do proprietário, antes de publicar.
 * Campos ausentes ficam como null e a interface trata a ausência.
 *
 * `imagem` guarda a URL base da foto (sem parâmetros); o tamanho é definido no site.
 */
window.IMOVEIS = [
  {
    id: 1,
    nome: "Apartamento 58 metros",
    tipo: "apartamento",
    preco: 450000,
    dormitorios: 2,
    metros: 58,
    cidade: "São Paulo",
    bairro: "Vila Mariana",
    descricao: "Apartamento com 58m², 2 dormitórios, sala ampla, cozinha americana e banheiro social. Próximo ao metrô e com fácil acesso às principais vias.",
    imagem: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    exemplo: true
  },
  {
    id: 2,
    nome: "Casa com Piscina",
    tipo: "casa",
    preco: 780000,
    dormitorios: 3,
    metros: 120,
    cidade: "São Paulo",
    bairro: "Jardins",
    descricao: "Casa com 3 dormitórios, sendo 1 suíte, sala ampla, cozinha planejada, área de serviço e piscina. Excelente localização.",
    imagem: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    exemplo: true
  },
  {
    id: 3,
    nome: "Terreno Residencial",
    tipo: "terreno",
    preco: 250000,
    dormitorios: 0,
    metros: 300,
    cidade: "São Paulo",
    bairro: "Morumbi",
    descricao: "Terreno plano, 300m², ótima localização, próximo a comércio e escolas. Ideal para construção de residência.",
    imagem: "https://images.unsplash.com/photo-1582407947304-fd86f028f716",
    exemplo: true
  },
  {
    id: 4,
    nome: "Apartamento Alto Padrão",
    tipo: "apartamento",
    preco: 1200000,
    dormitorios: 4,
    metros: 180,
    cidade: "São Paulo",
    bairro: "Moema",
    descricao: "Apartamento de alto padrão com 4 suítes, varanda gourmet, sacada, 3 vagas de garagem. Lazer completo com piscina, salão de festas e academia.",
    imagem: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    exemplo: true
  },
  {
    id: 5,
    nome: "Casa Compacta",
    tipo: "casa",
    preco: 320000,
    dormitorios: 2,
    metros: 65,
    cidade: "São Paulo",
    bairro: "Tatuapé",
    descricao: "Casa compacta com 2 dormitórios, sala, cozinha, área de serviço e quintal. Excelente oportunidade para primeiro imóvel.",
    imagem: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    exemplo: true
  },
  {
    id: 6,
    nome: "Terreno Comercial",
    tipo: "terreno",
    preco: 550000,
    dormitorios: 0,
    metros: 450,
    cidade: "São Paulo",
    bairro: "Pinheiros",
    descricao: "Terreno comercial, 450m², localização privilegiada em área de grande fluxo. Ideal para estabelecimento comercial ou prédio.",
    imagem: "https://images.unsplash.com/photo-1472289065660-ca3b3040534c",
    exemplo: true
  },
  // Imóveis que estavam no carrossel "Imóveis em Destaque" do index.html original.
  {
    id: 7,
    nome: "Apartamento Vila Mariana",
    tipo: "apartamento",
    preco: 850000,
    dormitorios: 2,
    metros: null,
    cidade: "São Paulo",
    bairro: "Vila Mariana",
    descricao: "Moderno apartamento com 2 suítes, varanda gourmet e lazer completo. Localização privilegiada próximo ao metrô.",
    imagem: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    destaque: true,
    exemplo: true
  },
  {
    id: 8,
    nome: "Cobertura Moema",
    tipo: "apartamento",
    preco: 1250000,
    dormitorios: 3,
    metros: null,
    cidade: "São Paulo",
    bairro: "Moema",
    descricao: "Cobertura luxuosa com vista panorâmica, 3 dormitórios, piscina privativa e churrasqueira. O imóvel dos seus sonhos!",
    imagem: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    destaque: true,
    exemplo: true
  },
  {
    id: 9,
    nome: "Casa Jardim Paulista",
    tipo: "casa",
    preco: 980000,
    dormitorios: null,
    metros: null,
    cidade: "São Paulo",
    bairro: "Jardim Paulista",
    descricao: "Casa térrea em condomínio fechado, quintal amplo com jardim, 4 vagas de garagem e área de lazer completa.",
    imagem: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    destaque: true,
    exemplo: true
  }
];
