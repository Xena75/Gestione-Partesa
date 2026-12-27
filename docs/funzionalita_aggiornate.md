# 📋 Funzionalità Aggiornate - Gestione Partesa

**Versione corrente**: v2.44.6  
**Ultimo aggiornamento**: 27 dicembre 2026

---

## Avviso Futura ONE e sola consultazione (27 dicembre 2026)

**Stato**: ✅ Applicato

- Banner permanente in alto: attività operative trasferite su Futura ONE, con pulsante **Apri Futura ONE** (`https://futura.cody-ai.cloud`, nuova scheda)
- Applicazione in sola consultazione: login, logout, ricerche, consultazione, download ed esportazioni restano disponibili
- Blocco lato server di inserimenti, modifiche, cancellazioni, caricamenti, importazioni e sincronizzazioni, comprese scritture automatiche in consultazione
- Messaggio sui tentativi di modifica: *Questa applicazione è disponibile solo per consultazione. Per le attività operative utilizza Futura ONE.*

---

## v2.44.6 — Extra placeholder Note fatturazione (9 dicembre 2026)

**Stato**: ✅ Applicato

- Campo **Note fatturazione** nel modal: placeholder *«Solo note per il controllo fatturazione — non duplicare le note di servizio»*

---

## v2.44.5 — Extra export tutti in Tabella Excel + sottotitolo (9 dicembre 2026)

**Stato**: ✅ Applicato

- **Export Excel** (`trips` / `cadhoc`) e **Export totale**: tutti generati con ExcelJS come **Tabella Excel** (filtri, righe alternate, header bloccato)
- Sottotitolo pagina `/extra`: *Gestione extra Partesa - Gestione cad-hoc e Corrispettivi Terzisti*

---

## v2.44.4 — Extra UX export, permessi Admin, €/buono (9 dicembre 2026)

**Stato**: ✅ Applicato · export tabella esteso in v2.44.5

### Export
- Pulsante unico **Export Excel** in header (dopo Nuovo viaggio); tipo in base alla tab (`trips` / `cadhoc`)
- **Export totale** (solo Admin): colonne allineate alla griglia Extra; rispetta i filtri
- Export cad-hoc: Data, Viaggio, Beneficiario, Blocchetto, Numero Buoni, €/Buono, Importo Cad-hoc
- API: `GET /api/extra/export?type=trips|cadhoc|totale` — `totale` richiede `admin`
- Formato file: Tabella Excel via ExcelJS (tutti i type da v2.44.5)

### Permessi Admin in Extra
- Pulsanti tabella **Archivia** / **Ripristina** solo Admin
- Checkbox **Archivia** nel modal solo Admin
- **Importo extra** obbligatorio solo se Extra è spuntato

### Compensi cad-hoc (€/buono)
- Visualizzazione contabile (2 decimali) + suffisso **€**
- Conferma modifica con **modal Bootstrap** (blur e/o salvataggio)

### Dipendenza
- `exceljs` per export in formato tabella

---

## v2.44.3 — Esportazione Excel per Extra/cad-hoc (24 novembre 2026)

**Stato**: ✅ Applicato · aggiornato in v2.44.4

### Funzionalità
- Esportazione Excel in `/extra` (poi unificato in header in v2.44.4)
- L'esportazione rispetta i filtri attivi

### API
- **GET** `/api/extra/export?type=trips|cadhoc|totale` (vedi v2.44.4)

### Struttura Excel - Viaggi (`type=trips`)
- Data, Viaggio, Ordine/DDT, Vettore, Colli, Note servizio, Extra, Importo, Note fatturazione, Stato

### Struttura Excel - Cad-hoc (v2.44.4)
- Data, Viaggio, Beneficiario, Blocchetto, Numero Buoni, €/Buono, Importo Cad-hoc

### Tecnico
- Utilizzo libreria `xlsx` già presente in `package.json`
- Larghezza colonne ottimizzata per leggibilità
- Gestione errori con feedback utente
- Pulsante disabilitato durante l'esportazione
- Date formattate in italiano (gg/mm/aaaa)

---

## v2.44.2 — Extra: Archivia/Ripristina solo Admin (15 novembre 2026)

**Stato**: ✅ Applicato

- In `/extra` i pulsanti **Archivia** e **Ripristina** sono visibili solo se `user.role === 'admin'` (`useAuth`)
- Modifica / Elimina restano disponibili agli utenti autenticati della pagina

---

## v2.44.1 — Extra filtri mese, vettori Attivo, pool MySQL (15 novembre 2026)

**Stato**: ✅ Applicato

### Extra `/extra`
- Filtro **Mese** (`type=month`) su `trip_date`: imposta `dataDa`/`dataA` al primo/ultimo giorno del mese (tab Viaggi, Incassi, Cad-hoc)
- Select vettori: solo `tab_vettori.Attivo=1`; se il viaggio ha già un vettore disattivato resta in elenco come “(non attivo)”

### Anagrafica vettori
- Colonna `Attivo` (`TINYINT(1)`, default 1) su `gestionelogistica.tab_vettori`
- Migrazione: `migrations/2026-11-15_tab_vettori_attivo.sql`
- UI `/gestione/tab-vettori`: filtro Stato + campo Attivo/Non attivo in create/edit; badge in tabella
- API `GET /api/gestione/tab-vettori?attivo=all|0|1`

### Dashboard
- Rimosso link **Extra / cad-hoc** dalla card Viaggi (resta in Fatturazione + Navbar)

### Stabilità MySQL
- Pool ridotti (`DB_POOL_LIMIT` / limiti bassi) e `enableKeepAlive: false` su `db-auth`, `db-gestione`, `db-employees`, `db-viaggi` per evitare `Too many connections` (login “Accesso richiesto” / Errore interno)

---

## Modulo Extra `/extra` — release UI + anagrafiche ibride (15 novembre 2026)

**Stato**: ✅ DDL · ✅ Import · ✅ UI Bootstrap · ✅ Anagrafiche ibride

### Schema
Tabelle: `extra_import_batches`, `extra_beneficiaries`, `extra_trips`, `extra_compensations`  
Migrazioni: `migrations/2026-11-15_extra_module.sql`, `migrations/2026-11-15_extra_beneficiaries_company_id.sql`  
Lib: `src/lib/data-extra.ts`, `src/lib/extra-import.ts`

### API (JWT)
| Metodo | Path | Note |
|--------|------|------|
| GET/POST | `/api/extra/beneficiaries` | lista / crea |
| GET/PUT | `/api/extra/beneficiaries/[id]` | update con `version` (409) |
| GET/POST | `/api/extra/trips` | filtri + `hasCadHoc` + `beneficiaryId` + sort |
| GET/PUT/DELETE | `/api/extra/trips/[id]` | dettaglio / update / elimina |
| PATCH | `/api/extra/trips/[id]/archive` | `{ archived, version }` |
| GET | `/api/extra/summary` | KPI allineati ai filtri |
| GET | `/api/extra/cad-hoc-summary` | riepilogo per beneficiario |
| POST | `/api/extra/import` | import Excel idempotente SHA-256 |

### UI `/extra`
- Tab: Extra/viaggi, Controllo incassi, Riepilogo cad-hoc, Anagrafiche
- Filtri trips (una riga): ricerca, **mese**, date, archivia, extra, **cad-hoc sì/no**, importo
- Colonne: colli (intero), note servizio, note fatturazione; sort su data/viaggio/note/vettore
- KPI colorati (aperti / archiviati / cad-hoc / terzisti)
- CRUD + Elimina (modal conferma); **Archivia/Ripristina solo Admin**; validazione campi obbligatori in modal
- Cad-hoc: filtri beneficiario/date/archivia; dettaglio viaggi **inline** nella tab
- Anagrafiche: filtri tipo/stato/ricerca; sola lettura
- Link Navbar + Dashboard (Fatturazione); middleware `/extra`

### Anagrafiche ibride
- Select cad-hoc da `viaggi_db.employees` (solo `active=1`); terzisti da `viaggi_db.companies`
- Upsert `extra_beneficiaries` con `employee_id` / `company_id`
- Cleanup: delete DATI A Lainate / Fabio Potenza; Boadu alias; Gamma → Servizi; 6 companies inserite

### Stabilita connessioni
- Pool piccoli + `enableKeepAlive: false` (vedi v2.44.1); Extra carica lookup anagrafiche on-demand

### Import
- Script: `npx tsx scripts/import-extra-onedrive.ts` [`--dry-run`]
- Import 15/11/2026: 700 viaggi, 32 beneficiari → poi allineati a 21 employee + 9 company linkati

---

## Fix - Filtri `/viaggi`: opzioni select su tutto lo storico

**Data**: Novembre 2026  
**Stato**: ✅ Applicato

### Problema
Il dropdown **Targa** (e gli altri distinct di `/api/viaggi/filters`) usava `getDefaultTabViaggiMinData(3)`. Targhe senza viaggi negli ultimi 3 mesi (es. `EP736BZ`, ultimo viaggio luglio 2026) non comparivano nel select, anche impostando date più ampie nel form (le date non ricaricavano le opzioni).

### Correzione
- **`src/app/api/viaggi/filters/route.ts`**: `getDistinctValues` **senza** limite 3 mesi (tutto lo storico su `tab_viaggi`).
- La **lista** `/viaggi` resta sugli ultimi 3 mesi se non ci sono filtri data/altri criteri nell’URL.

---

## Fix - Dashboard “Monitoraggi Pending”: lista allineata al conteggio

**Data**: Novembre 2026  
**Stato**: ✅ Applicato

### Problema
Il conteggio dashboard includeva solo `travels` non in `tab_viaggi` con `exclude_from_pending = 0`, ma il modale elencava anche gli esclusi (ordinati per data): in prima pagina comparivano viaggi esclusi recenti, non i pending contati.

### Correzione
- **`/api/dashboard/travels-not-in-tab`**: default = solo pending (`exclude_from_pending = 0`), stessa logica JOIN della dashboard; `?includeExcluded=1` per includere gli esclusi.
- **`TravelsNotInTabModal`**: toggle “Mostra esclusi dal conteggio”.

---

## Docs - Schema DB verificato + procedura audit read-only

**Data**: Novembre 2026  
**Stato**: ✅ Documentazione

- `docs/database-reference.md` allineato a MySQL Proxmox (metadati 1 nov 2026).
- Snapshot: `docs/database-schema-verificato-2026-11-01.json`.
- Procedura account audit: `docs/accesso-database-audit.md` + `.env.audit.example`.
- `docs/revisione-progetto-2026-10-30.md` aggiornata (path locali rimossi).

---

## v2.43.19 - Delivery Analytics: pivot dinamica su `fatt_delivery` + drill-down dettaglio

**Data implementazione**: Giugno 2026  
**Stato**: Implementazione funzionalità

### 📊 Pagina `/delivery/analytics`
- **Pivot dinamica**: dimensioni di **Righe** e **Colonne** selezionabili tra **Vettore, BU, Deposito, Divisione, Tipologia, Classe prodotto, Mese, Anno, Settimana, Giorno settimana** (scambio automatico se si seleziona la stessa dimensione su righe e colonne).
- **Base temporale**: `data_mov_merce` con campi generati `mese`/`anno`/`settimana`; **Giorno settimana** ricavato da `WEEKDAY(data_mov_merce)` (Lun→Dom).
- **Misura dinamica**: N° righe (`COUNT`), Colli, Compenso (€), Tot. compenso (€) (`SUM`), **Consegne distinte**, **Ordini distinti**, **Vettori distinti** (`COUNT(DISTINCT)`).
  - Per le misure **distinte** le righe/colonne **Totale** sono **nascoste** (somma non additiva).
