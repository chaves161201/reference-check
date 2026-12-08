import { v4 as uuid } from "uuid";
import { addDays, format } from "date-fns";
import { getDb } from "./schema";

export function seedDatabase() {
  const db = getDb();
  const existing = db.prepare("SELECT COUNT(*) as c FROM restaurants").get() as { c: number };
  if (existing.c > 0) return;

  const now = new Date().toISOString();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // --- Restaurants ---
  const olgaId = uuid();
  const papilaId = uuid();

  db.prepare(`INSERT INTO restaurants (id, slug, name, description, logo_url, cover_url, positioning, discount_percentage) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    olgaId, "olga-ri", "Olga Ri",
    "Alimentação saudável com ingredientes frescos e combinações criativas. Saladas, bowls e wraps feitos na hora.",
    "/images/restaurants/olga-ri-logo.png",
    "/images/restaurants/olga-ri-cover.jpg",
    "Alimentação saudável", 10
  );

  db.prepare(`INSERT INTO restaurants (id, slug, name, description, logo_url, cover_url, positioning, discount_percentage) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    papilaId, "papila-deli", "Papila Deli",
    "Alimentação variada com diferentes categorias gastronômicas. De pokes a burgers, passando por sushi, wok e açaí.",
    "/images/restaurants/papila-deli-logo.png",
    "/images/restaurants/papila-deli-cover.jpg",
    "Alimentação variada", 12
  );

  // --- Units: Olga Ri ---
  const olgaUnits: { id: string; name: string; address: string; lat: number; lng: number }[] = [
    { id: uuid(), name: "Jardins", address: "Rua Oscar Freire, 523 - Jardins, São Paulo - SP", lat: -23.5625, lng: -46.6690 },
    { id: uuid(), name: "Vila Olímpia", address: "Rua Funchal, 160 - Vila Olímpia, São Paulo - SP", lat: -23.5950, lng: -46.6860 },
    { id: uuid(), name: "Pinheiros", address: "Rua dos Pinheiros, 870 - Pinheiros, São Paulo - SP", lat: -23.5670, lng: -46.6910 },
    { id: uuid(), name: "Vila Leopoldina", address: "Av. Dr. Gastão Vidigal, 1946 - Vila Leopoldina, São Paulo - SP", lat: -23.5250, lng: -46.7350 },
    { id: uuid(), name: "Haddock Lobo", address: "Rua Haddock Lobo, 586 - Cerqueira César, São Paulo - SP", lat: -23.5580, lng: -46.6680 },
  ];

  const insertUnit = db.prepare(`INSERT INTO restaurant_units (id, restaurant_id, name, address, latitude, longitude, delivery_radius_km) VALUES (?, ?, ?, ?, ?, ?, ?)`);
  for (const u of olgaUnits) {
    insertUnit.run(u.id, olgaId, u.name, u.address, u.lat, u.lng, 5);
  }

  // --- Units: Papila Deli ---
  const papilaUnits: { id: string; name: string; address: string; lat: number; lng: number }[] = [
    { id: uuid(), name: "Itaim Bibi", address: "Rua Joaquim Floriano, 466 - Itaim Bibi, São Paulo - SP", lat: -23.5860, lng: -46.6760 },
    { id: uuid(), name: "Vila Leopoldina", address: "Av. Dr. Gastão Vidigal, 2010 - Vila Leopoldina, São Paulo - SP", lat: -23.5255, lng: -46.7345 },
    { id: uuid(), name: "Shopping Eldorado", address: "Av. Rebouças, 3970 - Pinheiros, São Paulo - SP", lat: -23.5730, lng: -46.6960 },
    { id: uuid(), name: "Pinheiros", address: "Rua dos Pinheiros, 620 - Pinheiros, São Paulo - SP", lat: -23.5665, lng: -46.6900 },
    { id: uuid(), name: "Vila Mariana", address: "Rua Domingos de Morais, 2564 - Vila Mariana, São Paulo - SP", lat: -23.5980, lng: -46.6360 },
    { id: uuid(), name: "Jardins", address: "Alameda Lorena, 1444 - Jardins, São Paulo - SP", lat: -23.5640, lng: -46.6670 },
    { id: uuid(), name: "Brooklin", address: "Av. Santo Amaro, 1386 - Brooklin, São Paulo - SP", lat: -23.6100, lng: -46.6730 },
    { id: uuid(), name: "Centro", address: "Rua Barão de Itapetininga, 275 - Centro, São Paulo - SP", lat: -23.5430, lng: -46.6400 },
    { id: uuid(), name: "Perdizes", address: "Rua Cardoso de Almeida, 788 - Perdizes, São Paulo - SP", lat: -23.5340, lng: -46.6790 },
  ];

  for (const u of papilaUnits) {
    insertUnit.run(u.id, papilaId, u.name, u.address, u.lat, u.lng, 5);
  }

  // --- Categories: Olga Ri ---
  const insertCat = db.prepare(`INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES (?, ?, ?, ?)`);
  const olgaCats = [
    { id: uuid(), name: "Saladas", order: 1 },
    { id: uuid(), name: "Bowls", order: 2 },
    { id: uuid(), name: "Wraps", order: 3 },
    { id: uuid(), name: "Bebidas", order: 4 },
  ];
  for (const c of olgaCats) insertCat.run(c.id, olgaId, c.name, c.order);

  // --- Categories: Papila Deli ---
  const papilaCats = [
    { id: uuid(), name: "Papila Poke", order: 1 },
    { id: uuid(), name: "Papila Fresh", order: 2 },
    { id: uuid(), name: "Papila Wrap", order: 3 },
    { id: uuid(), name: "Papila Sushi", order: 4 },
    { id: uuid(), name: "Papila Wok", order: 5 },
    { id: uuid(), name: "Papila Burger", order: 6 },
    { id: uuid(), name: "Papila Açaí", order: 7 },
    { id: uuid(), name: "Papila Doce", order: 8 },
    { id: uuid(), name: "Papila Caseira", order: 9 },
    { id: uuid(), name: "Papila Torta", order: 10 },
    { id: uuid(), name: "Papila Temaki", order: 11 },
  ];
  for (const c of papilaCats) insertCat.run(c.id, papilaId, c.name, c.order);

  // --- Menu Items ---
  const insertItem = db.prepare(`INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, image_url, tags, customizable, available) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  const catId = (cats: typeof olgaCats, name: string) => cats.find(c => c.name === name)!.id;

  // Olga Ri items
  const olgaItems: { cat: string; name: string; desc: string; price: number; tags: string; cust: number }[] = [
    { cat: "Saladas", name: "Kale Avocado", desc: "Mix de kale, abacate, grão-de-bico crocante, tomate cereja e molho tahine", price: 42.90, tags: "vegano,saudável", cust: 1 },
    { cat: "Saladas", name: "Kale Caesar", desc: "Kale orgânica, croutons artesanais, parmesão e molho caesar especial", price: 39.90, tags: "saudável", cust: 1 },
    { cat: "Saladas", name: "Crispy Caesar", desc: "Mix de folhas, frango crispy, croutons, parmesão e molho caesar", price: 41.90, tags: "saudável,proteína", cust: 1 },
    { cat: "Bowls", name: "Frango Caprese", desc: "Frango grelhado, muçarela de búfala, tomate, rúcula e pesto", price: 44.90, tags: "proteína,saudável", cust: 1 },
    { cat: "Bowls", name: "Mignon Blue Cheese", desc: "Mignon grelhado, blue cheese, mix de folhas, nozes e redução balsâmica", price: 52.90, tags: "premium,proteína", cust: 0 },
    { cat: "Bowls", name: "Missô Bowl com Frango Crispy", desc: "Arroz japonês, frango crispy, edamame, cenoura, pepino e molho missô", price: 46.90, tags: "proteína,oriental", cust: 1 },
    { cat: "Bowls", name: "Cogumelo Tofu", desc: "Mix de cogumelos salteados, tofu grelhado, quinoa e molho teriyaki", price: 43.90, tags: "vegano,proteína vegetal", cust: 1 },
    { cat: "Bowls", name: "Churrasco de Legumes com Frango", desc: "Legumes grelhados, frango desfiado, arroz integral e chimichurri", price: 45.90, tags: "proteína,saudável", cust: 1 },
    { cat: "Bowls", name: "Salmão Pesto", desc: "Salmão grelhado, pesto de manjericão, arroz negro e legumes", price: 54.90, tags: "premium,omega-3", cust: 0 },
    { cat: "Bowls", name: "Avocado Salmão", desc: "Salmão marinado, abacate, arroz japonês, edamame e gergelim", price: 52.90, tags: "premium,omega-3", cust: 0 },
    { cat: "Wraps", name: "Kale Caesar Wrap", desc: "Tortilha integral, kale, frango grelhado, parmesão e molho caesar", price: 36.90, tags: "saudável,prático", cust: 1 },
    { cat: "Wraps", name: "Frango Pesto Parm", desc: "Tortilha, frango grelhado, pesto, parmesão e tomate seco", price: 38.90, tags: "proteína,prático", cust: 1 },
    { cat: "Wraps", name: "Fusilli Caprese", desc: "Tortilha com fusilli, muçarela, tomate e manjericão fresco", price: 37.90, tags: "vegetariano,prático", cust: 0 },
    { cat: "Bebidas", name: "Suco Verde", desc: "Couve, maçã verde, gengibre e limão", price: 14.90, tags: "vegano,detox", cust: 0 },
    { cat: "Bebidas", name: "Limonada", desc: "Limonada fresca com hortelã", price: 12.90, tags: "vegano,refrescante", cust: 0 },
    { cat: "Bebidas", name: "Água de Coco", desc: "Água de coco natural", price: 9.90, tags: "vegano,natural", cust: 0 },
  ];

  for (const item of olgaItems) {
    insertItem.run(uuid(), olgaId, catId(olgaCats, item.cat), item.name, item.desc, item.price, null, item.tags, item.cust, 1);
  }

  // Papila Deli items
  const papilaItems: { cat: string; name: string; desc: string; price: number; tags: string }[] = [
    { cat: "Papila Poke", name: "Poke Salmão", desc: "Salmão fresco, arroz japonês, manga, pepino, edamame e molho shoyu", price: 42.90, tags: "omega-3,saudável" },
    { cat: "Papila Poke", name: "Poke Atum", desc: "Atum fresco, arroz, abacate, cenoura, gergelim e molho ponzu", price: 44.90, tags: "omega-3,premium" },
    { cat: "Papila Poke", name: "Poke Vegano", desc: "Tofu marinado, arroz, manga, edamame, cenoura e molho de gengibre", price: 38.90, tags: "vegano,saudável" },
    { cat: "Papila Fresh", name: "Bowl Fresh Frango", desc: "Frango grelhado, mix de folhas, grão-de-bico, tomate e molho de ervas", price: 36.90, tags: "proteína,saudável" },
    { cat: "Papila Fresh", name: "Bowl Fresh Camarão", desc: "Camarões salteados, mix de folhas, abacate, manga e molho cítrico", price: 44.90, tags: "frutos do mar,premium" },
    { cat: "Papila Wrap", name: "Wrap Chicken Pesto", desc: "Tortilha integral, frango desfiado, pesto, rúcula e tomate seco", price: 32.90, tags: "proteína,prático" },
    { cat: "Papila Wrap", name: "Wrap Veggie", desc: "Tortilha, hummus, legumes grelhados, rúcula e queijo cottage", price: 29.90, tags: "vegetariano,saudável" },
    { cat: "Papila Sushi", name: "Combo Salmão 10pcs", desc: "10 peças variadas de salmão: nigiri, uramaki e hossomaki", price: 52.90, tags: "japonês,premium" },
    { cat: "Papila Sushi", name: "Hot Roll", desc: "8 peças de hot roll de salmão com cream cheese empanado", price: 34.90, tags: "japonês,quente" },
    { cat: "Papila Wok", name: "Yakisoba Frango", desc: "Macarrão salteado com frango, legumes e molho shoyu especial", price: 36.90, tags: "oriental,quente" },
    { cat: "Papila Wok", name: "Pad Thai Camarão", desc: "Pad thai com camarões, amendoim, broto de feijão e limão", price: 42.90, tags: "oriental,premium" },
    { cat: "Papila Burger", name: "Smash Burger", desc: "Pão brioche, smash de blend bovino, cheddar, cebola caramelizada e molho especial", price: 34.90, tags: "comfort food" },
    { cat: "Papila Burger", name: "Chicken Burger", desc: "Pão brioche, frango crispy, maionese de ervas, alface e tomate", price: 32.90, tags: "frango,prático" },
    { cat: "Papila Açaí", name: "Açaí Tradicional", desc: "Açaí batido com banana, granola, mel e frutas da estação", price: 24.90, tags: "energia,doce" },
    { cat: "Papila Açaí", name: "Açaí Premium", desc: "Açaí puro com morango, banana, granola, leite ninho e nutella", price: 32.90, tags: "premium,doce" },
    { cat: "Papila Doce", name: "Brownie", desc: "Brownie de chocolate belga com nozes", price: 16.90, tags: "doce,chocolate" },
    { cat: "Papila Doce", name: "Cookie", desc: "Cookie artesanal de chocolate com gotas", price: 12.90, tags: "doce,lanche" },
    { cat: "Papila Caseira", name: "Frango Grelhado com Arroz", desc: "Peito de frango grelhado, arroz integral, feijão e salada", price: 34.90, tags: "caseiro,proteína" },
    { cat: "Papila Caseira", name: "Filé Mignon", desc: "Filé mignon grelhado com arroz, batata rústica e salada verde", price: 46.90, tags: "premium,proteína" },
    { cat: "Papila Torta", name: "Torta de Frango", desc: "Torta caseira de frango com massa crocante", price: 14.90, tags: "lanche,caseiro" },
    { cat: "Papila Torta", name: "Torta de Palmito", desc: "Torta caseira de palmito com massa folhada", price: 14.90, tags: "vegetariano,lanche" },
    { cat: "Papila Temaki", name: "Temaki Salmão", desc: "Temaki de salmão fresco com cream cheese e cebolinha", price: 28.90, tags: "japonês,prático" },
    { cat: "Papila Temaki", name: "Temaki Atum", desc: "Temaki de atum fresco com cebolinha e gergelim", price: 30.90, tags: "japonês,omega-3" },
  ];

  for (const item of papilaItems) {
    insertItem.run(uuid(), papilaId, catId(papilaCats, item.cat), item.name, item.desc, item.price, null, item.tags, 0, 1);
  }

  // --- Users ---
  const userId = "demo-user-id";
  const adminId = "demo-admin-id";
  const insertUser = db.prepare(`INSERT INTO users (id, name, email, password_hash, role, address, latitude, longitude, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  insertUser.run(userId, "Maria Silva", "maria@demo.com", "demo123", "consumer", "Av. Paulista, 1000 - Bela Vista, São Paulo - SP", -23.5635, -46.6544, now);
  insertUser.run(adminId, "Admin", "admin@demo.com", "admin123", "admin", null, null, null, now);

  // --- Demo meal plan ---
  const planId = uuid();
  const olgaUnit = olgaUnits[0].id;
  const papilaUnit = papilaUnits[0].id;

  // Grab some item IDs
  const getItemId = (name: string) => {
    const row = db.prepare("SELECT id FROM menu_items WHERE name = ?").get(name) as { id: string } | undefined;
    return row?.id ?? uuid();
  };

  const mealDefs: { dayOffset: number; time: string; restaurant: string; unit: string; item: string; status: string; payStatus: string }[] = [
    { dayOffset: 0, time: "12:00", restaurant: olgaId, unit: olgaUnit, item: "Frango Pesto Parm", status: "delivered", payStatus: "paid" },
    { dayOffset: 1, time: "12:30", restaurant: papilaId, unit: papilaUnit, item: "Poke Salmão", status: "preparing", payStatus: "paid" },
    { dayOffset: 2, time: "12:00", restaurant: olgaId, unit: olgaUnit, item: "Kale Avocado", status: "scheduled", payStatus: "paid" },
    { dayOffset: 3, time: "13:00", restaurant: papilaId, unit: papilaUnit, item: "Yakisoba Frango", status: "scheduled", payStatus: "paid" },
    { dayOffset: 4, time: "12:30", restaurant: papilaId, unit: papilaUnit, item: "Wrap Chicken Pesto", status: "cancelled", payStatus: "refunded" },
  ];

  let totalOriginal = 0;
  const mealRows: { id: string; price: number; date: string; time: string; rId: string; uId: string; mId: string; status: string; payStatus: string }[] = [];

  for (const m of mealDefs) {
    const menuItemId = getItemId(m.item);
    const priceRow = db.prepare("SELECT price FROM menu_items WHERE id = ?").get(menuItemId) as { price: number } | undefined;
    const price = priceRow?.price ?? 39.90;
    totalOriginal += price;
    mealRows.push({
      id: uuid(),
      price,
      date: format(addDays(today, m.dayOffset), "yyyy-MM-dd"),
      time: m.time,
      rId: m.restaurant,
      uId: m.unit,
      mId: menuItemId,
      status: m.status,
      payStatus: m.payStatus,
    });
  }

  const discountPct = 10;
  const totalDiscount = totalOriginal * (discountPct / 100);
  const totalFinal = totalOriginal - totalDiscount;

  db.prepare(`INSERT INTO meal_plans (id, user_id, status, payment_mode, total_original, total_discount, total_final, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    planId, userId, "confirmed", "prepaid", totalOriginal, totalDiscount, totalFinal, now, now
  );

  const insertMeal = db.prepare(`INSERT INTO meal_items (id, meal_plan_id, user_id, restaurant_id, unit_id, menu_item_id, scheduled_date, scheduled_time, price, status, payment_status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  for (const row of mealRows) {
    insertMeal.run(row.id, planId, userId, row.rId, row.uId, row.mId, row.date, row.time, row.price, row.status, row.payStatus, now);
  }

  // Credit from cancelled meal
  const cancelledMeal = mealRows.find(m => m.status === "cancelled");
  if (cancelledMeal) {
    const creditId = uuid();
    db.prepare(`INSERT INTO credits (id, user_id, restaurant_id, amount, source_order_id, used_in_order_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`).run(
      creditId, userId, cancelledMeal.rId, cancelledMeal.price, cancelledMeal.id, null, now
    );
    db.prepare(`INSERT INTO credit_transactions (id, user_id, restaurant_id, type, amount, balance_after, description, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      uuid(), userId, cancelledMeal.rId, "credit", cancelledMeal.price, cancelledMeal.price, "Crédito por cancelamento de refeição", cancelledMeal.id, now
    );
  }
}
