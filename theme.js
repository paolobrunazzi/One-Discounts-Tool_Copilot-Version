const dict = {
  en:{
    home:"Home", section:"Section", theme:"Theme", language:"Language",
    discounts:"Discounts Calculator", targetBonus:"Target Bonus Calculator",
    financial:"Financial Discount Simulator", matrix:"Financial Discount Matrix",
    priceExtractor:"Price Extractor",
    whPrice:"WH Price", productCost:"Product Cost", srp:"SRP Price",
    totalDiscount:"Total Discount", netFinal:"Net Final Price",
    addStep:"+ Add step", commercial:"Commercial Discount", promo:"Promo Discount",
    trade:"Trade Discount", tb:"Target Bonus Discount", fin:"Financial Discount",
    other:"Other", vat:"VAT %", country:"Country",
    marginSim:"Margin Simulator", whsDisc:"WHS Discount", retDisc:"Retail Discount",
    myMargin:"My margin", retailerMargin:"Retailer margin", reset:"Reset",
    waterfall:"Margin Waterfall", table:"Table", chart:"Chart",
    retailerWf:"Retailer waterfall", companyWf:"Company waterfall",
    prevNS:"Previous Year Net Sales", expected:"Expected Current Year Result",
    basePayout:"Base Payout %", target:"Target", nsGrowth:"NS Growth",
    disc:"Discount %", nnsImpact:"NNS Impact",
    deltaLY:"Delta vs LY", deltaPrev:"Delta vs prev. step", growthPrev:"Growth % vs prev.",
    landing:"Landing target based on expected result", suggested:"Suggested %",
    sellerCountry:"Seller country", buyerCountry:"Buyer country",
    currency:"Invoice currency", payTerms:"Payment terms (days)",
    earlyDays:"Early payment (days)", directDebit:"Direct debit",
    riskSpread:"Risk spread", finSpread:"Financing spread",
    recommendedRange:"Recommended range",
    sellerMin:"Estimated minimum for seller", clientMax:"Max financial benefit for client",
    suggestedD:"Suggested discount", negZone:"Negotiation zone",
    formula:"Theoretical formula", calc:"Numerical calculation",
    variables:"Variables used", explanation:"Terms explained",
    seller:"Seller", client:"Client", ideal:"Suggested",
    links:"Product / listing URLs (one per line)",
    mode:"Mode", auto:"Auto", productPage:"Product page", listing:"Listing",
    maxOut:"Max total results", maxPages:"Max pages",
    extract:"Extract", export:"Export XLSX",
    site:"Site", brand:"Brand", model:"Model", sku:"SKU",
    price:"Current price", startPrice:"Start price", discount:"Discount", link:"Link",
    loading:"Loading...", noData:"No data yet."
  },
  it:{
    home:"Home", section:"Sezione", theme:"Tema", language:"Lingua",
    discounts:"Discounts Calculator", targetBonus:"Target Bonus Calculator",
    financial:"Financial Discount Simulator", matrix:"Financial Discount Matrix",
    priceExtractor:"Price Extractor",
    whPrice:"Prezzo WH", productCost:"Costo prodotto", srp:"Prezzo SRP",
    totalDiscount:"Sconto totale", netFinal:"Prezzo netto finale",
    addStep:"+ Aggiungi step", commercial:"Commercial Discount", promo:"Promo Discount",
    trade:"Trade Discount", tb:"Target Bonus Discount", fin:"Financial Discount",
    other:"Altro", vat:"IVA %", country:"Paese",
    marginSim:"Simulatore margine", whsDisc:"Sconto WHS", retDisc:"Sconto Retail",
    myMargin:"Mio margine", retailerMargin:"Margine rivenditore", reset:"Reset",
    waterfall:"Waterfall margini", table:"Tabella", chart:"Grafico",
    retailerWf:"Waterfall retailer", companyWf:"Waterfall azienda",
    prevNS:"Net Sales anno precedente", expected:"Risultato atteso anno corrente",
    basePayout:"% Payout base", target:"Target", nsGrowth:"Crescita NS",
    disc:"Sconto %", nnsImpact:"Impatto NNS",
    deltaLY:"Delta vs A.P.", deltaPrev:"Delta vs step prec.", growthPrev:"Crescita % vs prec.",
    landing:"Target di atterraggio in base al risultato atteso", suggested:"% suggerita",
    sellerCountry:"Paese venditore", buyerCountry:"Paese cliente",
    currency:"Valuta fattura", payTerms:"Termini pagamento (gg)",
    earlyDays:"Giorni pagamento anticipato", directDebit:"Addebito diretto",
    riskSpread:"Spread rischio", finSpread:"Spread finanziamento",
    recommendedRange:"Range consigliato",
    sellerMin:"Minimo economico stimato (venditore)", clientMax:"Massimo beneficio finanziario (cliente)",
    suggestedD:"Sconto suggerito", negZone:"Zona negoziale",
    formula:"Formula teorica", calc:"Calcolo numerico",
    variables:"Variabili utilizzate", explanation:"Spiegazione termini",
    seller:"Venditore", client:"Cliente", ideal:"Suggerito",
    links:"Link prodotto / listing (uno per riga)",
    mode:"Modalita", auto:"Auto", productPage:"Pagina prodotto", listing:"Listing",
    maxOut:"Max risultati totali", maxPages:"Max pagine",
    extract:"Estrai", export:"Esporta XLSX",
    site:"Sito", brand:"Brand", model:"Modello", sku:"SKU",
    price:"Prezzo attuale", startPrice:"Prezzo di partenza", discount:"Sconto", link:"Link",
    loading:"Caricamento...", noData:"Nessun dato."
  }
};
export function currentLang(){ return localStorage.getItem("odt_lang") || "it"; }
export function setLang(l){ localStorage.setItem("odt_lang", l); applyI18n(); }
export function t(k){ return dict[currentLang()]?.[k] ?? dict.en[k] ?? k; }
export function applyI18n(){
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const k = el.getAttribute("data-i18n"); el.textContent = t(k);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
}