- **Card KPI** in cima che reagiscono ai filtri (formattazione valuta per i compensi).
- **Filtri**: **Anno**, **Mese**, e menu **a discesa** compatti con ricerca/checkbox per **BU**, **Deposito**, **Tipologia**, **Vettore** (quest'ultimo con modalità **Includi / Escludi**).
- **Ordinamento**: intestazioni cliccabili (default crescente sulle righe).

### 🔎 Drill-down dettaglio (clic su riga o cella)
- **Clic sull'etichetta di riga** o sulla **cella Totale** → dettaglio dell'**intera riga** (tutto il periodo filtrato).
- **Clic su una cella valore** → dettaglio limitato anche alla **colonna** (es. solo quel mese/giorno).
- Il dettaglio è **dinamico per misura**:
  - **Misure distinte** → elenco dei **valori distinti** con aggregati (Viaggi, Consegne, Ordini, N° righe, Colli, Compenso, Tot. compenso a seconda della misura).
  - **Altre misure** → elenco delle **righe grezze** (Data, Viaggio, Ordine, Consegna, Cliente, Vettore, BU, Deposito, Tipologia, Colli, Compenso, Tot. compenso).
- **Ordinamento crescente** sul primo campo; **paginazione** (50 per pagina); sezione **espandibile sotto la tabella**, con pulsante Chiudi; si chiude automaticamente al cambio filtri/dimensioni.

### 🔌 API `GET /api/delivery/analytics`
- **Autenticazione** con `verifyUserAccess`, pool **`db-gestione`** (database `gestionelogistica`), tabella **`fatt_delivery`**.
- **Branch `?meta=1`**: opzioni filtri (`anni`, `bu`, `depositi`, `tipologie`, `vettori`, `measures`, `dimensioni`).
- **Parametri pivot**: `rowDim`, `colDim`, `measure`, `anno`, `mese`, `bu`/`dep`/`tipologia` (multipli, `IN`), `vettore` (multiplo) con `vettoreMode` = `include`/`exclude`.
- **Branch `?detail=1`**: `rowDim`+`rowValue`, opzionali `colDim`+`colValue`, `measure`, `page`, `limit`; restituisce `mode` (`rows`/`distinct`), `rows`, `total`, `page`, `totalPages`.
- **Sicurezza**: misure/dimensioni/aggregazioni da **whitelist**, valori con placeholder, `LIMIT/OFFSET` interi validati.

### 🏠 Dashboard
- Il bottone della card Analytics ora collega a **`/delivery/analytics`** (era "Performance Analytics (WIP)").

### File principali
- `src/app/api/delivery/analytics/route.ts` (nuovo)
- `src/app/delivery/analytics/page.tsx` (nuovo)
- `src/app/dashboard/page.tsx` (bottone card Analytics)

---

## v2.43.18 - Viaggi Analytics: pivot dinamica su `tab_viaggi`

**Data implementazione**: Maggio 2026  
**Stato**: Implementazione funzionalità

### 📊 Pagina `/viaggi/analytics`
- **Pivot dinamica**: dimensioni di **Righe** e **Colonne** selezionabili tra **Trasportatore, Mese, Giorno settimana, Magazzino di partenza** (se si seleziona la stessa dimensione su righe e colonne, i due valori si scambiano automaticamente).
- **Giorno settimana** ricavato da `WEEKDAY(Data)` con ordine **Lun→Dom**; **Mese** con etichette Gen…Dic.
- **Misura dinamica**: N° viaggi (`COUNT`), **Trasportatori (distinti)** (`COUNT(DISTINCT)`), Colli, Peso (Kg), Km, Km Viaggio, Ordini, Toccate, Ore PoD, Litri Riforniti, Costo rifornimento (`SUM`).
  - Per **Trasportatori (distinti)** le righe/colonne **Totale** sono **nascoste** (la somma di conteggi distinti non è additiva).
- **Card KPI** in cima (Viaggi, Trasportatori, Colli, Peso, Km, Ordini, Toccate, Ore PoD) che **reagiscono ai filtri**.
- **Filtri**: **Anno**, **Mese** (Tutti i mesi o singolo mese — utile con colonne = Giorno settimana), **Tipo vettore**, **Trasportatore** e **Magazzino**.
  - **Trasportatore** e **Magazzino**: menu **a discesa** compatti con **ricerca** e **checkbox** multi-selezione.
  - **Trasportatore**: modalità **Includi / Escludi** (`IN` / `NOT IN`).
- **Ordinamento**: tutte le intestazioni sono **cliccabili** (default **crescente** sulla colonna delle righe); ordinamento numerico per Mese/Giorno, alfabetico per le dimensioni testuali; si resetta al cambio dimensioni.
- **Layout**: filtri compatti su due righe (4 per riga su schermi grandi), tabella responsive con prima colonna sticky, formattazione numerica italiana. Solo Bootstrap, nessuna nuova dipendenza.

### 🔌 API `GET /api/viaggi/analytics`
- **Autenticazione** con `verifyUserAccess`, pool **`db-gestione`** (database `gestionelogistica`).
- **Branch `?meta=1`**: opzioni filtri (`anni`, `magazzini`, `trasportatori`, `tipiVettore`, `measures`, `dimensioni`).
- **Parametri pivot**: `rowDim`, `colDim` (whitelist dimensioni), `measure` (whitelist), `anno`, `mese`, `magazzino` (multiplo, `IN`), `trasportatore` (multiplo) con `trasportatoreMode` = `include`/`exclude`, `tipoVettore`.
- **Aggregazione**: `GROUP BY` sulle due dimensioni scelte; KPI calcolati con lo stesso `WHERE`.
- **Sicurezza**: misure, aggregazioni e dimensioni da **whitelist** (nessun SQL dinamico non controllato), parametri con placeholder.

### 🏠 Dashboard
- Il bottone **"Viaggi Analytics (WIP)"** della card Analytics è ora **attivo** e collega a `/viaggi/analytics`.

### Documentazione
- **`docs/database-reference.md`**: aggiunto endpoint `/api/viaggi/analytics` alla tabella `tab_viaggi`.
- **`README.md`** (titolo versione **v2.43.18**), **`package.json`**, questo file.

### File principali
- `src/app/api/viaggi/analytics/route.ts` (nuovo)
- `src/app/viaggi/analytics/page.tsx` (nuovo)
- `src/app/dashboard/page.tsx` (bottone card Analytics)

---

## v2.43.17 - Creazione veicolo: `id` allineato alla targa e a `travels.targaMezzoId`

**Data implementazione**: Maggio 2026  
**Stato**: Allineamento API e database documentato

### Problema
- Inserimenti tramite **`POST /api/vehicles`** fallivano con MySQL **`ER_NO_DEFAULT_FOR_FIELD`** sulla colonna **`vehicles.id`**, perché **`id`** (VARCHAR PK) non ha default e non era incluso nell’INSERT.

### Comportamento
- **`POST /api/vehicles`**: dopo validazione, **`normalizedTarga`** = trim + **`toUpperCase()`**; **`id`** e **`targa`** sono entrambi impostati a **`normalizedTarga`**.
- **Controllo duplicati**: `WHERE targa = ? OR id = ?` con il valore normalizzato, per evitare collisioni sulla chiave primaria.
- **Risposta JSON**: **`vehicleId`** = stringa **`normalizedTarga`** (non `insertId`, non affidabile per PK VARCHAR).

### Integrazione dati viaggi
- Le query sul database **`viaggi_db`** joinano **`travels.targaMezzoId`** con **`vehicles.id`**; questo richiede che l’identificativo mezzo in anagrafica coincida con quello nei viaggi. La convenzione sopra lo garantisce per i nuovi veicoli creati dall’app.

### Documentazione
- **`docs/database-reference.md`**: nota sulla tabella **`vehicles`** (`id`, relazione con `targaMezzoId`).
- **`README.md`** (titolo versione **v2.43.17**), **`package.json`**, questo file.

### File principali
- `src/app/api/vehicles/route.ts`

---

## v2.43.16 - Statistiche Handling/Delivery: timeout, caricamento e URL

**Data implementazione**: Maggio 2026  
**Stato**: Build `npm run build` verificata in sessione di release

### 📊 Card statistiche Handling (`HandlingStats.tsx`)
- **Fix caricamento infinito**: dopo timeout (AbortController) o cleanup del componente, `setIsLoading(false)` non veniva eseguito perché legato a `signal.aborted`; ora si usa un flag **`cancelled`** sul cleanup dell’effetto.
- **Timeout client** portato a **120 secondi** (query `/api/handling/stats` può essere lenta su dataset grandi).

### 📄 Pagina `/handling` (`page.tsx`)
- **`router.replace`** solo se la query string è **cambiata** rispetto agli `searchParams` attuali, per evitare sostituzioni ridondanti dell’URL che riattivavano fetch e competizione sulle risorse.

### 📊 Card statistiche Delivery (`DeliveryStats.tsx`)
- **Timeout 120 secondi**, cleanup con **`cancelled`** + abort alla distruzione.
- **Niente `console.error` sul solo timeout** (evita rumore / overlay dev Next.js); messaggio utente con **alert Bootstrap** in caso di timeout o errore HTTP.

### Documentazione
- Aggiornati **`README.md`** (versione titolo), **`package.json`**, questo file.

### File principali
- `src/components/HandlingStats.tsx`
- `src/app/handling/page.tsx`
- `src/components/DeliveryStats.tsx`

---

## v2.43.15 - Viaggi, Handling, Monitoraggio export, Terzisti, anagrafica vettori, config upload

**Data implementazione**: Aprile 2026  
**Stato**: Build e deploy verificati in sessione di release

### 🚚 Pagina `/viaggi` (`tab_viaggi` in `gestionelogistica`)
- **Filtro predefinito ultimi 3 mesi** sulla colonna `Data` quando non ci sono parametri di filtro nell’URL: riduce lo scan su **liste e statistiche** (`getDefaultTabViaggiMinData`, `minData` in `getViaggiData` / `getViaggiStats`). I **dropdown** di `/api/viaggi/filters` usano tutto lo storico (nov 2026).
- **Banner** informativo se la vista è senza filtri (spiegazione + uso di Data da / Data a per lo storico completo).
- **Caricamento dati**: `useEffect` con dipendenza `searchParams.toString()`; **AbortController** sulle fetch parallele per evitare race (tabella vs card statistiche).
- **Export Excel**: `GET /api/viaggi/export` (stessi criteri della lista; max 100k righe); componente `ExportViaggiTabButton`; uso di `getTabViaggiRowsForExport` e helper condivisi (`buildTabViaggiWhereFromFilters`, normalizzazione ordinamento) in `src/lib/data-viaggi-tab.ts`.

### 📦 Handling (`fatt_handling`)
- **Modulo condiviso** `src/lib/handling-filters-where.ts`: costruzione WHERE allineata tra **`/api/handling/data`**, **`/api/handling/export`**, **`/api/handling/filter-options`**, **`/api/handling/stats`**.
- **Senza filtri** che restringono l’insieme: vincolo **`data_mov_m >= ultimi 3 mesi`** (stessa logica “performance” della Gestione Delivery).
- **UI**: banner informativo in `HandlingTable` quando vale la finestra predefinita.

### 📊 Monitoraggio (`travels` in `viaggi_db`)
- **Export Excel**: `GET /api/monitoraggio/export` — stessi filtri/ordinamento della pagina; usa `getViaggiRowsForExport` in `src/lib/data-viaggi.ts` (fino a 100k righe di default, parametro `maxRows` plafonato); `maxDuration` 300s.
- **Pagina** `/monitoraggio`: pulsante **Export Excel** che chiama l’API con la query string corrente.

### 💶 Fatturazione terzisti (`fatt_delivery` / vista terzisti)
- **Export API** (`/api/terzisti/export`): export fino a **250.000** righe per query (`getTerzistiData` con `maxRowsPerQuery`), in linea con dataset grandi.
- **`src/lib/data-terzisti.ts`**: paginazione **sicura per MySQL 8** (`LIMIT`/`OFFSET` come interi validati in query, evita `ER_WRONG_ARGUMENTS` su prepared statement).
- **Import** (`/api/terzisti/import`): l’`INSERT` **non** popola più `compenso` e `tot_compenso` (colonne **STORED GENERATED** in `tab_delivery_terzisti` — calcolate da MySQL).
- **Pagina** `/fatturazione-terzisti`: allineamenti su azioni toolbar (export, viste raggruppata/dettaglio).

### ⚙️ Next.js / config
- **Config unica**: `next.config.js` (rimosso il duplicato `next.config.ts`, non caricato da Next). Gli import pesanti non sono più in questa app; non si espongono limiti body da 50 MB.

### 👷 Anagrafica vettori (`gestionelogistica.tab_vettori`)
- **Pagina** `/gestione/tab-vettori`: elenco con ricerca, filtro **Attivo/Non attivo**, paginazione, creazione e modifica (incluso **Cod_Vettore** e flag `Attivo`).
- **API**: `GET`/`POST` `/api/gestione/tab-vettori` (`attivo=all|0|1`), `GET`/`PUT` `/api/gestione/tab-vettori/[codVettore]`; logica in `src/lib/data-tab-vettori.ts` (pool `db-gestione`).
- **Dashboard**: link nella card Viaggi verso l’anagrafica vettori.
- **Migrazione Attivo**: `migrations/2026-11-15_tab_vettori_attivo.sql` (v2.44.1).

### Documentazione
- Aggiornati **`docs/database-reference.md`** (`tab_vettori`, `tab_viaggi`, `fatt_handling`, `travels`, `tab_delivery_terzisti` dove applicabile), **`README.md`**, questo file.

### File principali (sintesi)
- Viaggi: `src/lib/data-viaggi-tab.ts`, `src/app/api/viaggi/*`, `src/app/viaggi/page.tsx`, `ExportViaggiTabButton.tsx`
- Handling: `src/lib/handling-filters-where.ts`, `src/app/api/handling/data|export|filter-options|stats/route.ts`, `HandlingTable.tsx`, `HandlingFilters.tsx`
- Monitoraggio: `src/app/api/monitoraggio/export/route.ts`, `src/lib/data-viaggi.ts`, `src/app/monitoraggio/page.tsx`
- Terzisti: `src/lib/data-terzisti.ts`, `src/app/api/terzisti/export/route.ts`, `import/route.ts`, `src/app/fatturazione-terzisti/page.tsx`
- Vettori: `src/lib/data-tab-vettori.ts`, `src/app/api/gestione/tab-vettori/*`, `src/app/gestione/tab-vettori/page.tsx`, `src/app/dashboard/page.tsx`
- Config: `next.config.js`

---

## v2.43.14 - MySQL cloud (TLS), catalogo pezzi e autocompletamento righe preventivo

**Data implementazione**: Marzo 2026  
**Stato**: ✅ Build `npm run build` verificata in sessione di release

### 🗄️ Connessione `viaggi_db` (TLS opzionale)
- **`src/lib/db-viaggi.ts`**: TLS opzionale con `DB_VIAGGI_SSL=true`; in modalità TLS il default è **non** verificare la catena CA lato Node (`rejectUnauthorized: false`); verifica stretta con `DB_VIAGGI_SSL_REJECT_UNAUTHORIZED=true` se si usa un trust store/CA adeguato; `charset utf8mb4` e fallback coerenti su host/porta/credenziali. Infrastruttura attuale: MySQL su Proxmox (LAN / ngrok).

### 📦 API catalogo ricambi (`parts_catalog`)
- **`src/app/api/parts-catalog/route.ts`**: uso del **pool condiviso** `@/lib/db-viaggi` (stessa configurazione SSL delle altre API sul DB viaggi); normalizzazione campi in risposta (chiavi coerenti per il client); ricerca `LIKE` su **descrizione e codice**; **`LIMIT`** come intero validato nella stringa SQL (evita `ER_WRONG_ARGUMENTS` / `Incorrect arguments to mysqld_stmt_execute` su MySQL gestito con prepared statement).

### 🖥️ UI inserimento manuale righe preventivo
- **`src/components/ManualQuoteEntryModal.tsx`**: posizionamento dropdown autocompletamento con **retry** se il ref dell’input non è ancora pronto (righe nuove); **suggerimenti** anche dalle **altre righe** già compilate nel modal oltre all’anagrafica.

### Documentazione / env
- **`.env.example`**: nota su `DB_VIAGGI_SSL` e `DB_VIAGGI_SSL_REJECT_UNAUTHORIZED`.
- **`docs/database-reference.md`**, **`README.md`**: allineati a questa versione.

### File principali
- `src/lib/db-viaggi.ts`, `src/app/api/parts-catalog/route.ts`, `src/components/ManualQuoteEntryModal.tsx`

---

## v2.43.13 - Backup cloud, client MySQL 8, script .bat e documentazione

**Data implementazione**: Marzo 2026  
**Stato**: ✅ Build `npm run build` verificata in sessione di release

### Backup da dashboard / API
- **`src/lib/backup-env.ts`**: variabili per `.bat` allineate a `.env.local` (`DB_GESTIONE_*` / `DB_VIAGGI_*` / `MYSQL_*`), `MYSQL_BIN` default client Oracle MySQL 8.4, SSL (`--ssl-mode=REQUIRED` quando serve; override `BACKUP_MYSQLDUMP_SSL_ARGS`)
- **`src/app/api/backup/execute/route.ts`**: keep-alive connessione metadati durante dump lunghi; finalizzazione job con **nuova** connessione a `backup_management`; parsing dimensione output `Dimensioni totali backup` / `Dimensione totale backup`
- **`backup-system/scripts`**: default `MYSQL_BIN` senza XAMPP; `if not defined` per non sovrascrivere env; password/SSL/nomi DB su **tutti** i `mysqldump` (fix incremental/differential primo DB: `using password: NO`)
- **`register-backup.js`**: stessi fallback credenziali + SSL per `mysql2` verso `backup_management`

### Documentazione
- Nuovo **`docs/backup-sistema-e-client-mysql.md`**; aggiornati **`ISTRUZIONI-BACKUP-AUTOMATICI.md`**, **`database-reference.md`**, **`ISTRUZIONI-IMPORT-DIPENDENTI.md`**, **README**, **`.cursor/rules/gestionepartesa.mdc`**, **`.env.example`** (rimossi riferimenti operativi a XAMPP)

### File principali
- `src/lib/backup-env.ts`, `src/app/api/backup/execute/route.ts`
- `backup-system/scripts/backup-full.bat`, `backup-incremental.bat`, `backup-differential.bat`, `register-backup.js`

---

## v2.43.12 - MySQL 8, UX dashboard/monitoraggio, resilienza auth e cache

**Data implementazione**: Marzo 2026  
**Stato**: ✅ Build `npm run build` verificata (Turbopack; in caso di errore ENOENT su API, ripetere la build)

### 🗄️ Compatibilità MySQL 8 (prepared statements)
- **`LIMIT ?` / `OFFSET ?`**: con `mysql2` + MySQL 8 possono generare `ER_WRONG_ARGUMENTS` (1210) — sostituiti con interi validati in query per: terzisti raggruppati/dettaglio (`data-terzisti`), `travels-not-in-tab`, `pod-mancanti-preview`, documenti scaduti dipendenti (`db-employees`)
- **Stringhe SQL**: `!= ""` → `!= ''` (escape `\'\'` nelle stringhe JS) per `document-types` e altre DISTINCT; evita `Unknown column ''` su MySQL
- **Terzisti vista raggruppata**: `ONLY_FULL_GROUP_BY` — `ANY_VALUE` / `MAX` / `ORDER BY` whitelist
- **`data-gestione`**: `getDeliveryStats` allineato ai “ultimi 3 mesi” senza filtri (come vista raggruppata); `withCache` deduplica richieste in-flight sulla stessa chiave; timeout stats portato a 60s; fix TypeScript `filters` in `getDeliveryGrouped`

### 🖥️ UI / flussi
- **Monitoraggio**: filtri data in **gg/mm/aaaa** con barre automatiche; card statistiche da stessa API dei dati (coerenti con i filtri)
- **Dashboard**: link documenti personale → `/gestione/dipendenti/documenti` per admin (middleware blocca `/autisti/*` ai non-employee)
- **Modal viaggi non in TAB**: pulsante **Vai al Monitoraggio** → `/monitoraggio`

### 🔐 Autenticazione
- **`verifySession`**: se il DB è in sola lettura o senza spazio su disco, l’estensione sessione su `user_sessions` può fallire: l’utente resta valido fino a `expires_at` (log di warning)

### 📁 File principali toccati
- `src/lib/data-terzisti.ts`, `src/lib/data-gestione.ts`, `src/lib/cache.ts`, `src/lib/db-employees.ts`, `src/lib/date-utils.ts`, `src/lib/auth.ts`
- `src/app/api/dashboard/travels-not-in-tab/route.ts`, `pod-mancanti-preview/route.ts`, `gestione/stats/route.ts`
- `src/components/FiltriMonitoraggio.tsx`, `FiltriViaggi.tsx`, `TravelsNotInTabModal.tsx`
- `src/app/monitoraggio/page.tsx`, `src/app/dashboard/page.tsx`
- API varie: `available-users`, `filter-options`, `vehicles/proprieta`, `handling/filter-options`, `data-viaggi`, `data-viaggi-pod`, `data-gestione`

---

## v2.43.11 - Import Fatturazione Delivery da upload, sicurezza env e build

**Data implementazione**: Marzo 2026  
**Stato**: ✅ Build `npm run build` verificata

### 🎯 Import Delivery da file (API + UI)
- **Nuova route**: `POST /api/delivery/import` — caricamento Excel fatturazione delivery (logica allineata agli import esistenti, `maxDuration` 300s su Vercel)
- **Pagine**: aggiornamenti modal/upload su `gestione` e `handling` dove previsto
- **API**: adeguamenti `import-from-folder` e import handling per coerenza con i flussi di import

### 🔒 Repository e segreti
- **`.gitignore`**: `.env.production` e `.env.development` ignorati; non committare credenziali
- **Git**: `.env.production` rimosso dal tracking (`git rm --cached`); il file resta in locale per chi lo usa

### 📁 File toccati (principali)
- `src/app/api/delivery/import/route.ts` (nuovo)
- `src/app/api/delivery/import-from-folder/route.ts`, `src/app/api/handling/import-from-folder/route.ts`, `src/app/api/handling/import/route.ts`
- `src/app/gestione/page.tsx`, `src/app/handling/page.tsx`
- `vercel.json` (funzione `delivery/import`)
- `.gitignore`, `docs/database-reference.md`, `docs/funzionalita_aggiornate.md`

---

## v2.43.10 - Filtro Anno e Layout Ottimizzato Viaggi POD

**Data implementazione**: Marzo 2026  
**Stato**: ✅ Completato e testato

### 🎯 Filtro Anno nella Pagina Viaggi POD

#### 🆕 Colonna anno STORED GENERATED
- **Tabella**: `viaggi_pod` nel database `viaggi_db`
- **Colonna**: `anno` SMALLINT(6) GENERATED ALWAYS AS (YEAR(`Data Inizio`)) STORED
- **Indice**: `idx_anno` per ottimizzare le query di filtro
- **Migration**: `migrations/add_anno_to_viaggi_pod.sql`
- **Script esecuzione**: `scripts/run-migration-add-anno-viaggi-pod.js`

#### 🔍 Filtri Aggiornati
- **Ordine filtri seconda riga**: Anno, Trimestre, Mese, Data Inizio Da, Data Fine A
- **Layout su 2 righe**: Prima riga (Trasportatore, Viaggio, Magazzino), seconda riga (Anno, Trimestre, Mese, Data Inizio, Data Fine)
- **Ottimizzazione spazio**: Ridotti gap (g-2), padding (py-2), input compatti (form-select-sm, form-control-sm)
- **Larghezze uniformi**: row-cols-md-5 per 5 campi uguali nella seconda riga

#### 📁 File Modificati
- `migrations/add_anno_to_viaggi_pod.sql` (creato)
- `scripts/run-migration-add-anno-viaggi-pod.js` (creato)
- `src/lib/data-viaggi-pod.ts` (modificato - filtro anno)
- `src/components/FiltriViaggiPod.tsx` (modificato - layout filtri)
- `src/app/api/viaggi-pod/route.ts` (modificato - parametro anno)
- `docs/database-reference.md` (aggiornato - colonna anno)

### ✅ Benefici
- ✅ Filtro anno funzionante nella pagina Viaggi POD
- ✅ Layout compatto e organizzato su 2 righe
- ✅ UX migliorata con ordine logico filtri (anno → trimestre → mese → date)
- ✅ Performance ottimizzate con indice idx_anno

---

## v2.43.9 - Filtro Anno nella Gestione Handling e Colonne Mese/Anno Fatturazione

**Data implementazione**: Gennaio 2026  
**Stato**: ✅ Completato e testato

### 🎯 Campi Mese/Anno di Fatturazione per Handling

#### 🆕 Colonne mese_fatturazione e anno_fatturazione
- **Problema risolto**: I record pagati in un mese ma con `data_mov_m` di un altro mese non venivano inclusi correttamente nei filtri
- **Soluzione**: Aggiunti campi `mese_fatturazione` e `anno_fatturazione` che vengono estratti dal nome del file (`source_name`) durante l'importazione
- **Pattern supportati**:
  - `Fut_01_2026.xlsx` → mese 1, anno 2026 (estratto direttamente dal nome)
  - `Futura_Aprile.xlsx` → mese 4, anno dalla `data_mov_m` o corrente
- **Migration**: `migrations/add_mese_anno_fatturazione_to_fatt_handling.sql`
- **Backup**: Tabella backup creata prima della migration: `fatt_handling_backup_2026_02_10_12_51_32`

#### 📊 Logica di Estrazione
- **Con anno esplicito**: Estrae mese e anno direttamente dal nome del file (es: `Fut_MM_YYYY.xlsx`)
- **Senza anno ma con data_mov_m**: Estrae il mese dal nome (es: `Futura_Aprile.xlsx`) e usa l'anno da `data_mov_m`
- **Senza anno e senza data_mov_m**: Restituisce solo il mese con `anno_fatturazione = NULL`
- **Nessun pattern riconosciuto**: Restituisce `mese_fatturazione = NULL` e `anno_fatturazione = NULL`

#### 🔍 Query di Filtro Aggiornate
- **Priorità**: Le query usano `mese_fatturazione`/`anno_fatturazione` quando disponibili, altrimenti `mese`/`YEAR(data_mov_m)`
- **Filtri dropdown**: Popolati con valori da `mese_fatturazione`/`anno_fatturazione` quando disponibili
- **Compatibilità**: Funziona con record vecchi (senza i nuovi campi) e nuovi (con i nuovi campi)

#### 🎨 UI Aggiornata
- **Filtro Anno**: Aggiunto dropdown per filtrare per anno di fatturazione
- **Posizionamento**: Filtro anno posizionato prima del filtro mese (coerenza con Fatturazione Terzisti)
- **Layout Ottimizzato**: Filtri organizzati su 2 righe per utilizzare completamente lo spazio disponibile
  - **Prima riga**: BU (col-md-2), Divisione (col-md-2), Deposito (col-md-2), Tipo Movimento (col-md-3), Tipo Imballo (col-md-3)
  - **Seconda riga**: Anno (col-md-2), Mese (col-md-2), Data Movimento (col-md-2), Doc. Materiale (col-md-3), Doc. Acquisto (col-md-3)

#### 📁 File Modificati
- `migrations/add_mese_anno_fatturazione_to_fatt_handling.sql` (creato)
- `scripts/backup-fatt-handling-before-migration.js` (creato)
- `src/app/api/handling/import-from-folder/route.ts` (modificato - estrazione mese/anno da nome file, rimosso fallback anno corrente)
- `src/app/api/handling/import/route.ts` (modificato - estrazione mese/anno da nome file, rimosso fallback anno corrente)
- `src/app/api/handling/data/route.ts` (modificato - supporto filtro anno)
- `src/app/api/handling/stats/route.ts` (modificato - supporto filtro anno)
- `src/app/api/handling/filter-options/route.ts` (modificato - query anni disponibili)
- `src/app/api/handling/export/route.ts` (modificato - supporto filtro anno nell'export)
- `src/components/HandlingFilters.tsx` (modificato - aggiunto filtro anno, layout ottimizzato su 2 righe)
- `src/components/ExportHandlingButton.tsx` (modificato - supporto filtro anno)
- `docs/database-reference.md` (aggiornato - documentazione colonne)
- `docs/funzionalita_aggiornate.md` (aggiornato - questa entry)

### ✅ Benefici
- ✅ Filtro per anno di fatturazione disponibile nella pagina Handling
- ✅ Coerenza con la logica implementata per Fatturazione Delivery e Terzisti
- ✅ Query ottimizzate con indice su `(mese_fatturazione, anno_fatturazione)`
- ✅ Compatibilità con dati esistenti garantita
- ✅ Export Excel include il filtro anno

---

## v2.43.8 - Ottimizzazione Layout Filtri Fatturazione Terzisti

**Data implementazione**: Gennaio 2026  
**Stato**: ✅ Completato e testato

### 🎨 Miglioramenti UI/UX Filtri

#### 📐 Layout Ottimizzato su 2 Righe
- **Problema risolto**: I filtri erano distribuiti su 3 righe, occupando troppo spazio verticale
- **Soluzione**: Riorganizzati i filtri su 2 righe per un layout più compatto ed efficiente
- **Prima riga**: Divisione, Vettore, Azienda, Anno, Mese, Trimestre, Data Da, Data A
- **Seconda riga**: Settimana, Viaggio, Cliente, Ordine, Consegna, Articolo

#### 📏 Riduzione Larghezze Filtri
- **Ottimizzazione spazio**: Ridotte le larghezze dei filtri per recuperare spazio orizzontale
- **Divisione**: `col-md-1` (ridotto da col-md-2)
- **Vettore**: `col-md-2` (mantenuto per valori lunghi come "LAI01 FUTURA")
- **Azienda**: `col-md-2` (mantenuto per nomi lunghi)
- **Anno**: `col-md-1` (ridotto da col-md-2)
- **Mese**: `col-md-1` (ridotto da col-md-2)
- **Trimestre**: `col-md-1` (ridotto da col-md-2)
- **Data Da/Data A**: `col-md-2` ciascuno (spostati dalla seconda riga alla prima)

#### 🔄 Riorganizzazione Elementi
- **Data Da/Data A**: Spostati dalla seconda riga alla prima riga per migliore accessibilità
- **Consegna/Articolo**: Spostati dalla terza riga alla seconda riga
- **Terza riga**: Eliminata completamente

#### 📁 File Modificati
- `src/app/fatturazione-terzisti/page.tsx` (modificato - layout filtri ottimizzato)

### ✅ Benefici
- ✅ Layout più compatto e professionale
- ✅ Migliore utilizzo dello spazio disponibile
- ✅ Filtri più facilmente accessibili
- ✅ Esperienza utente migliorata

---

## v2.43.7 - Filtro Anno nella Fatturazione Terzisti e Colonna Anno STORED GENERATED

**Data implementazione**: Gennaio 2026  
**Stato**: ✅ Completato e testato

### 🎯 Filtro Anno nella Pagina Fatturazione Terzisti

#### 🆕 Filtro Anno
- **Problema risolto**: Con solo il filtro mese, venivano mostrati dati di anni diversi (es: gennaio 2025 e gennaio 2026 insieme)
- **Soluzione**: Aggiunto filtro anno che aggiorna sia le card statistiche che i dati della tabella
- **Coerenza**: Il filtro anno funziona come il filtro mese, trimestre e settimana
- **Posizionamento**: Il filtro anno è posizionato prima del filtro mese nella prima riga

#### 📊 Colonna Anno STORED GENERATED
- **Ottimizzazione**: Aggiunta colonna `anno` STORED GENERATED calcolata da `YEAR(data_viaggio)` per migliorare le performance
- **Coerenza**: `mese`, `trimestre`, `settimana` e `anno` sono tutti calcolati da `data_viaggio` (non `data_mov_merce`)
- **Indice**: Creato indice `idx_anno` per ottimizzare le query di filtro
- **Migration**: `migrations/add_anno_to_tab_delivery_terzisti.sql`

#### 🔍 Query Aggiornate
- **Rimozione JOIN**: Le query non necessitano più di JOIN con `fatt_delivery` per filtrare per anno
- **Performance**: Query più veloci grazie alla colonna STORED GENERATED e all'indice
- **Filtri dropdown**: Popolati con valori dalla colonna `anno` della tabella
- **Ordinamento mesi**: I mesi nel dropdown sono ordinati in ordine crescente (Gennaio, Febbraio, ecc.)

#### 📁 File Modificati
- `src/lib/data-terzisti.ts` (modificato - aggiunto filtro anno, rimosso JOIN, ordinamento mesi ASC)
- `src/app/api/terzisti/route.ts` (modificato - aggiunto parametro anno)
- `src/app/api/terzisti/stats/route.ts` (modificato - aggiunto parametro anno)
- `src/app/fatturazione-terzisti/page.tsx` (modificato - aggiunto dropdown filtro anno, formato mese senza anno)
- `migrations/add_anno_to_tab_delivery_terzisti.sql` (creato)
- `docs/database-reference.md` (aggiornato - documentazione colonna anno)

### ✅ Benefici
- ✅ Filtro anno funzionante nella pagina Fatturazione Terzisti
- ✅ Performance migliorate grazie alla colonna STORED GENERATED e all'indice
- ✅ Coerenza con gli altri filtri (mese, trimestre, settimana)
- ✅ Query semplificate senza JOIN non necessari
- ✅ UI migliorata con mesi ordinati e senza anno nel dropdown

---

## v2.43.6 - Filtro per Mese/Anno di Fatturazione nella Gestione Delivery

**Data implementazione**: Gennaio 2026  
**Stato**: ✅ Completato e testato

### 🎯 Campi Mese/Anno di Fatturazione

#### 🆕 Colonne mese_fatturazione e anno_fatturazione
- **Problema risolto**: I record pagati in un mese ma con data_mov_merce di un altro mese non venivano inclusi correttamente nei filtri
- **Soluzione**: Aggiunti campi `mese_fatturazione` e `anno_fatturazione` che vengono estratti dal nome del file (`source_name`)
- **Pattern supportati**:
  - `Fut_01_2026.xlsx` → mese 1, anno 2026 (estratto direttamente dal nome)
  - `Futura_Aprile.xlsx` → mese 4, anno dalla `data_mov_merce` o corrente
- **Migration**: `migrations/add_mese_anno_fatturazione_to_fatt_delivery.sql`

#### 📊 Logica di Estrazione
- **Con anno esplicito**: Estrae mese e anno direttamente dal nome del file (es: `Fut_MM_YYYY.xlsx`)
- **Senza anno**: Estrae il mese dal nome (es: `Futura_Aprile.xlsx`) e usa l'anno da `data_mov_merce` o anno corrente
- **Fallback**: Se non è possibile estrarre, usa `mese` e `anno` basati su `data_mov_merce`

#### 🔍 Query di Filtro Aggiornate
- **Priorità**: Le query usano `mese_fatturazione`/`anno_fatturazione` quando disponibili, altrimenti `mese`/`anno`
- **Filtri dropdown**: Popolati con valori da `mese_fatturazione`/`anno_fatturazione` quando disponibili
- **Compatibilità**: Funziona con record vecchi (senza i nuovi campi) e nuovi (con i nuovi campi)

#### 📁 File Modificati
- `src/lib/data-gestione.ts` (modificato - query di filtro e getDeliveryFilterOptions)
- `src/app/api/delivery/import-from-folder/route.ts` (modificato - estrazione mese/anno da nome file)
- `migrations/add_mese_anno_fatturazione_to_fatt_delivery.sql` (creato)

### ✅ Benefici
- ✅ Filtri corretti per mese/anno di fatturazione invece che solo data movimento merce
- ✅ Record pagati in un mese ma con data diversa vengono inclusi correttamente
- ✅ Compatibilità con record esistenti
- ✅ Supporto per entrambi i formati di nome file (con e senza anno)

---

## v2.43.5 - Esclusione Giorni Festivi dal Calcolo Ferie Utilizzate

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Calcolo Corretto Giorni Lavorativi

#### 🆕 Esclusione Giorni Festivi Italiani
- **Problema risolto**: Il calcolo dei giorni di ferie utilizzate includeva erroneamente i giorni festivi
- **Soluzione**: Aggiunta esclusione automatica dei giorni festivi fissi italiani nel calcolo
- **Giorni festivi esclusi**: Capodanno (1 gennaio), Epifania (6 gennaio), Liberazione (25 aprile), Festa del Lavoro (1 maggio), Festa della Repubblica (2 giugno), Ferragosto (15 agosto), Ognissanti (1 novembre), Immacolata Concezione (8 dicembre), Natale (25 dicembre), Santo Stefano (26 dicembre)

#### 📊 Funzione calculateUsedVacationDays Aggiornata
- **Logica migliorata**: La funzione `calculateWorkingDaysInYear` ora esclude sabato, domenica e giorni festivi
- **Calcolo accurato**: I giorni di ferie utilizzate vengono calcolati considerando solo i giorni lavorativi effettivi
- **Esempio**: Richiesta dal 22/12/2025 al 6/01/2026 conta correttamente 2 giorni nel 2026 (escludendo Capodanno ed Epifania)

#### 📁 File Modificati
- `src/app/gestione/employees/ferie/page.tsx` (modificato - funzione calculateWorkingDaysInYear aggiornata)

### ✅ Benefici
- ✅ Calcolo preciso dei giorni di ferie utilizzate
- ✅ Esclusione automatica dei giorni festivi
- ✅ Bilanci ferie più accurati per i dipendenti
- ✅ Conformità con le normative sul calcolo dei giorni lavorativi

---

## v2.43.4 - Esclusione Viaggi dal Conteggio Monitoraggi Pending

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Campo exclude_from_pending nella Tabella travels

#### 🆕 Funzionalità Esclusione Viaggi
- **Campo database**: Aggiunto campo `exclude_from_pending` (TINYINT(1)) alla tabella `travels`
- **Default**: `0` (viaggio incluso nel conteggio)
- **Scopo**: Permette di escludere viaggi specifici dal conteggio "Monitoraggi Pending" nella dashboard
- **Migration**: `migrations/add_exclude_from_pending_to_travels.sql`

#### 📊 Gestione nel Modal Viaggi Non Sincronizzati
- **Colonna "Escludi"**: Aggiunta colonna con toggle switch nella tabella del modal
- **Toggle interattivo**: Switch Bootstrap per includere/escludere viaggi dal conteggio
- **Aggiornamento immediato**: Modifica salvata immediatamente nel database
- **Feedback visivo**: Spinner durante l'aggiornamento per feedback utente
- **API endpoint**: Creato endpoint `/api/dashboard/travels-not-in-tab/[id]/exclude` per aggiornamento campo

#### 🔄 Logica Query Aggiornata
- **Dashboard statistiche**: Query escludono automaticamente viaggi con `exclude_from_pending = 1`
- **Modal visualizzazione**: Mostra tutti i viaggi non sincronizzati (anche quelli esclusi) per permettere modifica
- **Statistiche accurate**: Conteggio "Monitoraggi Pending" esclude correttamente i viaggi marcati

#### 📁 File Modificati/Creati
- `migrations/add_exclude_from_pending_to_travels.sql` (nuovo)
- `scripts/run-migration-exclude-from-pending.js` (nuovo)
- `scripts/verify-exclude-from-pending.js` (nuovo)
- `src/app/api/dashboard-stats/route.ts` (modificato - query aggiornata)
- `src/app/api/dashboard/stats/route.ts` (modificato - query aggiornata)
- `src/app/api/dashboard/travels-not-in-tab/route.ts` (modificato - campo aggiunto)
- `src/app/api/dashboard/travels-not-in-tab/[id]/exclude/route.ts` (nuovo)
- `src/components/TravelsNotInTabModal.tsx` (modificato - colonna toggle aggiunta)
- `src/lib/data-viaggi.ts` (modificato - interfaccia aggiornata)
- `src/app/monitoraggio/[id]/modifica/page.tsx` (modificato - interfaccia aggiornata)
- `docs/database-reference.md` (modificato - documentazione campo)

### ✅ Benefici
- ✅ Controllo granulare sui viaggi da conteggiare nelle statistiche
- ✅ Interfaccia intuitiva per gestire esclusioni direttamente dal modal
- ✅ Statistiche dashboard più accurate e personalizzabili
- ✅ Performance ottimizzate con indice sul campo exclude_from_pending

---

## v2.43.3 - Importazione Dati Delivery da Excel e Invalidazione Cache Filtri

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Importazione Dati Delivery da Excel

#### 🆕 Funzionalità Import Excel
- **Pagina**: `/gestione` - Gestione Fatturazione Delivery
- **Pulsante import**: Aggiunto pulsante "Importa Excel" nella pagina delivery
- **Modal import**: Modal per selezione cartella e file Excel da importare
- **Cartelle predefinite**: Supporto per cartelle predefinite (`import/Mensili`, `import`) e percorsi personalizzati
- **Persistenza percorso**: Il percorso della cartella viene salvato in localStorage per ogni utente
- **API endpoint**: Creato endpoint `/api/delivery/import-from-folder` per importazione dati

#### 📊 Logica Import
- **Mappatura automatica**: Mappatura automatica delle colonne Excel alle colonne database
- **Batch processing**: Inserimento dati in batch di 1000 righe (stessa logica di handling)
- **Gestione errori**: Fallback a inserimenti singoli in caso di errore batch
- **Pulizia dati**: Pulizia automatica di caratteri binari e non stampabili dai campi stringa
- **Campo `source_name`**: Utilizza `source_name` dal file Excel, con fallback al nome file se invalido
- **Campo `div`**: Supporto per parola riservata SQL con backticks
- **Campo `anomalia`**: Supporto per colonna anomalia opzionale
- **Campo `dep`**: Supporto per mappatura sia `dep` che `Deposito` dal file Excel

#### 🔄 Invalidazione Cache Automatica
- **Cache filtri**: Invalidazione automatica della cache dei filtri dopo l'import
- **Aggiornamento mesi**: I mesi disponibili nei filtri si aggiornano automaticamente dopo l'import
- **Endpoint cache**: Endpoint `/api/gestione/cache` migliorato per invalidare chiavi specifiche
- **Parametro key**: Supporto per parametro `?key=filters` per invalidare solo la cache dei filtri

#### 🗑️ Script Pulizia Dati
- **Script pulizia**: Creato script `scripts/delete-delivery-mese-12.js` per cancellare dati per mese specifico
- **Utilizzo**: Script per pulire dati prima di reimportare (es. mese 12)

### 📁 File Modificati/Creati
- `src/app/gestione/page.tsx` (modificato - aggiunto modal import)
- `src/app/api/delivery/import-from-folder/route.ts` (nuovo)
- `src/app/api/gestione/cache/route.ts` (modificato - supporto invalidazione chiave specifica)
- `src/app/api/delivery/import-from-folder/route.ts` (nuovo - invalidazione cache)
- `scripts/delete-delivery-mese-12.js` (nuovo)

### ✅ Benefici
- **Importazione semplificata**: Importazione dati delivery direttamente da Excel senza script manuali
- **Flessibilità percorso**: Ogni PC può selezionare la propria cartella condivisa (percorsi diversi)
- **Aggiornamento automatico**: Cache filtri si aggiorna automaticamente dopo l'import
- **Gestione errori robusta**: Fallback automatico per gestire errori batch
- **Pulizia dati**: Rimozione automatica di caratteri problematici dai dati importati
- **Performance**: Batch processing per file grandi (stessa logica di handling)

### 🔮 Note Tecniche
- La logica di import è identica a quella di handling per coerenza
- Il campo `mese` è `STORED GENERATED` (calcolato da `data_mov_merce`)
- La cache dei filtri ha TTL di 10 minuti, ma viene invalidata automaticamente dopo l'import
- Il campo `source_name` viene pulito da caratteri binari prima dell'inserimento
- Supporto per file Excel grandi con batch processing ottimizzato

---

## v2.43.2 - Sistema Archiviazione e Modifica Documenti Veicoli

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Archiviazione Documenti Veicoli

#### 🆕 Funzionalità Archiviazione
- **Campo database**: Aggiunto campo `is_archived` (TINYINT(1)) alla tabella `vehicle_documents`
- **Migration SQL**: Eseguita migration per aggiungere il campo e l'indice
- **Checkbox archivio**: Aggiunto checkbox "Archivio" nel modal di modifica documenti
- **Filtro archiviati**: Aggiunto filtro per visualizzare/nascondere documenti archiviati
- **Esclusione conteggi**: I documenti archiviati non vengono più conteggiati come scaduti nelle statistiche

#### 📋 Modal Modifica Documenti
- **Pulsante modifica**: Aggiunto pulsante "Modifica" nella colonna "Azioni" della tabella documenti
- **Componente**: Creato `ModificaDocumentoVeicoloModal.tsx` per la modifica documenti
- **Campi modificabili**:
  - Tipo documento (con supporto per tipi non standard)
  - Data scadenza (formato italiano gg/mm/aaaa)
  - Note
  - Nuovo allegato (opzionale)
  - Archivio (checkbox)
- **API endpoint**: Creato endpoint `PUT /api/vehicles/[plate]/documents/[id]` per aggiornare documenti
- **Gestione file**: Supporto per upload nuovo file con eliminazione automatica del vecchio file

#### 🔍 Filtro Documenti Archiviati
- **Opzioni filtro**:
  - "Nascondi" (default): Nasconde i documenti archiviati
  - "Mostra": Mostra tutti i documenti inclusi quelli archiviati
  - "Solo archiviati": Mostra solo i documenti archiviati
- **Integrazione**: Filtro applicato sia nella vista per veicolo che nella vista globale

#### 📊 Statistiche e Conteggi Aggiornati
- **API aggiornate**:
  - `/api/vehicles/documents/stats` - Esclude archiviati dai conteggi scaduti
  - `/api/vehicles/list` - Esclude archiviati dai conteggi per veicolo
  - `/api/vehicles/documents/expiring` - Esclude archiviati dagli alert scadenza
  - `/api/vehicles/[plate]/documents` - Supporta filtro archiviati
  - `/api/vehicles/documents/all` - Supporta filtro archiviati
- **Componente alert**: `DocumentExpiryAlert` ora esclude documenti archiviati dal conteggio

#### 🔧 Miglioramenti Formato Data
- **Formato italiano**: Data scadenza visualizzata in formato gg/mm/aaaa
- **Conversione automatica**: Conversione automatica tra formato ISO (database) e italiano (UI)
- **Formattazione input**: Input data formattato automaticamente durante la digitazione
- **Risoluzione timezone**: Risolto problema di shift data causato da conversioni timezone

### 📁 File Modificati/Creati
- `src/components/ModificaDocumentoVeicoloModal.tsx` (nuovo)
- `src/app/api/vehicles/[plate]/documents/[id]/route.ts` (modificato - aggiunto PUT)
- `src/app/api/vehicles/[plate]/documents/route.ts` (modificato - filtro archiviati)
- `src/app/api/vehicles/documents/all/route.ts` (modificato - filtro archiviati)
- `src/app/api/vehicles/documents/stats/route.ts` (modificato - esclusione archiviati)
- `src/app/api/vehicles/list/route.ts` (modificato - esclusione archiviati)
- `src/app/api/vehicles/documents/expiring/route.ts` (modificato - esclusione archiviati)
- `src/app/vehicles/documents/page.tsx` (modificato - aggiunto modal e filtro)
- `migrations/add_is_archived_to_vehicle_documents.sql` (nuovo)
- `docs/database-reference.md` (aggiornato - struttura tabella)

### ✅ Benefici
- **Gestione scadenze**: Possibilità di archiviare documenti scaduti senza eliminarli
- **Pulizia interfaccia**: Documenti archiviati non appaiono più nelle liste attive
- **Modifica documenti**: Possibilità di aggiornare dati e allegati dei documenti
- **Rinnovi**: Facile gestione rinnovi documenti con aggiornamento data e nuovo allegato
- **Statistiche accurate**: Conteggi scaduti escludono documenti archiviati
- **UX migliorata**: Formato data italiano più intuitivo per gli utenti

### 🔮 Note Tecniche
- Il campo `is_archived` ha default 0 (non archiviato)
- L'indice `idx_vehicle_documents_is_archived` migliora le performance delle query filtrate
- Le API verificano dinamicamente se il campo esiste per compatibilità retroattiva
- La conversione data evita problemi di timezone usando `DATE_FORMAT` nelle query SQL

---

## v2.43.1 - Estensione Periodo Sincronizzazione da 7 a 10 Giorni (Dashboard)

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Modifica Periodo Sincronizzazione Dashboard

#### 🔄 Sincronizzazione Dipendenti e Terzisti
- **Dashboard**: `/dashboard`
- **Periodo aggiornato**: Da 7 giorni a 10 giorni
- **File modificato**: 
  - `src/app/dashboard/page.tsx`

#### 🎨 Pulsanti Modificati
1. **🔄 Sincronizza Dipendente** (Dashboard)
   - Parametro API: `days=10` (precedentemente `days=7`)
   - Messaggio: "Questa operazione sincronizzerà i dati degli ultimi 10 giorni..."
   
2. **🚛 Sincronizza Terzista** (Dashboard)
   - Parametro API: `days=10` (precedentemente `days=7`)
   - Messaggio: "Questa operazione sincronizzerà i dati dei TERZISTI degli ultimi 10 giorni..."

### 🔧 Implementazione Tecnica

#### Modifiche Dashboard (`src/app/dashboard/page.tsx`)
- **handleSyncDipendenti**: Endpoint `/api/viaggi/sync-tab-viaggi?days=10`
- **handleSyncTerzisti**: Endpoint `/api/viaggi/sync-tab-terzisti?days=10`

### 📊 API Interessate
- `/api/viaggi/sync-tab-viaggi` - Sincronizzazione dati viaggi dipendenti
- `/api/viaggi/sync-tab-terzisti` - Sincronizzazione dati viaggi terzisti

### ✅ Benefici Operativi
- ✅ **Copertura estesa**: Sincronizzazione include 3 giorni aggiuntivi di dati rispetto alla versione precedente
- ✅ **Maggiore affidabilità**: Ridotto rischio di perdere dati in periodi festivi o weekend
- ✅ **Flessibilità**: Migliore gestione di ritardi nell'aggiornamento dati
- ✅ **Coerenza**: Entrambi i pulsanti di sincronizzazione della dashboard usano lo stesso periodo (10 giorni)

### 📁 File Modificati
- `src/app/dashboard/page.tsx` - Aggiornati entrambi i pulsanti di sincronizzazione

### 🔮 Note Tecniche
- Il parametro `days` viene passato come query string all'API
- Le API utilizzano `DATE_SUB(NOW(), INTERVAL ${days} DAY)` per filtrare i dati
- La modifica mantiene la compatibilità con il sistema esistente
- Nessuna modifica necessaria al backend (le API già supportano il parametro dinamico)

---

## v2.43.0 - Sistema Resi e Vuoti - Modifica Record e Correzioni

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### ✏️ Modifica Record Esistenti

#### 🆕 Funzionalità Modifica
- **Modal di modifica**: Aggiunta possibilità di modificare i record inseriti direttamente dalla tabella
- **Pulsante modifica**: Aggiunta colonna "Azioni" con pulsante modifica per ogni record
- **Componente dedicato**: Creato `ModificaResiVuotiModal.tsx` per gestire la modifica dei record
- **API endpoint**: Creato endpoint `PUT /api/resi-vuoti/[id]` per aggiornare i record esistenti
- **Ricalcolo automatico**: ID_TARIFFA, Tariffa e Totale_compenso vengono ricalcolati automaticamente durante la modifica
- **Lookup automatico**: Lookup cliente e prodotto con debounce durante la modifica
- **File**: 
  - `src/components/ModificaResiVuotiModal.tsx`
  - `src/app/api/resi-vuoti/[id]/route.ts`
  - `src/app/resi-vuoti/page.tsx`

#### 🔧 Correzioni Caricamento Dati
- **Problema risolto**: La data "Data rif/ddt" non veniva caricata correttamente nel modal di modifica
- **Soluzione**: 
  - Aggiunte funzioni helper `normalizeDateToISO` e `normalizeDateToItalian` per gestire diversi formati di data
  - Migliorato il caricamento iniziale dei dati con fallback multipli
  - Gestione preservazione valore ISO durante la digitazione
  - Conversione automatica nel submit se necessario
- **Risultato**: La data viene sempre caricata e visualizzata correttamente nel formato italiano (gg/mm/aaaa)

#### ✅ Benefici
- **Correzione errori**: Possibilità di correggere record inseriti per errore senza doverli eliminare e reinserire
- **Efficienza**: Modifica rapida direttamente dalla tabella senza navigazione
- **Affidabilità**: Gestione robusta delle date con supporto per diversi formati
- **UX migliorata**: Feedback visivo durante il caricamento e messaggi di successo/errore

---

## v2.42.0 - Sistema Resi e Vuoti - Aggiunta Nuovo Vettore

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🚚 Inserimento Nuovo Vettore

#### 🆕 Funzionalità Aggiunta
- **Possibilità di inserire nuovo vettore**: Aggiunta la stessa funzionalità già presente per il deposito anche al campo Vettore
- **Opzioni disponibili**:
  - Opzione "+ Aggiungi nuovo vettore" nel dropdown
  - Pulsante "+" sempre visibile accanto al dropdown
  - Campo di input per inserire il nome del nuovo vettore
  - Validazione: controllo che il vettore non esista già
  - Tastiera: Enter per confermare, Escape per annullare
- **Comportamento**: Il nuovo vettore viene aggiunto alla lista e selezionato automaticamente
- **Reset automatico**: Gli stati vengono resettati quando il modal viene chiuso
- **File**: `src/components/NuovoResiVuotiModal.tsx`

#### ✅ Benefici
- **Consistenza UX**: Stessa esperienza utente per Deposito e Vettore
- **Flessibilità**: Possibilità di aggiungere nuovi vettori senza modificare il database manualmente
- **Validazione**: Prevenzione duplicati con controllo automatico
- **Usabilità**: Supporto tastiera per operazioni rapide

---

## v2.41.0 - Sistema Resi e Vuoti Non Fatturati - Modal e Ottimizzazioni

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 📦 Conversione Pagina in Modal

#### 🆕 Modal Inserimento Resi e Vuoti
- **Funzionalità**: Convertita la pagina `/resi-vuoti/nuovo` in modal integrato nella pagina principale
- **Vantaggi**:
  - UX migliorata: inserimento senza navigazione tra pagine
  - Ricaricamento automatico: lista aggiornata automaticamente dopo il salvataggio
  - Reset automatico: form resettato quando il modal viene chiuso
  - Interfaccia integrata: tutto in un'unica schermata
- **File**: `src/components/NuovoResiVuotiModal.tsx`
- **Integrazione**: Modal integrato in `src/app/resi-vuoti/page.tsx`

### 🔍 Miglioramenti Lookup Prodotto

#### 🆕 Gestione Spazi Database
- **Problema risolto**: I prodotti nel database hanno spazi finali (es: "0104T             " invece di "0104T")
- **Soluzione**: Query SQL con `TRIM(UPPER(cod_articolo))` e fallback con `LIKE` per gestire spazi
- **Risultato**: Lookup prodotti funziona correttamente anche con spazi finali
- **File**: `src/app/api/resi-vuoti/lookup/route.ts`

#### 🆕 Visualizzazione Descrizione Prodotto
- **Problema risolto**: Descrizione prodotto non veniva mostrata anche se il prodotto era trovato
- **Soluzione**: Aggiunto flag `prodottoTrovato` per tracciare correttamente lo stato del lookup
- **Comportamento**: Descrizione mostrata sempre quando disponibile, anche se `classe_prod` è presente ma `descr_articolo` è vuoto
- **File**: `src/app/resi-vuoti/nuovo/page.tsx` (ora `src/components/NuovoResiVuotiModal.tsx`)

### ⚡ Ottimizzazioni Performance

#### 🆕 Debounce Ridotto
- **Lookup cliente**: Debounce ridotto da 500ms a 300ms per risposta più rapida
- **Lookup prodotto**: Eseguito immediatamente con `requestAnimationFrame` invece di `setTimeout`

#### 🆕 useCallback e Memoizzazione
- **Funzioni memoizzate**: `lookupProdotto`, `ricalcolaTariffa`, `ricalcolaTotaleCompenso`, `handleRigaProdottoChange`
- **Vantaggi**: Evita ricreazioni inutili delle funzioni, migliorando le performance
- **Prevenzione chiamate duplicate**: Aggiunto `lookupInProgressRef` per evitare chiamate API duplicate

#### 🆕 requestAnimationFrame
- **Sostituzione setTimeout**: Uso di `requestAnimationFrame` per eseguire calcoli dopo il render
- **Vantaggi**: Non blocca l'interfaccia utente durante i calcoli

### 💰 Correzioni Calcolo Totale Compenso

#### 🔧 Calcolo Corretto
- **Problema risolto**: Totale compenso non veniva calcolato correttamente quando tariffa e colli erano presenti
- **Causa**: Uso dello stato iniziale invece dello stato corrente durante il calcolo asincrono
- **Soluzione**: Uso di `current.find()` per ottenere sempre i Colli aggiornati quando viene recuperata la tariffa
- **File**: `src/components/NuovoResiVuotiModal.tsx`

### 🗄️ Correzione Inserimento Batch SQL

#### 🔧 Sintassi SQL Corretta
- **Problema risolto**: Errore SQL "You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '?'"
- **Causa**: Sintassi `VALUES ?` non valida per inserimenti multipli con mysql2
- **Soluzione**: Costruzione corretta dei placeholder `(?, ?, ...), (?, ?, ...)` e appiattimento array valori
- **File**: `src/app/api/resi-vuoti/batch/route.ts`

### 🔐 Autenticazione e Route Protection

#### 🆕 Route Protetta
- **Aggiunta**: Route `/resi-vuoti` aggiunta alle route protette del middleware
- **Comportamento**: Richiede autenticazione per accedere alla pagina e alle API
- **File**: `src/middleware.ts`

#### 🆕 Credentials Include
- **Aggiunta**: `credentials: 'include'` a tutte le chiamate API per includere cookie di autenticazione
- **File**: `src/app/resi-vuoti/page.tsx`, `src/components/NuovoResiVuotiModal.tsx`

---

## v2.40.0 - Miglioramenti Preventivi e Upload Vercel Blob

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 💰 Campo IVA% Avanzato nei Preventivi

#### 🆕 Supporto "Esclusa art. 15"
- **Funzionalità**: Aggiunta opzione "Esclusa art. 15" nel campo IVA% delle righe preventivo
- **Comportamento**:
  - Select con opzioni: 0%, 4%, 10%, 22%, Esclusa art. 15
  - Quando selezionata "Esclusa art. 15", l'IVA non viene calcolata per quella riga
  - Salvataggio nel database come valore speciale (-1)
  - Visualizzazione corretta al caricamento dei dati esistenti
- **Calcolo IVA**: L'IVA viene calcolata per riga, escludendo automaticamente le righe con "Esclusa art. 15"
- **File**: `src/components/ManualQuoteEntryModal.tsx`

### 📄 Upload Documenti Preventivi su Vercel Blob

#### 🔧 Upload Sempre su Vercel Blob (anche in locale)
- **Comportamento**: Upload documenti preventivi sempre su Vercel Blob se `BLOB_READ_WRITE_TOKEN` è disponibile
- **Prima**: Solo in produzione
- **Dopo**: Anche in sviluppo locale se il token è presente
- **Path**: `quote-documents/{quoteId}_{timestamp}_{filename}`
- **File**: `src/app/api/vehicles/quotes/route.ts`

#### 🔧 Upload Documenti Fatture su Vercel Blob (anche in locale)
- **Comportamento**: Upload documenti fatture preventivi sempre su Vercel Blob se `BLOB_READ_WRITE_TOKEN` è disponibile
- **Prima**: Solo in produzione
- **Dopo**: Anche in sviluppo locale se il token è presente
- **Path**: `quote-invoice-documents/{quoteId}_{timestamp}_{filename}`
- **File**: `src/app/api/vehicles/quotes/[id]/documents/route.ts`

#### 🔗 Gestione URL Documenti
- **Download documenti**: Corretta gestione URL per download documenti preventivi
- **Comportamento**: Se `file_path` è un URL completo (Vercel Blob), viene usato direttamente
- **Fallback**: Altrimenti viene usato l'endpoint API `/api/files/`
- **File**: `src/app/vehicles/[plate]/page.tsx`

---

## v2.39.0 - Gestione Documenti Veicoli e Upload Vercel Blob

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 📄 Upload Documenti Veicoli

#### 🚀 Pagina Upload Documenti
- **Pagina**: `/vehicles/documents/upload`
- **Funzionalità**: Upload documenti per veicoli con supporto tipi personalizzati
- **Campi**:
  - Veicolo (select con veicoli attivi)
  - Tipo Documento (select con possibilità di aggiungere nuovi tipi)
  - File (PDF, JPEG, PNG, WebP, DOC, DOCX - max 10MB)
  - Data Scadenza (formato gg/mm/aaaa con auto-completamento `/`)
  - Note (opzionale)
- **File**: `src/app/vehicles/documents/upload/page.tsx`

#### 📦 Upload su Vercel Blob Storage
- **Storage**: Vercel Blob Storage (se disponibile `BLOB_READ_WRITE_TOKEN`)
- **Fallback**: Salvataggio locale in sviluppo
- **Path**: `vehicle-documents/{plate}/{documentType}_{timestamp}_{filename}`
- **Access**: Pubblico per visualizzazione/scaricamento
- **File**: `src/app/api/vehicles/[plate]/documents/route.ts`

#### 🗑️ Eliminazione Documenti
- **Funzionalità**: Eliminazione documenti con conferma
- **Comportamento**:
  - Elimina file da Vercel Blob Storage
  - Elimina record dal database
  - Ricarica automatica lista documenti
- **File**: `src/app/vehicles/documents/page.tsx`, `src/app/api/vehicles/[plate]/documents/[id]/route.ts`

### 🗄️ Modifiche Database

#### Modifica Colonna `document_type`
- **Tabella**: `vehicle_documents`
- **Modifica**: Da `ENUM` a `VARCHAR(255)`
- **Motivo**: Supporto per tipi di documento personalizzati
- **Prima**: `enum('libretto','assicurazione','bollo','revisione','revisione_tachigrafo','ztl','altro')`
- **Dopo**: `VARCHAR(255) NOT NULL`
- **File migration**: `migrations/alter_vehicle_documents_document_type.sql`

### 🔌 API Endpoints

#### `/api/vehicles/[plate]/documents`
- **POST**: Upload nuovo documento
  - Body: `FormData` con `file`, `document_type`, `expiry_date?`, `notes?`
  - Response: `{ success: true, message, document: {...} }`
- **GET**: Lista documenti veicolo
  - Response: `{ success: true, documents: [...] }`
- **File**: `src/app/api/vehicles/[plate]/documents/route.ts`

#### `/api/vehicles/[plate]/documents/[id]`
- **DELETE**: Elimina documento
  - Elimina file da Vercel Blob Storage
  - Elimina record dal database
  - Response: `{ success: true, message }`
- **File**: `src/app/api/vehicles/[plate]/documents/[id]/route.ts`

### 🎨 Miglioramenti UI/UX

#### Data Scadenza
- **Formato input**: `gg/mm/aaaa` con auto-inserimento `/`
- **Validazione**: Solo numeri, inserimento automatico `/` dopo 2 e 4 cifre
- **Conversione**: Automatica da formato italiano a ISO per database

#### Tipo Documento Personalizzato
- **Funzionalità**: Possibilità di aggiungere nuovi tipi documento
- **Comportamento**: Input inline quando si seleziona "Aggiungi nuovo tipo"
- **Validazione**: Nome tipo documento obbligatorio

### 📝 Note Tecniche

- **Gestione errori**: Migliorata con messaggi chiari per utente
- **Validazione file**: Controllo tipo MIME e estensione
- **Dimensione massima**: 10MB per file
- **Formattazione date**: Conversione automatica gg/mm/aaaa ↔ YYYY-MM-DD

---

## v2.38.0 - Anagrafica Ricambi e Miglioramenti Dashboard Veicoli

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Funzionalità Anagrafica Ricambi

#### 📦 Tabella Anagrafica Ricambi
- **Tabella**: `parts_catalog` nel database `viaggi_db`
- **Campi**:
  - `codice` (VARCHAR(255), opzionale)
  - `descrizione` (VARCHAR(255), NOT NULL, UNIQUE) - per autocompletamento
  - `categoria` (VARCHAR(255), opzionale) - es: "Filtri", "Freni", ecc.
  - `tipo` (ENUM: 'Ricambio', 'Servizio', 'Manodopera')
  - `um` (VARCHAR(10)) - Unità di misura (NR, PZ, CF, HH, KG, LT)
- **File migration**: `migrations/create_parts_catalog_table.sql`

#### 🔍 Autocompletamento Descrizione
- **Componente**: `ManualQuoteEntryModal`
- **Funzionalità**: Autocompletamento campo "Descrizione" con ricerca nel catalogo
- **Comportamento**:
  - Ricerca dopo 2 caratteri digitati
  - Dropdown con suggerimenti dal catalogo
  - Selezione precompila: codice, categoria, tipo, UM
  - Opzione "Aggiungi all'anagrafica" se voce non esiste
- **File**: `src/components/ManualQuoteEntryModal.tsx`

#### 📋 Campo Categoria
- **Componente**: `ManualQuoteEntryModal`
- **Tipo**: Select dropdown che carica categorie dal database
- **Fonte dati**: `SELECT DISTINCT categoria FROM parts_catalog`
- **Comportamento**: Select semplice identico al campo "Tipo"
- **File**: `src/components/ManualQuoteEntryModal.tsx`

### 🚗 Dashboard Veicoli Migliorata

#### 📊 Card Statistiche Aggiornate
- **Pagina**: `/vehicles`
- **Nuove card**:
  - **Veicoli Attivi**: Conteggio veicoli con `active = 1`
  - **Veicoli Non Attivi**: Conteggio veicoli con `active = 0`
- **Layout**: Tutte le 6 card su una riga (responsive)
- **File**: `src/app/vehicles/page.tsx`

#### 💰 Costo Manutenzioni
- **Modifica**: Mostra solo preventivi approvati del mese corrente
- **Logica**: `YEAR(approved_at) = YEAR(CURDATE()) AND MONTH(approved_at) = MONTH(CURDATE())`
- **Calcolo**: Usa `invoice_amount` se disponibile, altrimenti `taxable_amount + tax_amount`, altrimenti `amount`
- **File**: `src/app/api/vehicles/stats/route.ts`

#### 📋 Preventivi Aperti
- **Modifica**: Mostra solo preventivi in attesa di approvazione
- **Logica**: `status = 'pending'` (rimossi quelli con `status = 'approved'`)
- **File**: `src/app/api/vehicles/stats/route.ts`

### 🎨 Miglioramenti UI/UX

#### Campo Prezzo Unitario (€/u)
- **Problema risolto**: Digitazione non funzionava a causa di formattazione immediata
- **Soluzione**: Stato separato per display (`unitPriceDisplays`) che permette digitazione libera
- **Formattazione**: Applicata solo al blur (quando perde il focus)
- **File**: `src/components/ManualQuoteEntryModal.tsx`

### 🔌 API Endpoints

#### `/api/parts-catalog`
- **GET**: Ricerca pezzi per autocompletamento
  - Query params: `q` (query di ricerca), `limit` (default 10), `categories_only=true` (solo categorie)
  - Response: `{ success: true, data: [...] }` o `{ success: true, categories: [...] }`
- **POST**: Aggiunge nuovo pezzo al catalogo
  - Body: `{ codice?, descrizione, categoria?, tipo, um }`
  - Validazione: `descrizione` obbligatoria e univoca
  - Response: `{ success: true, data: {...} }`
- **File**: `src/app/api/parts-catalog/route.ts`

### 🗄️ Database

#### Nuova Colonna: `part_category` in `maintenance_quote_items`
- **Database**: `viaggi_db`
- **Tabella**: `maintenance_quote_items`
- **Colonna**: `part_category` (VARCHAR(255), NULL)
- **Posizione**: Dopo `item_category`
- **Scopo**: Categoria del pezzo (es: "Filtri", "Freni", ecc.)
- **File migration**: `migrations/add_part_category_to_quote_items.sql`

### 📝 Note Tecniche

- **Autocompletamento**: Implementato con debounce (300ms) per ottimizzare query
- **Dropdown positioning**: Usa `position: fixed` con calcolo dinamico per evitare clipping
- **Formattazione numeri**: Tutti i valori monetari usano formato italiano (virgola decimale)
- **Formattazione date**: Campo data intervento in formato `gg/mm/aaaa` con conversione automatica

---

## v2.37.0 - Gestione Righe Preventivo e Luoghi Intervento

**Data implementazione**: Novembre 2025  
**Stato**: ✅ Completato e testato

### 🎯 Funzionalità Gestione Righe Preventivo

#### 📝 Inserimento Manuale Righe Preventivo
- **Pagina**: `/vehicles/quotes`
- **Modal**: `ManualQuoteEntryModal` per inserimento/modifica righe dettaglio
- **Funzionalità**: 
  - Inserimento manuale righe preventivo con tutti i dettagli
  - Visualizzazione e modifica righe esistenti
  - Calcolo automatico totali (imponibile, IVA, totale)
  - Formattazione numeri con virgola italiana
  - Formattazione data in formato gg/mm/aaaa
- **File**: `src/components/ManualQuoteEntryModal.tsx`

#### 🔍 Badge "Dettaglio" Cliccabile
- **Pagina**: `/vehicles/quotes`
- **Funzionalità**: Badge verde "Dettaglio" cliccabile per visualizzare/modificare righe
- **Indicatore**: Mostra numero righe dettaglio nel tooltip
- **File**: `src/app/vehicles/quotes/page.tsx`

#### 📊 Visualizzazione Righe nella Pagina Dettaglio
- **Pagina**: `/vehicles/quotes/[id]`
- **Sezione**: "Sezione Righe Preventivo" con tabella completa
- **Formattazione**: Numeri con virgola italiana, categorie con badge colorati
- **File**: `src/app/vehicles/quotes/[id]/page.tsx`

### 🎨 Caratteristiche Implementate

#### Modal Inserimento Manuale
- **Campi righe**:
  - Codice (opzionale)
  - Descrizione (obbligatoria)
  - Categoria (Ricambio/Manodopera/Servizio)
  - Quantità
  - Unità di misura (NR/HH/KG/LT/PZ)
  - Prezzo unitario (formattato con virgola)
  - Sconto percentuale
  - Totale riga (calcolato automaticamente)
  - Aliquota IVA
- **Dati preventivo**:
  - KM veicolo
  - Luogo intervento (select editabile)
  - Data intervento (formato gg/mm/aaaa)
- **Totali calcolati**:
  - Imponibile (somma righe con sconto)
  - IVA % (impostabile)
  - IVA (calcolata)
  - Totale (imponibile + IVA)

#### Select Luoghi Intervento
- **Funzionalità**: Select dropdown con luoghi dal database
- **Aggiunta nuovo luogo**: Form inline per aggiungere nuovi luoghi
- **Validazione**: Controllo duplicati, nome obbligatorio
- **Auto-selezione**: Dopo l'aggiunta, il nuovo luogo viene selezionato automaticamente
- **Supporto personalizzato**: Accetta anche valori non presenti nella lista

### 🗄️ Database

#### Nuova Tabella: `intervention_locations`
- **Database**: `viaggi_db`
- **Campi**:
  - `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
  - `name` (VARCHAR(255), NOT NULL, UNIQUE)
  - `description` (TEXT, NULL)
  - `created_at` (TIMESTAMP)
  - `updated_at` (TIMESTAMP)
- **Indice**: `idx_name` su campo `name`
- **File migration**: `migrations/create_intervention_locations_table.sql`

### 🔌 API Endpoints

#### `/api/intervention-locations`
- **GET**: Recupera tutti i luoghi di intervento
  - Query params: `search` (opzionale, ricerca per nome)
  - Response: `{ success: true, locations: [...] }`
- **POST**: Aggiunge un nuovo luogo di intervento
  - Body: `{ name: string, description?: string }`
  - Response: `{ success: true, location: {...}, message: string }`
  - Validazione: Controllo duplicati, nome obbligatorio
- **File**: `src/app/api/intervention-locations/route.ts`

#### `/api/vehicles/quotes/[id]/save-parsed-data`
- **POST**: Salva righe preventivo e dati intervento
  - Body: `{ vehicle_km, intervention_location, intervention_date, taxable_amount, tax_amount, tax_rate, items: [...] }`
  - Conversione data: Formato ISO (YYYY-MM-DD) per MySQL
  - File: `src/app/api/vehicles/quotes/[id]/save-parsed-data/route.ts`

### 📊 Formattazione Numeri e Date

#### Formattazione Numeri
- **Metodo**: `toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })`
- **Campi formattati**:
  - Imponibile
  - IVA
  - Totale
  - Prezzo unitario (€/u)
  - Totale riga
- **Esempio**: `1.234,56` invece di `1234.56`

#### Formattazione Date
- **Formato visualizzazione**: `gg/mm/aaaa` (es: `20/10/2025`)
- **Formato database**: `YYYY-MM-DD` (ISO)
- **Conversione**: Automatica bidirezionale
- **Validazione**: Regex per formato gg/mm/aaaa

### ✅ Benefici Operativi
- ✅ **Tracciamento dettagliato**: Registrazione completa di tutti i pezzi/servizi per ogni preventivo
- ✅ **Confronto prezzi**: Possibilità di confrontare prezzi tra preventivi diversi
- ✅ **Storico manutenzioni**: Tracciamento completo interventi e pezzi sostituiti
- ✅ **Standardizzazione**: Luoghi intervento standardizzati nel database
- ✅ **Formattazione italiana**: Numeri e date in formato italiano familiare
- ✅ **UX migliorata**: Badge cliccabile per accesso rapido alle righe

### 📁 File Modificati/Creati

#### Componenti
- `src/components/ManualQuoteEntryModal.tsx` - Modal inserimento/modifica righe
- `src/app/vehicles/quotes/page.tsx` - Badge dettaglio cliccabile
- `src/app/vehicles/quotes/[id]/page.tsx` - Visualizzazione righe dettaglio

#### API
- `src/app/api/intervention-locations/route.ts` - Gestione luoghi intervento
- `src/app/api/vehicles/quotes/[id]/save-parsed-data/route.ts` - Salvataggio righe (aggiornato)

#### Database
- `migrations/create_intervention_locations_table.sql` - Creazione tabella luoghi

#### File Rimossi
- `src/components/PDFParsingModal.tsx` - Rimosso (funzionalità non utilizzata)
- `src/app/api/vehicles/quotes/[id]/parse-pdf/route.ts` - Rimosso
- `src/lib/pdf-quote-parser.ts` - Rimosso

### 🔮 Note Tecniche
- La tabella `intervention_locations` viene creata automaticamente se non esiste
- I luoghi vengono caricati automaticamente all'apertura del modal
- Il campo "Luogo Intervento" supporta sia selezione da lista che inserimento personalizzato
- La conversione data gestisce automaticamente il formato ISO per MySQL
- I totali vengono ricalcolati automaticamente ad ogni modifica delle righe

---

## v2.36.1 - Estensione Periodo Sincronizzazione da 5 a 7 Giorni

**Data implementazione**: Novembre 2025  
**Stato**: ✅ Completato e testato

### 🎯 Modifica Periodo Sincronizzazione

#### 🔄 Sincronizzazione Dipendenti e Terzisti
- **Dashboard**: `/dashboard`
- **Pagina Viaggi**: `/viaggi`
- **Periodo aggiornato**: Da 5 giorni a 7 giorni
- **File modificati**: 
  - `src/app/dashboard/page.tsx`
  - `src/app/viaggi/page.tsx`

#### 🎨 Pulsanti Modificati
1. **🔄 Sincronizza Dipendente** (Dashboard)
   - Parametro API: `days=7` (precedentemente `days=5`)
   - Messaggio: "Questa operazione sincronizzerà i dati degli ultimi 7 giorni..."
   
2. **🚛 Sincronizza Terzista** (Dashboard)
   - Parametro API: `days=7` (precedentemente `days=5`)
   - Messaggio: "Questa operazione sincronizzerà i dati dei TERZISTI degli ultimi 7 giorni..."

3. **Sincronizzazione Viaggi** (Pagina /viaggi)
   - Parametro API: `days=7` (precedentemente `days=5`)
   - Messaggio: "Questa operazione sincronizzerà i dati degli ultimi 7 giorni..."

### 🔧 Implementazione Tecnica

#### Modifiche Dashboard (`src/app/dashboard/page.tsx`)
- **handleSyncDipendenti**: Endpoint `/api/viaggi/sync-tab-viaggi?days=7`
- **handleSyncTerzisti**: Endpoint `/api/viaggi/sync-tab-terzisti?days=7`

#### Modifiche Pagina Viaggi (`src/app/viaggi/page.tsx`)
- **handleSync**: Endpoint `/api/viaggi/sync-tab-viaggi?days=7`

### 📊 API Interessate
- `/api/viaggi/sync-tab-viaggi` - Sincronizzazione dati viaggi dipendenti
- `/api/viaggi/sync-tab-terzisti` - Sincronizzazione dati viaggi terzisti

### ✅ Benefici Operativi
- ✅ **Copertura estesa**: Sincronizzazione include 2 giorni aggiuntivi di dati
- ✅ **Maggiore affidabilità**: Ridotto rischio di perdere dati in periodi festivi
- ✅ **Flessibilità**: Migliore gestione di ritardi nell'aggiornamento dati
- ✅ **Coerenza**: Tutti i pulsanti di sincronizzazione ora usano lo stesso periodo (7 giorni)

### 📁 File Modificati
- `src/app/dashboard/page.tsx` - Aggiornati entrambi i pulsanti di sincronizzazione
- `src/app/viaggi/page.tsx` - Aggiornato pulsante sincronizzazione viaggi

### 🔮 Note Tecniche
- Il parametro `days` viene passato come query string all'API
- Le API utilizzano `DATE_SUB(NOW(), INTERVAL ${days} DAY)` per filtrare i dati
- La modifica mantiene la compatibilità con il sistema esistente
- Nessuna modifica necessaria al backend (le API già supportano il parametro dinamico)

---

## v2.36.0 - Gestione Stato Dipendenti (Attivo/Inattivo)

**Data implementazione**: Novembre 2025  
**Stato**: ✅ Completato e testato

### 🎯 Funzionalità Gestione Stato Dipendenti

#### 📝 Modifica Stato Dipendente
- **Pagina**: `/gestione/dipendenti/[id]/modifica`
- **Funzionalità**: Campo per modificare lo stato del dipendente (Attivo/Inattivo)
- **Campo Database**: `employees.active` (1 = Attivo, 0 = Inattivo)
- **File**: `src/app/gestione/dipendenti/[id]/modifica/page.tsx`

#### 🔍 Filtro Stato nella Lista Dipendenti
- **Pagina**: `/gestione/dipendenti`
- **Funzionalità**: Dropdown per filtrare dipendenti per stato
- **Opzioni**: Tutti / Attivi / Inattivi
- **Default**: Mostra solo dipendenti attivi
- **File**: `src/app/gestione/dipendenti/page.tsx`

#### 📊 Dashboard Dipendenti
- **Pagina**: `/gestione/dipendenti/dashboard`
- **Funzionalità**: Card "DIPENDENTI ATTIVI" conta solo dipendenti con `active = 1`
- **File**: `src/app/gestione/dipendenti/dashboard/page.tsx`

### 🎨 Caratteristiche Implementate

#### Pagina Modifica Dipendente
- **Campo "Stato Dipendente"**: Dropdown con opzioni "Attivo" / "Inattivo" nella sezione "Dati Contrattuali"
- **Posizione**: Tra "Orario di Lavoro" e "Data Assunzione"
- **Messaggio informativo**: Tooltip che spiega che i dipendenti inattivi non appaiono nelle ricerche principali
- **Salvataggio**: Conversione automatica in formato database (1/0)

#### Pagina Lista Dipendenti
- **Filtro Stato**: Dropdown con tre opzioni
  - **Tutti**: Mostra tutti i dipendenti (attivi e inattivi)
  - **Attivi**: Mostra solo dipendenti con `active = 1` (opzione di default)
  - **Inattivi**: Mostra solo dipendenti con `active = 0`
- **Colonna Stato**: Nuova colonna nella tabella con badge visivi
  - Badge **verde** "Attivo" per dipendenti attivi
  - Badge **rosso** "Inattivo" per dipendenti inattivi
- **Statistiche**: Quando si seleziona "Tutti", mostra conteggio separato di attivi e inattivi

#### Dashboard Dipendenti
- **Conteggio corretto**: La card "DIPENDENTI ATTIVI" ora filtra correttamente solo i dipendenti con `active = 1`
- **Query**: Modificata da `.filter((emp: any) => emp.active)` a `.filter((emp: any) => emp.active === 1)`

### 🔧 Implementazione Tecnica

#### Frontend - Pagina Modifica (`src/app/gestione/dipendenti/[id]/modifica/page.tsx`)
```typescript
// Interfaccia aggiornata
interface Employee {
  // ... altri campi
  active: number | boolean;
}

