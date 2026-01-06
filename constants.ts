
export interface MenuItem {
  name: string;
  price: string | { small: string; large: string };
  description?: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
  highlight?: boolean;
}

export const MENU_DATA: MenuCategory[] = [
  {
    title: "Promoção Hot Roll",
    highlight: true,
    items: [
      { name: "10 unidades", price: "R$ 12,00" },
      { name: "30 unidades", price: "R$ 30,00" },
      { name: "50 unidades", price: "R$ 45,00" }
    ]
  },
  {
    title: "Entradas",
    items: [
      { name: "Sunomono", price: "R$ 10,00" },
      { name: "Guioza (4 un.)", price: "R$ 10,00" },
      { name: "Rolinho Primavera (4 un.)", price: "R$ 12,00" },
      { name: "Tempurá de Camarão", price: "R$ 12,00" }
    ]
  },
  {
    title: "Temakis",
    items: [
      { name: "Temaki (Skin, California, Kani)", price: "R$ 16,00" },
      { name: "Temaki Salmão", price: "R$ 18,00", description: "Filadélfia, Grelhado, Hot ou Empanado" }
    ]
  },
  {
    title: "Poke",
    items: [
      { name: "Poke Pequeno", price: "R$ 25,00" },
      { name: "Poke Grande", price: "R$ 38,00" }
    ]
  },
  {
    title: "Sushi",
    items: [
      { name: "Hossomaki (8 un.)", price: "R$ 13,00", description: "Salmão Grelhado, Kani e Pepino" },
      { name: "Niguiri (4 un.)", price: "R$ 13,00", description: "Salmão, Skin, Kani e Maçaricado" },
      { name: "Joe (4 un.)", price: "R$ 13,00", description: "Salmão, Camarão, Maracujá e E Especial" },
      { name: "Uramaki (10 un.)", price: "R$ 16,00", description: "Filadélfia, Skin, Grelhado, Kani, Patê, California, Camarão" },
      { name: "Sashimi (4 un.)", price: "R$ 13,00" }
    ]
  },
  {
    title: "Hot e Sobremesa",
    items: [
      { name: "Hot Roll de Kani (10 un.)", price: "R$ 10,00" },
      { name: "Hot Salmão Grelhado (10 un.)", price: "R$ 12,00" },
      { name: "Hot Salmão Cru (10 un.)", price: "R$ 14,00" },
      { name: "Hot de Camarão (10 un.)", price: "R$ 15,00" },
      { name: "Combo Hot (20 un. Hot + 1 Temaki Hot)", price: "R$ 33,00" },
      { name: "Sushiburguer (Grelhado ou Cru)", price: "R$ 20,00" },
      { name: "Hot Banana (8 un.)", price: "R$ 12,00" },
      { name: "Hot Romeu e Julieta", price: "R$ 14,00" },
      { name: "Joe Goiaba (4 un.)", price: "R$ 12,00" },
      { name: "Uramaki Romeu e Julieta", price: "R$ 15,00" }
    ]
  },
  {
    title: "Pratos Quentes",
    items: [
      { name: "Yakisoba Vegetariano", price: { small: "R$ 14,00", large: "R$ 22,00" } },
      { name: "Yakisoba Tradicional (Carne, Frango ou Misto)", price: { small: "R$ 17,00", large: "R$ 28,00" } },
      { name: "Yakisoba do Mar (Salmão, Camarão ou Salmão)", price: { small: "R$ 20,00", large: "R$ 30,00" } },
      { name: "Yakisoba Especial (Carne, Frango, Camarão e Salmão)", price: { small: "R$ 23,00", large: "R$ 35,00" } },
      { name: "Frango Xadrez", price: { small: "R$ 17,00", large: "R$ 27,00" } },
      { name: "Yakimeshi (Bacon, Carne, Frango)", price: { small: "R$ 17,00", large: "R$ 27,00" } },
      { name: "Teppan de Salmão", price: "R$ 38,00" }
    ]
  },
  {
    title: "Porções",
    items: [
      { name: "Frango c/ Fritas", price: "R$ 20,00" },
      { name: "Camarão c/ Fritas", price: "R$ 22,00" },
      { name: "Peixe c/ Fritas", price: "R$ 22,00" },
      { name: "Camarão Recheado (6 un.)", price: "R$ 28,00" }
    ]
  },
  {
    title: "Menu Degustação",
    items: [
      { name: "Degustação Mista", price: "R$ 35,00", description: "1 Yakisoba de Carne + 1 Uramaki Filadélfia + 1 Hot Roll + Sunomono" },
      { name: "Degustação Sushi", price: "R$ 35,00", description: "Combinado de Salmão (12 peças) + 1 Hot Roll + Sunomono" },
      { name: "Pratos Quentes", price: "R$ 35,00", description: "1 Yakisoba de Carne + 1 Frango Xadrez + 4 Rolinhos Primavera + Sunomono" }
    ]
  },
  {
    title: "Combinados",
    items: [
      { name: "Mini de Salmão (12 peças)", price: "R$ 28,00", description: "4 Sashimi, 4 Filadélfia, 2 Niguiri, 2 Joe" },
      { name: "50 peças", price: "R$ 60,00", description: "8 Uramaki Salmão, Kani, Grelha e Skin, 8 Hossomaki Salmão, 10 Hot" },
      { name: "Salmão 34 peças", price: "R$ 65,00", description: "8 Niguiri, 8 Joe, 8 Hossomaki, 10 Uramaki" },
      { name: "Família 80 peças", price: "R$ 90,00", description: "8 Uramaki Salmão, Skin, Kani, Grelhado, California, Camarão, 8 Hossomaki Salmão, Kani, Pepino, 10 Hot Roll" }
    ]
  }
];
