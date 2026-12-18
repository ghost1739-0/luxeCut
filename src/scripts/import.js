import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// Hedef Supabase projesi. Anahtarlar ASLA koda yazılmaz; ortam değişkeninden okunur:
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node src/scripts/import.js
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("SUPABASE_URL ve SUPABASE_SERVICE_ROLE_KEY ortam değişkenleri gerekli.");
  process.exit(1);
}
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// backup.json oku
const backup = JSON.parse(fs.readFileSync("backups/backup.json", "utf-8"));

async function run() {
  for (const table in backup) {
    const rows = backup[table];

    console.log(`Importing ${table} -> ${rows.length} rows`);

    if (!rows || rows.length === 0) continue;

    // ⚠️ batch insert (daha stabil)
    const chunkSize = 500;

    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize);

      const { error } = await supabase
        .from(table)
        .insert(chunk);

      if (error) {
        console.log(`❌ ${table}:`, error.message);
      } else {
        console.log(`✔ ${table} chunk ${i / chunkSize + 1}`);
      }
    }
  }

  console.log("🎉 ALL DATA IMPORTED");
}

run();