// Inizializzazione del form
const formattedData = {
  // ... altri campi
  active: employeeData.active === 1 || employeeData.active === true
};

// Salvataggio
const dataToSave = {
  // ... altri campi
  active: formData.active === true || formData.active === 1 ? 1 : 0
};
```

#### Frontend - Lista Dipendenti (`src/app/gestione/dipendenti/page.tsx`)
```typescript
// Nuovo stato per il filtro
const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('active');

// Logica di filtro aggiornata
const filteredAndSortedEmployees = employees.filter(emp => {
  // ... altri filtri
  
  let matchesStatusFilter = true;
  if (statusFilter === 'active') {
    matchesStatusFilter = emp.active === 1;
  } else if (statusFilter === 'inactive') {
    matchesStatusFilter = emp.active === 0;
  }
  
  return matchesDriverFilter && matchesStatusFilter && matchesSearch;
});
```

#### Frontend - Dashboard (`src/app/gestione/dipendenti/dashboard/page.tsx`)
```typescript
// Conteggio dipendenti attivi corretto
const activeEmployees = employeesData.data.filter((emp: any) => emp.active === 1).length;
```

### 📊 Struttura Dati

#### Campo Database
- **Tabella**: `employees`
- **Campo**: `active`
- **Tipo**: `TINYINT(1)` o `INT(1)`
- **Valori**: 
  - `1` = Dipendente Attivo
  - `0` = Dipendente Inattivo
- **Default**: `1` (Attivo) per nuovi dipendenti

### 🎯 Casi d'Uso

1. **Dipendente che lascia l'azienda**: 
   - Impostare stato su "Inattivo" invece di eliminare il record
   - Mantiene lo storico ma nasconde dalle ricerche principali

2. **Dipendente in aspettativa**:
   - Impostare temporaneamente su "Inattivo"
   - Ripristinare ad "Attivo" al rientro

3. **Pulizia lista dipendenti**:
   - La vista di default mostra solo dipendenti attivi
   - Lista più pulita e focalizzata su personale corrente

4. **Report e statistiche**:
   - Dashboard mostra conteggio accurato di dipendenti attualmente operativi
   - Possibilità di analizzare anche dipendenti inattivi quando necessario

### ✅ Benefici Operativi
- ✅ **Gestione storico**: Mantenimento dati dipendenti senza eliminarli
- ✅ **Vista pulita**: Lista dipendenti mostra solo personale attivo di default
- ✅ **Flessibilità**: Possibilità di vedere tutti i dipendenti quando necessario
- ✅ **Statistiche accurate**: Conteggi corretti nelle dashboard e report
- ✅ **Audit trail**: Nessuna perdita di dati storici
- ✅ **UX migliorata**: Badge visivi immediati per identificare lo stato

### 📁 File Modificati
- `src/app/gestione/dipendenti/[id]/modifica/page.tsx` - Aggiunto campo "Stato Dipendente"
- `src/app/gestione/dipendenti/page.tsx` - Aggiunto filtro stato e colonna stato
- `src/app/gestione/dipendenti/dashboard/page.tsx` - Corretto conteggio dipendenti attivi

### 🔮 Note Importanti
- Il filtro di default nella lista dipendenti è **"Attivi"** per mostrare solo personale corrente
- I dipendenti inattivi rimangono accessibili selezionando "Tutti" o "Inattivi" dal filtro
- Il campo `active` è già presente nel database, questa implementazione aggiunge solo l'interfaccia per gestirlo
- Tutti i dipendenti esistenti hanno già un valore per `active` (verificato tramite script di analisi)

---

## v2.35.9 - Importazione Dati Handling da Excel

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Funzionalità Importazione Handling

#### 📥 Importazione Excel Dati Handling
- **Pagina**: `/handling`
- **Funzionalità**: Importazione dati handling da file Excel (.xlsx, .xls) nella tabella `fatt_handling`
- **API**: `/api/handling/import`
- **File**: `src/app/handling/page.tsx`, `src/app/api/handling/import/route.ts`

#### 🎨 Caratteristiche Implementate
- **Upload file Excel**: Pulsante "Importa Excel" nella pagina handling
- **Validazione file**: Controllo formato file (.xlsx, .xls) e presenza dati
- **Controllo duplicati**: Verifica preventiva se il file è già stato importato per lo stesso mese
- **Mapping automatico**: Lettura automatica colonne Excel e mapping ai campi database
- **Precisione decimali**: Supporto per valori decimali con precisione fino a 4 decimali (`DECIMAL(12,4)`)
- **Calcolo deposito**: Ricerca automatica `dep` dalla tabella `tab_deposito` basata su `div`
- **Batch insertion**: Inserimento dati in batch per ottimizzare le performance
- **Feedback utente**: Messaggi dettagliati su righe importate, errori e totale righe

#### 🔧 Implementazione Tecnica

##### Frontend (`src/app/handling/page.tsx`)
- **Pulsante importazione**: Aggiunto pulsante "Importa Excel" con icona
- **File input**: Selezione file tramite input HTML nativo
- **Loading state**: Indicatore di caricamento durante l'importazione
- **Messaggi successo/errore**: Alert dettagliati con statistiche importazione
- **Reload automatico**: Ricaricamento pagina dopo importazione riuscita

##### Backend (`src/app/api/handling/import/route.ts`)
- **Lettura Excel**: Utilizzo libreria `xlsx` per parsing file
- **Mapping colonne**: Mapping automatico colonne Excel ai campi database
- **Conversione dati**: 
  - Numeri con precisione preservata (fino a 4 decimali)
  - Date convertite da formato Excel a formato database
  - Stringhe con trim automatico
- **Controllo duplicati**: Verifica `source_name` + `mese` prima dell'importazione
- **JOIN deposito**: Ricerca `dep` tramite JOIN con `tab_deposito` usando `div`
- **Batch processing**: Inserimento dati in batch per ottimizzazione
- **Gestione errori**: Cattura e reporting errori dettagliati

#### 📊 Struttura Dati

##### Campi Importati
- Informazioni documento: `doc_mat`, `doc_acq`, `EsMat`, `EsMat_1`
- Informazioni materiale: `Materiale`, `descrizione_materiale`, `gr_m`, `comp`
- Informazioni movimento: `tipo_movimento`, `data_mov_m`, `quantita`, `UMO`, `qta_uma`
- Informazioni finanziarie: `imp_hf_um`, `imp_resi_v`, `imp_doc`, `tot_hand`
- Informazioni organizzative: `Appalto`, `BU`, `em_fatt`, `rag_soc`, `div`, `dep`, `mag`
- Informazioni cliente: `Cliente`, `tipo_imb`
- Metadati: `mese`, `source_name` (nome file)

##### Precisione Decimali
- **Colonne decimali**: `tot_hand`, `imp_hf_um`, `imp_resi_v`, `imp_doc`
- **Precisione**: `DECIMAL(12,4)` per supportare fino a 4 decimali
- **Preservazione**: Valori Excel importati con precisione originale mantenuta

#### ⚠️ Limitazioni Attuali
- **Controllo duplicati**: Basato su `source_name` + `mese`, non su contenuto dati
- **Indice unico**: Non ancora implementato (previsto: `doc_mat + materiale + mese + div + pos`)
- **Prevenzione manuale**: Attualmente l'utente deve evitare di importare lo stesso file due volte

#### 🔄 Flusso Importazione
1. Utente clicca "Importa Excel" nella pagina `/handling`
2. Selezione file Excel tramite file picker
3. Validazione file (formato e presenza dati)
4. Verifica duplicati (`source_name` + `mese`)
5. Lettura e parsing file Excel
6. Mapping colonne ai campi database
7. Ricerca `dep` per ogni record tramite `div`
8. Conversione dati (numeri, date, stringhe)
9. Inserimento batch nel database
10. Report risultati (righe importate, errori, totale)

#### ✅ Benefici Operativi
- ✅ **Automazione**: Importazione rapida dati handling senza inserimento manuale
- ✅ **Precisione**: Mantenimento precisione decimali fino a 4 cifre
- ✅ **Tracciabilità**: Campo `source_name` per identificare origine dati
- ✅ **Performance**: Batch insertion per importazioni veloci
- ✅ **Feedback**: Messaggi chiari su esito importazione
- ✅ **Prevenzione errori**: Controllo duplicati preventivo

#### 📁 File Modificati/Creati
- `src/app/handling/page.tsx` - Aggiunto pulsante e logica importazione
- `src/app/api/handling/import/route.ts` - Endpoint API importazione
- `migrations/increase_handling_decimal_precision.sql` - Aumento precisione colonne decimali

#### 🔮 Miglioramenti Futuri Pianificati
- **Indice unico**: Implementazione indice unico `doc_mat + materiale + mese + div + pos` per prevenzione duplicati a livello database
- **Gestione duplicati**: Script per identificazione e rimozione duplicati esistenti
- **Validazione avanzata**: Controlli aggiuntivi su integrità dati prima dell'importazione
- **Report dettagliato**: Pagina dedicata con storico importazioni e statistiche

---

## v2.35.8 - Correzione Conteggio Giorni Ferie Dashboard Autisti

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Problema Riscontrato
- La card "Ferie e Permessi utilizzati" nella dashboard autisti mostrava 4 giorni
- Le richieste effettivamente approvate e visibili nello storico erano solo 3 giorni
- Discrepanza tra conteggio visivo e dati reali

### 🔍 Analisi della Causa
- Il valore mostrato nella card proveniva dal campo `vacation_days_used` nel database
- Questo campo viene aggiornato tramite una procedura di ricalcolo saldi
- La procedura includeva anche richieste vecchie o con status diversi da 'approved'
- La tabella dello storico mostra solo le ultime 5 richieste recenti (limit=5)

### ✅ Soluzione Implementata

#### 1. Correzione Ricalcolo Saldi
- **Filtro status**: Filtro `status = 'approved'` per considerare solo richieste approvate
- **Anno corrente**: Limitato il calcolo all'anno corrente con `YEAR(start_date) = anno_corrente`
- **Aggiornamento database**: Corretto il valore da 4 a 3 giorni per l'utente vincenzo.cordella

#### 2. Miglioramenti UI Dashboard
- **Titolo sezione**: Aggiornato da "Storico Richieste" a "Ultime 5 richieste" per chiarezza
- **Pulsante navigazione**: Aggiunto pulsante "Mostra tutte" che reindirizza a `/autisti/ferie?tab=storico`
- **Coerenza dati**: Ora la card riflette esattamente le richieste visibili nello storico

### 📊 Risultato Finale
- ✅ Card "Ferie e Permessi utilizzati" mostra correttamente 3 giorni
- ✅ Allineamento perfetto tra conteggio card e richieste visibili
- ✅ Navigazione migliorata verso storico completo
- ✅ Trasparenza dati per l'utente

### 📁 File Modificati
- `src/app/autisti/dashboard/page.tsx` - Aggiornato titolo sezione e aggiunto pulsante navigazione

---

## 📑 Indice

- [v2.35.9 - Importazione Dati Handling da Excel](#v2359)
- [v2.35.8 - Correzione Conteggio Giorni Ferie Dashboard Autisti](#v2358)
- [v2.35.7 - Correzioni e Miglioramenti Recenti](#v2357)
- [v2.35.6 - Modifica Selettiva Richieste Ferie](#v2356)
- [v2.35.5 - Rimozione Campi Patente Ridondanti](#v2355)
- [v2.35.4 - Caricamento Allegati Richieste Ferie](#v2354)
- [v2.35.3 - Ottimizzazioni Dashboard Autisti](#v2353)
- [v2.35.2 - Compatibilità Next.js 15](#v2352)
- [v2.35.0 - Toggle Card Profilo Dashboard](#v2350)
- [v2.34.0 - Sistema Gestione Ferie Dipendenti](#v2340)
- [v2.33.2 - Correzioni Filtri e Date](#v2332)
- [v2.33.1 - Ottimizzazioni UI](#v2331)
- [v2.32.3 - Dashboard Autisti Completa](#v2323)
- [v2.32.2 - Sistema Gestione Documenti](#v2322)
- [v2.32.1 - Correzioni API Dipendenti](#v2321)

---

## 🔧 v2.35.7 - Correzioni e Miglioramenti Recenti ⭐ **NUOVO**

### 🎯 Correzione Generazione ID Dipendenti

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

#### ❌ Problema Precedente
- Gli ID dei dipendenti venivano generati come `EMP{timestamp}` (es. `EMP1762511129473`)
- Il campo `nominativo` veniva calcolato correttamente ma l'ID non corrispondeva
- Alcuni record esistenti avevano ID errati nel database

#### ✅ Soluzione Implementata

##### Generazione ID Corretta (`src/lib/db-employees.ts`)
- **ID basato su nome completo**: L'ID viene ora generato da `nome + cognome` invece di `EMP{timestamp}`
- **Gestione duplicati**: Se esiste già un dipendente con lo stesso nome, viene aggiunto un numero progressivo (es. "Francesca Rutigliano 1", "Francesca Rutigliano 2")
- **Fallback intelligente**: Se il nome è vuoto o ci sono troppi duplicati, usa un timestamp come fallback
- **Coerenza ID/Nominativo**: Il campo `nominativo` è sempre uguale all'ID per garantire coerenza

##### Correzione Record Esistenti
- **Script di correzione**: Creato endpoint temporaneo per correggere record con ID errati
- **Gestione conflitti**: Gestione corretta dei conflitti di unicità nella tabella `employee_leave_balance`
- **Aggiornamento riferimenti**: Aggiornati tutti i riferimenti nelle tabelle correlate (`employee_documents`, `employee_leave_requests`, `employee_leave_balance`)

#### 📋 Esempi

**Prima (Errato)**
```
ID: EMP1762511129473
Nominativo: EMP1762511129473
Nome: Francesca
Cognome: Rutigliano
```

**Dopo (Corretto)**
```
ID: Francesca Rutigliano
Nominativo: Francesca Rutigliano
Nome: Francesca
Cognome: Rutigliano
```

#### ✅ Benefici
- ✅ **Coerenza dati**: ID e nominativo corrispondono sempre al nome completo
- ✅ **Leggibilità**: ID più leggibili e intuitivi
- ✅ **Tracciabilità**: Più facile identificare i dipendenti dal loro ID
- ✅ **Compatibilità**: Gestione corretta dei duplicati con numeri progressivi

#### 📁 File Modificati
- `src/lib/db-employees.ts` - Modificata funzione `createEmployee` per generare ID corretti

---

### 🎨 Riorganizzazione Dashboard Dipendenti

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

#### 📊 Nuovo Ordine Sezioni Dashboard (`src/app/gestione/dipendenti/dashboard/page.tsx`)
1. **Card statistiche** (Dipendenti Totali, Attivi, Autisti, Personale, Documenti Totali, Validi, Scaduti, In Scadenza)
2. **Azioni Rapide** (Aggiungi Anagrafica, Carica Documenti, Gestisci Ferie, Report e Statistiche)
3. **Documenti Scaduti - Priorità Alta**
4. **Documenti in Scadenza**
5. **Richieste Ferie Pendenti**
6. **Grafici** (Stati Documenti, Distribuzione Documenti per Tipo)

#### 🎯 Miglioramenti UX
- **Azioni Rapide prominenti**: Posizionate dopo le statistiche per accesso rapido
- **Informazioni critiche prima**: Documenti scaduti e ferie pendenti prima dei grafici
- **Flusso logico**: Ordine che segue il flusso di lavoro naturale dell'utente

#### 📁 File Modificati
- `src/app/gestione/dipendenti/dashboard/page.tsx` - Riorganizzazione layout sezioni

---

### 🔗 Miglioramenti Navigazione

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

#### ➕ Aggiunta Pulsante Dashboard (`src/app/gestione/employees/page.tsx`)
- **Nuovo pulsante**: Aggiunto pulsante "Dashboard" nella pagina `/gestione/employees`
- **Posizionamento**: Prima del pulsante "Gestione Società"
- **Link**: Porta a `/gestione/dipendenti/dashboard`
- **Icona**: `fa-tachometer-alt`

#### 🔄 Rinominazione Pulsante (`src/app/gestione/employees/ferie/page.tsx`)
- **Vecchio testo**: "Torna alla Gestione"
- **Nuovo testo**: "Elenco Personale"
- **Link**: Porta a `/gestione/employees`
- **Icona**: `fa-users`

#### 🗑️ Rimozione Link Ridondanti
- **Rimossi link**: Eliminati link "Gestione Dipendenti" che puntavano a `/gestione/employees` da:
  - Breadcrumb pagina ferie
  - Pulsante "Torna alla Gestione" (sostituito con "Elenco Personale")
  - Pulsante pagina gestione società

#### ✅ Benefici
- ✅ **Navigazione migliorata**: Accesso più rapido alla dashboard
- ✅ **Terminologia chiara**: "Elenco Personale" più descrittivo di "Torna alla Gestione"
- ✅ **Riduzione ridondanze**: Meno link duplicati e confusione

#### 📁 File Modificati
- `src/app/gestione/employees/page.tsx` - Aggiunto pulsante Dashboard
- `src/app/gestione/employees/ferie/page.tsx` - Rinominato pulsante e rimosso breadcrumb
- `src/app/gestione/companies/page.tsx` - Rimosso link ridondante

---

## ✏️ v2.35.6 - Modifica Selettiva Richieste Ferie

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Modifica Parziale dei Campi

#### ✏️ Modal di Modifica Migliorato
- **Pagina**: `/gestione/employees/ferie`
- **Funzionalità**: Possibilità di modificare solo i campi necessari senza dover reinserire tutti i dati
- **File**: `src/app/gestione/employees/ferie/page.tsx`, `src/app/api/employees/leave/[id]/route.ts`, `src/lib/db-employees.ts`

#### 🎨 Caratteristiche Implementate
- **Modifica selettiva**: Solo i campi modificati vengono inviati al backend
- **Confronto intelligente**: Confronto automatico tra valori originali e modificati
- **Modifica allegato**: Possibilità di aggiungere, modificare o eliminare solo l'allegato
- **Modifica tipo**: Possibilità di modificare solo il tipo di richiesta
- **Modifica date**: Possibilità di modificare solo le date senza toccare altri campi
- **Modifica note**: Possibilità di modificare solo le note
- **Validazione**: Validazione solo sui campi modificati
- **Messaggio informativo**: Avviso se non ci sono modifiche da salvare

#### 🔧 Implementazione Tecnica

##### Frontend (`src/app/gestione/employees/ferie/page.tsx`)
- **Stato `originalRequestData`**: Salva i valori originali della richiesta quando si apre il modal
- **Confronto campi**: Confronta automaticamente i valori del form con quelli originali
- **Invio selettivo**: Invia solo i campi che sono stati effettivamente modificati
- **Gestione date**: Normalizzazione automatica delle date per il confronto (DD/MM/YYYY ↔ YYYY-MM-DD)
- **Gestione ore**: Confronto numerico per le ore dei permessi

##### Backend (`src/app/api/employees/leave/[id]/route.ts`)
- **Gestione FormData**: Estrae solo i campi presenti nel FormData (non null)
- **Gestione JSON**: Gestisce correttamente i campi opzionali nelle richieste JSON
- **Validazione condizionale**: Valida solo i campi che vengono effettivamente inviati
- **Prevenzione errori**: Evita errori "Column cannot be null" quando i campi non vengono inviati

##### Database (`src/lib/db-employees.ts`)
- **Rimozione vincolo stato**: Rimosso il vincolo che impediva la modifica delle richieste non in stato "pending"
- **Aggiornamento parziale**: La funzione `updateLeaveRequest` aggiorna solo i campi forniti

#### ✅ Benefici Operativi
- ✅ **Efficienza**: Non serve reinserire tutti i dati per modifiche minori
- ✅ **Velocità**: Operazioni più rapide per modifiche parziali
- ✅ **Sicurezza**: Riduce il rischio di errori accidentali su campi non modificati
- ✅ **Flessibilità**: Permette modifiche anche su richieste già approvate o rifiutate
- ✅ **User-friendly**: Interfaccia più intuitiva e meno frustrante

#### 📁 File Modificati
- `src/app/gestione/employees/ferie/page.tsx` - Aggiunto confronto campi e invio selettivo
- `src/app/api/employees/leave/[id]/route.ts` - Gestione corretta campi opzionali nel FormData
- `src/lib/db-employees.ts` - Rimosso vincolo stato "pending" per le modifiche

---

## 🗑️ v2.35.5 - Rimozione Campi Patente Ridondanti

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Rimozione Campi Non Utilizzati

#### 🗑️ Campi Rimossi dalla Tabella `employees`
- **`driver_license_number`** - Numero patente (rimosso)
- **`driver_license_expiry`** - Scadenza patente (rimosso)

#### 📊 Motivazione
- I campi erano ridondanti rispetto al campo `patente` già presente
- Le informazioni di patente sono gestite tramite la tabella `employee_documents` per maggiore flessibilità
- Semplificazione schema database e riduzione duplicazione dati

#### 🔧 Modifiche Database
- **Colonne rimosse**: `driver_license_number`, `driver_license_expiry` dalla tabella `employees`
- **Script SQL**: Eseguito automaticamente tramite endpoint API temporaneo
- **Risultato**: ✅ Colonne rimosse con successo dal database

#### 📝 Modifiche Codice

##### Interfaccia TypeScript (`src/lib/db-employees.ts`)
- Rimossi `driver_license_number` e `driver_license_expiry` dall'interfaccia `Employee`
- Rimossi dalla query INSERT nella funzione `createEmployee`

##### Form Nuovo Dipendente (`src/app/gestione/dipendenti/nuovo/page.tsx`)
- Rimossi dall'interfaccia `FormData`
- Rimossi dall'inizializzazione dello stato `formData`
- Rimossi dal submit del form
- Rimossi i campi HTML del form (Numero Patente e Scadenza Patente)

##### API Route (`src/app/api/employees/route.ts`)
- Rimossi dall'endpoint POST che crea nuovi dipendenti

#### ✅ Benefici Operativi
- ✅ **Schema semplificato**: Meno campi ridondanti nel database
- ✅ **Manutenibilità**: Codice più pulito e coerente
- ✅ **Coerenza dati**: Informazioni patente gestite tramite sistema documenti
- ✅ **Riduzione complessità**: Meno campi da gestire nel form e nelle API

#### 📁 File Modificati
- `src/lib/db-employees.ts` - Rimossi campi dall'interfaccia e query INSERT
- `src/app/gestione/dipendenti/nuovo/page.tsx` - Rimossi campi dal form
- `src/app/api/employees/route.ts` - Rimossi campi dall'API POST
- Database `employees` - Colonne rimosse dalla tabella

---

## 📎 v2.35.4 - Caricamento Allegati Richieste Ferie

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Implementazione Caricamento File Allegati

#### 📎 Campo Allegato nel Form Richieste Ferie
- **Pagina**: `/gestione/employees/ferie`
- **Funzionalità**: Possibilità di caricare un file allegato quando si crea una nuova richiesta ferie
- **Campo database**: `attachment_url` nella tabella `employee_leave_requests`
- **File**: `src/app/gestione/employees/ferie/page.tsx`

#### 🎨 Caratteristiche Implementate
- **Input file**: Campo con validazione tipo file e dimensione
- **Formati supportati**: PDF, JPG, PNG, WebP
- **Dimensione massima**: 10MB
- **Preview file**: Badge che mostra il nome del file selezionato
- **Rimozione file**: Pulsante per rimuovere il file prima dell'invio
- **Validazione frontend**: Controllo tipo file e dimensione prima dell'invio

#### 🔧 Implementazione Tecnica
- **Stato React**: `attachmentFile` per gestire il file selezionato
- **Invio FormData**: Se presente file allegato, invio FormData invece di JSON
- **API compatibile**: L'API già gestisce l'upload su Vercel Blob Storage
- **Reset form**: File resettato dopo creazione richiesta o annullamento

#### 📤 Flusso Upload
1. Utente seleziona file tramite input file
2. Validazione frontend (tipo e dimensione)
3. Se validato, file aggiunto al FormData
4. Invio FormData all'API `/api/employees/leave`
5. API carica file su Vercel Blob Storage
6. URL file salvato nel campo `attachment_url`

#### ✅ Benefici Operativi
- ✅ **Documentazione completa**: Possibilità di allegare moduli o documenti alle richieste
- ✅ **Tracciabilità**: Collegamento diretto tra richiesta e documento allegato
- ✅ **User-friendly**: Validazione frontend per feedback immediato
- ✅ **Compatibilità**: Supporto multipli formati documenti comuni

#### 📁 File Modificati
- `src/app/gestione/employees/ferie/page.tsx` - Aggiunto campo file input e gestione upload

---

## 🎨 v2.35.3 - Ottimizzazioni Dashboard Autisti

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Miglioramenti Interfaccia Dashboard Personale

#### 🚗 Pulsante Monitoraggio
- **Aggiunta**: Nuovo pulsante "Monitoraggio" nella sezione "Azioni Rapide"
- **Funzionalità**: Link esterno a `https://gestione-viaggi.vercel.app/`
- **Design**: Pulsante con sfondo blu (`btn-primary`) e icona camion (`Truck`)
- **File**: `src/app/autisti/dashboard/page.tsx`
- **Posizionamento**: Aggiunto come quarto pulsante nella sezione "Azioni Rapide"

