import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = process.env.APP_URL
  ? null
  : await preview({
      preview: { host: "127.0.0.1", port: 4182, strictPort: true },
    });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  p.setDefaultTimeout(12000);
  p.on("pageerror", console.error);
  const click = (text) => p.getByText(text, { exact: true }).first().click();
  const shot = async (name) => {
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, (img) => img.decode()));
    });
    await p.screenshot({ path: "screenshots/" + name + ".png" });
  };
  await p.goto(process.env.APP_URL || "http://127.0.0.1:4182/");
  await p.locator("article").first().waitFor();
  console.log(
    await p
      .locator("main")
      .innerText()
      .then((s) => s.slice(0, 240)),
  );
  await shot("utama");
  await click("2"); await p.waitForURL(/hal=2/);
  assert.match(p.url(), /hal=2/);
  await click("Makan Siang"); await p.waitForURL(/kategori=Lunch/);
  await p.locator("select").selectOption("rating");
  await p.locator("input").fill("zzzxxx");
  await p.getByText("Tidak ada resep yang cocok").waitFor();
  await click("Lihat semua resep"); await p.locator("article").first().waitFor();
  await p.locator("input").fill("pizza");
  await click("Classic Margherita Pizza");
  await p.locator("textarea").waitFor();
  await shot("detail");
  await click("Simpan Catatan");
  await p.getByText(/minimal 3/).waitFor();
  await p.locator(".save").click();
  await p
    .locator("textarea")
    .fill("Tambahkan daun basil segar setelah pizza keluar dari oven.");
  await click("Simpan Catatan");
  await shot("catatan");
  await click("Catatan"); await p.getByText(/Tambahkan daun/).waitFor();
  await p.reload();
  await p.getByText(/Tambahkan daun/).waitFor();
  await click("Tersimpan");
  assert.equal(await p.locator("article").count(), 1);
  await p.setViewportSize({ width: 390, height: 844 });
  await click("Jelajahi"); await p.locator(".hero").waitFor();
  await shot("ponsel");
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await p.route("https://dummyjson.com/**", (r) => r.abort());
  await p.reload();
  await p.getByText(/API gagal/).waitFor();
  await p.locator("article").first().waitFor();
  console.log("OK");
} finally {
  await browser.close();
  server?.httpServer.close();
}

