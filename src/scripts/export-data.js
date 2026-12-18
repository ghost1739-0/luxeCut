import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// Anahtarlar ASLA koda yazılmaz; ortam değişkeninden okunur:
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node src/scripts/export-data.js
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("SUPABASE_URL ve SUPABASE_SERVICE_ROLE_KEY ortam değişkenleri gerekli.");
  process.exit(1);
}
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const tables = [
  "appointments",
  "barbers",
  "coupons",
  "holidays",
  "profiles",
  "reviews",
  "services",
  "user_roles",
  "working_hours"
];

async function run() {
  // 🔥 FIX: JS için güvenli obje tanımı
  const dump = {};

  for (const t of tables) {
    console.log(`Exporting: ${t}`);

    const { data, error } = await supabase
      .from(t)
      .select("*");

    if (error) {
      console.log(`❌ ${t}:`, error.message);
      continue;
    }

    dump[t] = data || [];
    console.log(`✔ ${t}: ${data?.length || 0} rows`);
  }

  fs.mkdirSync("backups", { recursive: true }); // backups/ klasörü .gitignore'dadır
  fs.writeFileSync(
    "backups/backup.json",
    JSON.stringify(dump, null, 2)
  );

  console.log("🎉 DONE → backups/backup.json oluştu (müşteri verisi içerir, ASLA commit etmeyin)");
}

run();