#### 🗑️ Rimozione Pulsante Timesheet
- **Rimozione**: Pulsante "Timesheet" eliminato dalla dashboard
- **Motivazione**: Funzionalità non ancora implementata, rimosso per evitare link non funzionanti
- **File**: `src/app/autisti/dashboard/page.tsx`

#### 📐 Ottimizzazione Layout Pulsanti
- **Modifica**: Layout pulsanti "Azioni Rapide" ottimizzato
- **Prima**: `col-md-2` (4 pulsanti occupavano 8 colonne su 12, lasciando spazio vuoto)
- **Dopo**: `col-md-3` (4 pulsanti occupano 12 colonne su 12, utilizzando tutta la larghezza)
- **Responsive**: Su mobile restano `col-6` (2 pulsanti per riga)
- **Risultato**: Migliore utilizzo spazio disponibile su schermi desktop/tablet

#### 📋 Pulsanti Sezione "Azioni Rapide"
La sezione ora contiene:
1. **Richiedi Ferie** - Link a `/autisti/ferie` (verde outline)
2. **I Miei Documenti** - Link a `/autisti/documenti` (blu outline)
3. **Modifica Profilo** - Link a `/gestione/employees/profile` (giallo outline)
4. **Monitoraggio** - Link esterno a `https://gestione-viaggi.vercel.app/` (blu pieno)

