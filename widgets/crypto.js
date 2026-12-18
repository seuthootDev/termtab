import { h } from "../shell/dom.js";
import { uiLanguage } from "../lib/i18n.js";
import { getJson, isObj, isNum, bad, nf, noData } from "./net.js";

const API = "https://api.coingecko.com/api/v3/simple/price";
const TICKER = { bitcoin: "BTC", ethereum: "ETH", solana: "SOL", dogecoin: "DOGE", ripple: "XRP", cardano: "ADA", litecoin: "LTC", tether: "USDT", nano: "XNO" };
const ids = (s) => (Array.isArray(s.coins) ? s.coins : []).map((c) => String(c).trim().toLowerCase()).filter((c) => /^[a-z0-9-]+$/.test(c));
const vsOf = (s) => (/^[a-z]{3,5}$/i.test(s.vs ?? "") ? s.vs.toLowerCase() : "usd");

/** Pure: the ticker shown for a CoinGecko id ("bitcoin" -> "BTC"; ids not in the table are upper-cased). */
export const tickerOf = (id) => TICKER[id] ?? id.toUpperCase();

export function buildUrl(s) {
  return `${API}?ids=${ids(s).join(",")}&vs_currencies=${vsOf(s)}&include_24hr_change=true`;
}

/** Pure: "$96,410" style price for any magnitude (prices below 1 keep up to four significant digits). */
export function formatPrice(price, vs, lang) {
  const digits = price >= 100 ? 0 : 2;
  const opts = price < 1
    ? { maximumSignificantDigits: 4 }
    : { maximumFractionDigits: digits, minimumFractionDigits: digits };
  try {
    return nf(lang, { style: "currency", currency: vs.toUpperCase(), ...opts }).format(price);
  } catch {
    return `${nf(lang, opts).format(price)} ${vs.toUpperCase()}`;
  }
}

// The 24 h change as shown, to one decimal: a change that rounds to zero (-0.04) is 0, not -0.
const shownChange = (c) => Number(c.toFixed(1));

/** Pure: "+0.8%" / "-1.3%" / "+0.0%", or "—" when CoinGecko sent no 24 h change. */
export const changeText = (c) => {
  if (!isNum(c)) return "—";
  const r = shownChange(c);
  return `${r >= 0 ? "+" : ""}${r.toFixed(1)}%`;
};

/** Pure: the colour class for the shown change, so "+0.0%" is never drawn as a loss. */
export const changeClass = (c) => (!isNum(c) ? "dim" : shownChange(c) >= 0 ? "g" : "r");

export default {
  meta: { id: "crypto", category: "info", size: "small", source: "src_coingecko", command: () => "coins" },
  defaults: { coins: ["bitcoin", "ethereum", "solana", "dogecoin"], vs: "usd" },
  ttlMs: 5 * 60 * 1000,
  fetch: (settings) => getJson(buildUrl(settings)),
  // CoinGecko leaves unknown ids out of its answer: those come back as { id, unknown: true }.
  // Throws only when no requested coin is known.
  parse(raw, settings) {
    if (!isObj(raw)) throw bad("crypto");
    let vs = null;
    const coins = Object.entries(raw).map(([id, v]) => {
      if (!isObj(v)) throw bad("crypto");
      const priceKey = Object.keys(v).find((k) => !k.endsWith("_24h_change"));
      if (!priceKey || !isNum(v[priceKey])) throw bad("crypto");
      vs = priceKey;
      const change = v[`${priceKey}_24h_change`];
      return { id, price: v[priceKey], change: isNum(change) ? change : null };
    });
    if (!coins.length) throw bad("crypto");
    const missing = settings ? ids(settings).filter((id) => !Object.hasOwn(raw, id)) : [];
    return { vs, coins: [...coins, ...[...new Set(missing)].map((id) => ({ id, unknown: true }))] };
  },
  render(el, ctx) {
    const { t, data: d } = ctx;
    if (noData(el, ctx)) return;
    const lang = uiLanguage();
    const order = ids(ctx.settings);
    const coins = [...d.coins].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    el.append(h("ul", {}, ...coins.map((c) => h("li", { class: "row" },
      h("span", { class: "y" }, tickerOf(c.id)),
      c.unknown
        ? h("span", { class: "dim" }, t("cryptoUnknown"))
        : h("span", { class: "num" }, formatPrice(c.price, d.vs, lang), " ",
          h("span", { class: changeClass(c.change) }, changeText(c.change)))))));
  },
  settingsForm(settings, t) {
    const coins = h("input", { class: "inp", type: "text", "aria-label": t("cryptoCoins") });
    coins.value = (settings.coins ?? []).join(", ");
    const vs = h("input", { class: "inp", type: "text", maxlength: 5, "aria-label": t("cryptoVs") });
    vs.value = settings.vs ?? "usd";
    const msg = h("div", { class: "r", role: "alert" });
    const form = h("form", { class: "form" },
      h("label", {}, t("cryptoCoins"), coins), h("label", {}, t("cryptoVs"), vs), msg,
      h("div", { class: "acts" }, h("button", { type: "submit", class: "sbtn" }, t("save"))));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const next = { ...settings, coins: coins.value.split(/[\s,]+/).filter(Boolean), vs: vs.value.trim() };
      if (!ids(next).length || ids(next).length !== next.coins.length || !/^[a-z]{3,5}$/i.test(next.vs)) {
        msg.textContent = t("cryptoBad");
        return;
      }
      form.dispatchEvent(new CustomEvent("save", { detail: { ...next, coins: ids(next).slice(0, 10), vs: vsOf(next) } }));
    });
    return form;
  },
};
