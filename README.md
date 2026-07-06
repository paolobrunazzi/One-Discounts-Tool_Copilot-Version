# One Discounts Tool

Strumento interno decisionale per team Commercial, Finance, Credit Management, Pricing e Business Planning.

## Sezioni
- **Discounts Calculator** — Gross-to-net + margin waterfall
- **Target Bonus Calculator** — Simulazione NS/NNS
- **Financial Discount Simulator** — Sconto pronto cassa Europa + TR
- **Financial Discount Matrix** — Matrice termini pagamento × giorni anticipati
- **Price Extractor** — Scraping prezzi retail

## Sviluppo locale

### Opzione A — Solo frontend
```bash
python -m http.server 8010
```
Apri http://localhost:8010

### Opzione B — Frontend + API (per Price Extractor)
```bash
npm install
npm install -g vercel
vercel dev
```
Apri http://localhost:3000

## Deploy su Vercel

1. Push del repo su GitHub
2. Su vercel.com → **Add New → Project** → importa il repo
3. Framework: **Other** — lascia tutto di default → **Deploy**

Ogni push su `main` triggera un deploy automatico.

## Struttura
```
/                   HTML statici + assets
/pages              Sotto-pagine
/assets/css         Stili
/assets/js          Moduli ES
/api                Funzioni serverless Vercel
```

## Note
- App pubblica (nessun login).
- Tema chiaro/scuro persistito in localStorage.
- Lingue supportate: IT / EN.