#### ✅ Benefici Operativi
- ✅ **Accesso rapido**: Collegamento diretto al sistema di monitoraggio viaggi
- ✅ **Interfaccia pulita**: Rimozione link non funzionanti migliora UX
- ✅ **Layout ottimizzato**: Migliore utilizzo spazio disponibile
- ✅ **Responsive design**: Mantenimento funzionalità su tutti i dispositivi

---

## 🔧 v2.35.2 - Compatibilità Next.js 15

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Correzioni Database e Compatibilità Framework

#### 🗄️ Correzione ID Dipendente Alberto Racano

##### 📊 Problema Risolto
- **ID originale**: "Alberto Racano"
- **ID aggiornato**: "Alberto Vincenzo Racano"
- **Necessità**: Mantenimento integrità referenziale con tutte le tabelle collegate
- **Complessità**: Foreign key constraints impedivano aggiornamento diretto

##### 🛠️ Soluzione Implementata
**Script**: `update-employee-id-simple.js`  
**Approccio**: Transazione atomica con disabilitazione temporanea vincoli

##### 📈 Risultati Aggiornamento
- ✅ **1 record** aggiornato in `travels` (campo `affiancatoDaId`)
- ✅ **104 record** aggiornati in `travels` (campo `nominativoId`)
- ✅ **0 record** aggiornati in `employee_leave_requests` (nessuna richiesta esistente)
- ✅ **1 record** aggiornato in `employee_leave_balance`
- ✅ **1 record** aggiornato in `employees`
- ✅ **Totale**: 107 record aggiornati con successo

