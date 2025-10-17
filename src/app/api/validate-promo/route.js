import PACKAGES from "../../../data/packages.json";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const code = (searchParams.get("code") || "").toUpperCase().trim();
    const price = Number(searchParams.get("price") || 0);

    if (!code) return new Response(JSON.stringify({ ok: false, message: "No code" }), { status: 400 });

    const promos = PACKAGES.promos || {};
    const promo = promos[code];
    if (!promo) return new Response(JSON.stringify({ ok: false, message: "Invalid code" }), { status: 200 });

    let discount = 0;
    if (promo.type === "percent") discount = (price * promo.value) / 100;
    else discount = promo.value;

    return new Response(JSON.stringify({ ok: true, code, discount, total: Math.max(0, price - discount) }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, message: err.message }), { status: 500 });
  }
}