#### 🔧 Compatibilità Next.js 15

##### 📊 Errori TypeScript Risolti
**Problema**: Parametri asincroni nelle API routes non gestiti correttamente  
**File coinvolti**: `src/app/api/employees/leave/[id]/route.ts`

##### 🛠️ Correzioni Implementate
```typescript
// PRIMA (errore)
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const id = parseInt(params.id);
}

// DOPO (corretto)
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);
}
```

##### 📊 Correzione Proprietà Gestione Ferie
**Problema**: Errore `request.hours` non esistente nel tipo `LeaveRequest`  
**File**: `src/app/gestione/employees/ferie/page.tsx`  
**Correzione**: `request.hours` → `request.hours_requested`

#### ✅ Risultati Finali
- ✅ **Build completata** senza errori TypeScript
- ✅ **Database aggiornato** con integrità mantenuta
- ✅ **Compatibilità Next.js 15** garantita
- ✅ **Funzionalità ferie** estese per tutti gli stati richieste
- ✅ **105 viaggi storici** mantenuti con nuovo ID dipendente

---

## 🎛️ v2.35.0 - Toggle Card Profilo Dashboard

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Miglioramento UX Dashboard Autisti

#### 📱 Toggle Card Profilo Dipendente
- **Pagina**: `/autisti/dashboard`
- **Funzionalità**: Toggle per ridurre/espandere la card "Profilo Dipendente"
- **Beneficio**: Ottimizzazione spazio disponibile nella dashboard

#### 🎨 Implementazione Tecnica
- **Stato React**: `profileCardExpanded` per controllo espansione
- **Icone dinamiche**: ChevronUp/ChevronDown per indicare stato
- **Header clickable**: Intera area header cliccabile per toggle
- **Stile coerente**: Pattern uniforme con altre sezioni espandibili

#### ✅ Caratteristiche
- **Stato predefinito**: Card espansa al caricamento pagina
- **Interazione intuitiva**: Cursor pointer e feedback visivo
- **Contenuto condizionale**: Mostra/nasconde tutto il contenuto profilo
- **Accessibilità**: Indicatori visivi chiari dello stato

#### 🎯 Benefici UX
- **Gestione spazio**: Controllo utente sulla visualizzazione contenuto
- **Navigazione migliorata**: Possibilità di focalizzarsi su altre informazioni
- **Coerenza interfaccia**: Stile uniforme con resto della dashboard
- **Ottimizzazione mobile**: Migliore utilizzo spazio su schermi piccoli

#### 📁 File Modificati
- `src/app/autisti/dashboard/page.tsx` - Implementazione toggle card profilo

---

## 🏖️ v2.34.0 - Sistema Gestione Ferie Dipendenti

**Data implementazione**: Gennaio 2025  
**Stato**: 🚧 In sviluppo - Analisi completata

### 🎯 Sistema Completo Gestione Ferie e Permessi

#### 📊 Analisi File Excel Saldi Ferie
- **File analizzato**: `import/Saldi ferie.xlsx`
- **Struttura identificata**:
  - **Foglio1**: 21 righe (20 dipendenti + intestazione)
  - **Colonne**: Anno, Mese, Cognome, Nome, Centri di costo, Ferie-Residue, EX FEST-F-Residue, ROL-R-Residue, id, cdc
  - **Foglio2**: Mappatura centri di costo (Centro di costo → cdc)
- **Valori**: Già in ore, import diretto senza conversioni
- **Mapping**: Dipendenti tramite nome/cognome, centri di costo con foglio separato

#### 🗄️ Database Design
- **Tabella employee_leave_balance**: Estesa con campi ore (vacation_hours_remaining, ex_holiday_hours_remaining, rol_hours_remaining)
- **Tabella employee_leave_requests**: Aggiunto campo hours_requested per gestione permessi in ore
- **Logica**: Ferie in giorni, permessi (Ex Festività/ROL) in ore, conversione 1 giorno = 8 ore

#### 🛠️ Implementazione Pianificata
1. **Migration database**: Aggiunta campi ore alle tabelle esistenti
2. **Funzione import Excel**: Lettura file con mapping automatico dipendenti
3. **API endpoint**: `/api/employees/import-leave-balance` per caricamento mensile
4. **Interface upload**: Pagina `/gestione/employees/ferie` con upload Excel
5. **Dashboard saldi**: Visualizzazione saldi ore/giorni per dipendente
6. **Form richieste**: Selezione ore/giorni basata su tipologia richiesta

#### ✅ Benefici Attesi
- **Automazione**: Import mensile saldi senza inserimento manuale
- **Precisione**: Gestione ore per permessi, giorni per ferie
- **Controllo**: Validazione saldi prima approvazione richieste
- **Tracciabilità**: Storico completo richieste e saldi

---

## 🗓️ v2.33.2 - Correzioni Filtri e Formattazione Date

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Risoluzione Problemi Filtri e Date

#### 📊 Fix Filtri Mese Vista Raggruppata
- **Problema**: Filtro mese non funzionante nella vista raggruppata gestione consegne
- **File API**: `src/app/api/gestione/route.ts`
- **Correzione**: Aggiunto estrazione parametro `mese` dall'URL
- **Risultato**: Filtro mese ora applicato correttamente in vista raggruppata

#### 🔄 Fix Passaggio Parametro Mese Frontend
- **Problema**: Parametro `mese` non passato dal frontend all'API
- **File**: `src/components/DeliveryTable.tsx`
- **Correzione**: Aggiunto 'mese' all'array `filterParams`
- **Risultato**: Parametro mese ora correttamente passato all'API

#### 📅 Formattazione Date Italiana Tabella
- **File**: `src/components/DeliveryTable.tsx`
- **Modifica**: Funzione `formatDate` con opzioni specifiche formato italiano
- **Risultato**: Date sempre in formato gg/mm/aaaa (es: 15/01/2024)

#### 🎛️ Campi Data Filtri con DateInput
- **File**: `src/components/DeliveryFilters.tsx`
- **Modifiche**: Sostituiti campi "Data Da" e "Data A" con componente `DateInput`
- **Benefici**:
  - Auto-completamento barre oblique
  - Validazione automatica date
  - Formato gg/mm/aaaa garantito
  - Blocco caratteri non numerici
  - Gestione anni bisestili

#### ✅ Benefici Operativi
- ✅ **Filtri funzionanti**: Vista raggruppata applica correttamente tutti i filtri
- ✅ **Formato italiano**: Date uniformi in formato gg/mm/aaaa
- ✅ **UX migliorata**: Input date intuitivi con validazione automatica
- ✅ **Coerenza applicazione**: Formato date uniforme in tutta l'app

---

## 🔧 v2.33.1 - Ottimizzazioni UI

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Miglioramenti Interfaccia Utente

#### 🔗 Fix Link Ferie Autista
- **Problema**: Errore 404 cliccando "Vedi Tutte" dalla pagina autista
- **File**: `src/app/gestione/autisti/[id]/page.tsx`
- **Correzione**: Href da `/gestione/autisti/ferie` a `/gestione/employees/ferie`
- **Risultato**: Link funzionante per visualizzazione ferie complete

#### 📅 Ottimizzazione Calendario Veicoli
- **File**: `src/app/vehicles/schedules/calendar/page.tsx`
- **Modifica**: Unificazione filtri e legenda in singola card "🎛️ Filtri e Legenda"
- **Layout**: Filtri a sinistra, legenda eventi veicoli a destra, legenda ferie sotto
- **Benefici**: Risparmio spazio verticale, migliore organizzazione visiva

#### 🏷️ Aggiornamento Terminologia Dashboard
- **File**: `src/app/dashboard/page.tsx`
- **Modifiche**:
  - "Autisti" → "Personale"
  - "Dashboard Autisti" → "Dashboard Personale"
  - "Società" → "Società Trasporti"
- **Risultato**: Terminologia più appropriata e specifica

#### 📊 Riorganizzazione Card Anagrafiche
- **File**: `src/app/dashboard/page.tsx`
- **Nuovo ordine**:
  1. Dashboard Personale (col-12) - in evidenza
  2. Personale (col-6)
  3. Società Trasporti (col-6)
  4. Fornitori (col-6)
  5. Categorie (col-6)
- **Layout**: Dashboard Personale su tutta la larghezza, altri elementi 2x2

#### 🔧 Fix Eventi Ferie Calendario
- **File**: `src/app/api/employees/leave/calendar/route.ts`
- **Problema**: Eventi ferie mostravano "undefined" invece del nome autista
- **Causa**: Codice cercava `employee_name` ma query SQL recuperava `nome` e `cognome` separati
- **Correzione**: Sostituito `leave.employee_name` con `${leave.cognome} ${leave.nome}`

#### ✅ Benefici Operativi
- ✅ **Navigazione corretta**: Tutti i link funzionanti
- ✅ **Visualizzazione ottimizzata**: Calendario più compatto e organizzato
- ✅ **Terminologia coerente**: Linguaggio appropriato per gestione personale
- ✅ **Layout migliorato**: Dashboard più intuitiva e funzionale
- ✅ **Dati corretti**: Eventi calendario con nomi dipendenti visibili

---

## 🔧 v2.32.2 - Fix Critico company_name vs company_id

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Risoluzione Errore Critico

#### 🛠️ Problema Identificato
- **Errore**: API PUT `/api/employees/[id]` restituiva errore 500
- **Messaggio**: "Unknown column 'company_name' in 'field list'"
- **Causa**: Campo `company_name` inviato per aggiornamento ma non esistente in tabella `employees`
- **Impatto**: Impossibilità di aggiornare dipendenti tramite interfaccia web

#### ⚡ Correzioni Implementate

##### Frontend Fix
- **File**: `src/app/gestione/autisti/[id]/modifica/page.tsx`
- **Modifica**: Filtro `company_name` prima dell'invio dati al server
- **Logica**: Separazione dati visualizzazione (con `company_name`) da dati aggiornamento (solo `company_id`)

##### API Fix
- **File**: `src/app/api/employees/[id]/route.ts`
- **Modifica**: Rimozione preventiva `company_name` da `updateData`
- **Sicurezza**: Doppia protezione per evitare errori futuri

#### 📊 Struttura Database Corretta
- **Tabella employees**: Contiene solo `company_id` (foreign key)
- **Visualizzazione**: `company_name` ottenuto tramite JOIN con tabella `companies`
- **Aggiornamento**: Solo `company_id` utilizzato per UPDATE

#### ✅ Risultati Operativi
- ✅ **API funzionante**: Status 200 invece di 500
- ✅ **Aggiornamenti corretti**: Modifica dipendenti senza errori
- ✅ **Performance stabili**: Tempi risposta ~4 secondi
- ✅ **Query SQL valide**: Log mostrano UPDATE corretti

---

## 📊 v2.32.3 - Dashboard Autisti Completa

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Implementazione Completa

#### 🔧 Dashboard Operativa
- ✅ **Statistiche complete**: Conteggio autisti attivi, documenti scaduti e in scadenza
- ✅ **Widget documenti**: Visualizzazione documenti validi, scaduti, in scadenza
- ✅ **Grafici interattivi**: Chart.js per grafico a torta (distribuzione) e a barre (tipologie)
- ✅ **Alert critici**: Sezione dedicata con alert rosso per documenti scaduti priorità critica
- ✅ **Tabella documenti scaduti**: Lista dettagliata con nome dipendente, tipo documento, giorni scadenza

#### 🛠️ API Dedicate
- ✅ **GET** `/api/employees/documents/stats` - Statistiche complete documenti
- ✅ **GET** `/api/employees/documents/expired` - Documenti scaduti con priorità
- ✅ **Correzione filtri**: API restituisce tutti i dati quando non specificati filtri
- ✅ **Interfaccia allineata**: Corretti campi `priority_level` e nomi dipendenti

#### 🔄 Correzioni Bug Critici
- ✅ **Conteggio autisti**: Risolto bug che mostrava sempre 0 autisti
- ✅ **Filtro is_driver**: Corretto confronto da `=== true` a `=== 1` (tipo numerico)
- ✅ **Grafici funzionanti**: Configurazione Chart.js corretta per dati API
- ✅ **Responsive design**: Layout Bootstrap ottimizzato per tutti i dispositivi

#### ✅ Benefici Operativi
- ✅ **Monitoraggio Centralizzato**: Dashboard unica per controllo stato documenti autisti
- ✅ **Identificazione immediata**: Documenti scaduti e in scadenza visibili subito
- ✅ **Statistiche real-time**: Per decisioni operative
- ✅ **Azioni Rapide**: Pulsanti per rinnovo documenti direttamente dalla dashboard

---

## 📄 v2.32.2 - Sistema Gestione Documenti Dipendenti

**Data implementazione**: Dicembre 2024  
**Stato**: ✅ Completato e testato

### 🎯 Implementazione Completa

#### 🔧 Database e Migration
- ✅ **Tabella `employee_documents`**: Creata con 15 campi ottimizzati
- ✅ **Migration SQL**: Script `add_employee_documents_fields.sql` eseguito
- ✅ **Indici performance**: 5 indici per ottimizzazione query
- ✅ **Foreign key**: Relazione con cascata verso tabella `employees`
- ✅ **Collation fix**: Risolto conflitto tra `employee_documents.employee_id` e `employees.id`

#### 🛠️ API Endpoints
- ✅ **GET** `/api/employees/[id]/documents` - Lista documenti dipendente
- ✅ **POST** `/api/employees/[id]/documents` - Upload nuovo documento
- ✅ **DELETE** `/api/employees/[id]/documents` - Elimina documento
- ✅ **GET** `/api/employees/documents/expiring` - Documenti in scadenza
- ✅ **POST** `/api/employees/documents/expiring` - Aggiorna stati documenti

#### 📁 Interfaccia Utente
- ✅ **Pagina documenti**: `/gestione/autisti/[id]/documenti`
- ✅ **Form upload**: Drag&drop con validazione completa
- ✅ **Tabella documenti**: Visualizzazione con azioni (preview, download, elimina)
- ✅ **Preview documenti**: Componente per anteprima PDF e immagini
- ✅ **Gestione stati**: Sistema a 4 stati per monitoraggio scadenze

#### 🔄 Funzioni Database
- ✅ **createEmployeeDocument**: Inserimento nuovo documento
- ✅ **getEmployeeDocuments**: Recupero documenti dipendente
- ✅ **deleteEmployeeDocument**: Eliminazione documento
- ✅ **getExpiringDocuments**: Documenti in scadenza con filtri
- ✅ **updateDocumentStatus**: Aggiornamento automatico stati

#### ✅ Benefici Operativi
- ✅ **Digitalizzazione**: Eliminazione documenti cartacei
- ✅ **Archiviazione cloud**: Sicura con Vercel Blob
- ✅ **Accesso rapido**: Organizzato ai documenti
- ✅ **Compliance**: Monitoraggio automatico scadenze
- ✅ **Alert**: Per documenti in scadenza (30 giorni)
- ✅ **Tracciabilità**: Completa operazioni
- ✅ **Efficienza**: Preview immediata senza download
- ✅ **Upload intuitivo**: Drag&drop

#### 🔧 Dettagli Tecnici

##### Tipi Documento Supportati
- Patente di guida
- CQC (Carta Qualificazione Conducente)
- ADR (Trasporto merci pericolose)
- Contratto di lavoro
- Certificato medico
- Corsi di formazione
- Altri documenti

##### Stati Documento
- **valido**: Documento valido (scadenza > 30 giorni)
- **in_scadenza**: Scadenza entro 30 giorni
- **scaduto**: Documento scaduto
- **da_rinnovare**: Richiede rinnovo

##### Validazioni File
- **Formati supportati**: PDF, JPG, JPEG, PNG, DOC, DOCX
- **Dimensione massima**: 10MB
- **Controllo tipo MIME**: Validazione server-side

---

## 🔧 v2.32.1 - Correzioni API Gestione Dipendenti

**Data implementazione**: Dicembre 2024  
**Stato**: ✅ Completato

### 🎯 Problemi Risolti

#### ✅ Errori API PUT Risolti
- **Problema**: Errore 500 nell'API `/api/employees/[id]`
- **Causa**: Mismatch tra nomi campi database (camelCase) e TypeScript
- **Soluzione**: Allineamento completo nomenclatura campi

#### ✅ Timestamp Automatici
- **Implementato**: Gestione automatica campo `updatedAt`
- **Beneficio**: Tracciamento automatico modifiche dipendenti
- **Test**: Verificato funzionamento con update dipendente

#### ✅ Validazione Dati
- **Migliorata**: Validazione robusta campi obbligatori
- **Gestione errori**: Messaggi di errore specifici e informativi
- **Logging**: Tracciamento completo operazioni per debugging

---

*Ultimo aggiornamento: Gennaio 2025*
## v2.35.8 - Correzione Conteggio Giorni Ferie Dashboard Autisti

**Data implementazione**: Gennaio 2025  
**Stato**: ✅ Completato e testato

### 🎯 Problema Riscontrato
- La card "Ferie e Permessi utilizzati" nella dashboard autisti mostrava 4 giorni
- Le richieste effettivamente approvate e visibili nello storico erano solo 3 giorni
- Discrepanza tra conteggio visivo e dati reali

### 🔍 Analisi della Causa
- Il valore mostrato nella card proveniva dal campo `vacation_days_used` nel database
- Questo campo viene aggiornato tramite una procedura di ricalcolo saldi
- La procedura includeva anche richieste vecchie o con status diversi da 'approved'
- La tabella dello storico mostra solo le ultime 5 richieste recenti (limit=5)

### ✅ Soluzione Implementata

#### 1. Correzione Ricalcolo Saldi
- **Filtro status**: Filtro `status = 'approved'` per considerare solo richieste approvate
- **Anno corrente**: Limitato il calcolo all'anno corrente con `YEAR(start_date) = anno_corrente`
- **Aggiornamento database**: Corretto il valore da 4 a 3 giorni per l'utente vincenzo.cordella

#### 2. Miglioramenti UI Dashboard
- **Titolo sezione**: Aggiornato da "Storico Richieste" a "Ultime 5 richieste" per chiarezza
- **Pulsante navigazione**: Aggiunto pulsante "Mostra tutte" che reindirizza a `/autisti/ferie?tab=storico`
- **Coerenza dati**: Ora la card riflette esattamente le richieste visibili nello storico

### 📊 Risultato Finale
- ✅ Card "Ferie e Permessi utilizzati" mostra correttamente 3 giorni
- ✅ Allineamento perfetto tra conteggio card e richieste visibili
- ✅ Navigazione migliorata verso storico completo
- ✅ Trasparenza dati per l'utente

### 📁 File Modificati
- `src/app/autisti/dashboard/page.tsx` - Aggiornato titolo sezione e aggiunto pulsante navigazione
