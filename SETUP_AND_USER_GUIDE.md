# MEDRIXES DISTRIBUTION - Setup aur Istemal ki Guide

Ye guide Admin/Owner ke liye hai. Is mein install, update, accounts, backup, security, speed ki hadein aur mushkilat ka hal hai.
**Poora system bilkul muft hai:** Google Sheet + Google Apps Script. Koi paid hosting, database ya service nahi.

---

## 1. Files ki list

| File | Kaam |
|---|---|
| `Code.gs` | Login, sessions, permissions, user accounts, madadgar functions |
| `Phase3.gs` | Dashboards, Products, Customers, Bookers |
| `Phase4.gs` | Booking, price adjustment, Admin approvals |
| `Phase5.gs` | Stock, batch, supply (dispatch), returns |
| `Phase6.gs` | Payments, customer ledger, expenses, profit reports |
| `Phase7.gs` | Invoice, credit note, audit log, settings, baqi reports |
| `Phase8.gs` | Data health check, totals ki marammat, backup |
| `Index.html` | Poori screen (mobile aur desktop) |
| `appsscript.json` | Project ki settings (time zone, permissions) |
| `hosted-app/` | **Optional, lekin offline booking ke liye zaroori.** App ki ek copy jo muft hosting par rakhi jati hai (section 8) |

Ye sab files Apps Script project mein **ek saath** honi chahiye. Agar koi ek bhi na ho to kuch screens "Something went wrong" dikhayengi.

---

## 2. Pehli dafa install

1. Google Sheet kholein (jo `Medrixes_Distribution_Master_Sheet.xlsx` se banayi thi). Is ka link aise hota hai:
   `https://docs.google.com/spreadsheets/d/`**`YAHAN_LAMBA_ID`**`/edit`
   Wo lamba ID copy kar lein.
2. Customers tab mein sab se aakhir (K ke baad) ek column ka naam likhein **Opening_Balance** (sirf tab, jab aap purane baqaye daalna chahein). Added_By column pehle se hona chahiye.
3. Sheet mein **Extensions → Apps Script** dabayein.
4. Left side **Project Settings** (gear) mein "Show appsscript.json manifest file" tick karein.
5. `appsscript.json` ka text meri file se badal dein.
6. `Code.gs` ka text meri file se badal dein. Is mein sab se upar `var SHEET_ID = '...'` hai. Quotes ke andar **apni sheet ka ID** likhein.
7. Har `PhaseN.gs` ke liye: **+ → Script**, naam likhein (jaise `Phase3`), aur uska text paste karein. Phase3 se Phase8 tak 6 files.
8. **+ → HTML**, naam **Index** likhein, aur `Index.html` ka text paste karein.
9. **Ctrl+S**.
10. Upar function wale drop-down se **`initialSetup`** chunein aur **Run** dabayein. Google permission maangega (section 4). Allow karein.
11. Niche **Execution log** mein admin ka temporary password hoga. Copy kar lein.
12. **Deploy → New deployment → ⚙ → Web app**:
    - Execute as: **Me**
    - Who has access: **Anyone**
    Deploy dabayein. Jo **Web app URL** mile (`.../exec`) wo aap ki app ka link hai.
13. Link kholein. Username `admin` aur temporary password se login karein, aur naya password rakhein.
14. App mein ye kaam is tarteeb se karein:
    1. **Settings:** company ka naam, address, phone, invoice ka footer.
    2. **Bookers:** har booker add karein, phir "Create login".
    3. **Products:** `Medrixes_Products_Paste_Ready.xlsx` se sheet ke Products tab mein paste karein.
    4. **Customers:** dukaanein add karein (ya sheet mein paste karein).
    5. **Stock → Batches → + Add batch:** har product ka maujooda stock.
    6. **Settings → Data health check → "One-time speed-up"** ek dafa dabayein.

---

## 3. App ko update karna

Jab main nayi files dun:
1. Sirf **badli hui files** ka text purane text ki jagah paste karein (nayi file ho to nayi file banayein).
2. **Ctrl+S**.
3. **Deploy → Manage deployments → ✏ (edit) → Version: New version → Deploy.**
   *Naya deployment mat banayein, warna link badal jayega.*
4. App ko refresh karein.

Agar deploy ke baad purana page dikhe to browser mein refresh (ya Chrome mein ⋮ → Reload) karein.

---

## 4. Google kin permissions maangta hai, aur kyun

| Permission | Kyun |
|---|---|
| **Google Sheets dekhna aur badalna** | Aap ki master sheet ko parhne aur likhne ke liye. Ye sab se zaroori hai. |
| **Script ke andar data rakhna** | Login ka secret key aur logout ki list (is ke liye alag consent nahi aata). |

- App aap ka **Google password kabhi nahi** maangti.
- Bookers ko sirf web app ka link aur apna username/password milta hai. **Master sheet kisi booker se share nahi hoti.**
- "Daily backup" (optional) ke liye ek aur permission (`script.scriptapp`) lagti hai. Section 7 dekhein.
- Google pehli dafa "Google hasn't verified this app" dikha sakta hai, kyunke ye aap ka apna script hai. **Advanced → Go to ... (unsafe) → Allow.**

---

## 5. Accounts

**Admin banana:** `initialSetup` pehle admin ko `admin` naam se bana deta hai. Naya Admin bana ke dena ho to ye abhi app mein nahi hai (sirf Booker accounts app se banti hain).

**Booker banana:**
1. App mein **Bookers → + Add booker** (naam, username, phone, discount ki hadd).
2. Us ke saamne **Create login** dabayein.
3. Ek **temporary password** nazar aayega. **Sirf ek dafa dikhta hai.** Likh lein ya screenshot lein.
4. Booker ko app ka link aur ye password dein. Wo pehle login par apna password badalega.

**Password bhool gaya (booker):** Bookers screen par neeche "Login accounts" mein **Reset** dabayein.
**Booker ko rokna:** usi jagah **Disable**. Us ka login foran band ho jata hai.
**Admin ka password bhool gaye:** Apps Script editor mein `emergencyResetPassword` chunein, **Run** dabayein, aur Execution log mein naya temporary password dekhein.

Security ke qawaid: password kam az kam 8 huroof; 5 galat koshishon par 15 minute ke liye lock.

---

## 6. Rozana aur haftawar kaam

**Booker (rozana):**
1. Login → **Dashboard** mein aaj, is hafte, is mahine ke orders aur amount.
2. **New Booking** → dukaan chunein → products add karein → Submit.
3. Nayi dukaan mile to **My Customers → + New shop**.
4. Kisi dukaan ko kam price chahiye to **Price Adjustment Request**.

**Admin (rozana):**
1. **Price Approvals** dekhein.
2. **Supply → To supply:** bookings dispatch karein (invoice banta hai).
3. **Returns:** inspection karein.
4. **Payments:** wasooli darj karein.
5. **Expenses:** kharche darj karein.

**Admin (haftawar):**
1. **Reports → Recovery:** kis se paise lene hain.
2. **Reports → Expiry** aur **Stock**.
3. **Settings → Data health check** chalayein.
4. **Settings → Back up now**.

---

## 7. Backup aur recovery

**Kya backup karein:**
1. Google Sheet (aap ka poora data).
2. Ye files (code) apne computer mein ek folder mein.

**Backup banane ke tareeqe:**
- **App mein:** Settings → **Back up now**. Aap ke Google Drive (My Drive) mein "MEDRIXES backup ..." naam ki copy ban jati hai. Haftay mein ek dafa banayein.
- **Haath se:** Google Sheet mein **File → Make a copy**.
- **Rozana khud ba khud (optional):** `appsscript.json` mein `oauthScopes` ki list mein ye line add karein: `"https://www.googleapis.com/auth/script.scriptapp"`. Phir editor mein `enableDailyBackup` chalayein (permission dobara maangegi). Band karne ke liye `disableDailyBackup`. Purani copies Drive se kabhi kabhi khud delete karein.
- **Sheet ki history:** File → Version history → See version history. Isse purane din ki halat dekh kar wapas la sakte hain.

**Recovery (data kharab ya mit jaye to):**
1. Backup copy kholein aur check karein ke data theek hai.
2. Us ka ID copy karein (link mein `/d/` ke baad).
3. `Code.gs` ki `SHEET_ID` mein ye naya ID likhein, Ctrl+S, aur **New version** deploy karein.
4. App ab backup copy se chalegi. Phir **Settings → Data health check** chalayein.
Chhoti ghalti ho to Sheet ki **Version history** se bhi wapas ja sakte hain.

**Sheets ko mehfooz rakhein:** har tab par **Data → Protect sheets and ranges** laga dein taake koi ghalti se data na badle.
**Haath se in columns ko na badlein:** Order_Total, Supply_Total, Return_Total, Supplied_Qty, Accepted_Return_Qty, Dispatch_Date aur Booker_ID (Supply_Items aur Return_Items mein), Return_COGS. App inhein khud sambhalti hai. Agar kabhi badal diya to **Settings → Data check → Fix totals**.

---

## 8. Android par app, aur internet ke bina booking

### A) Asaan tareeqa (shortcut) - internet zaroori
1. Android Chrome mein app ka link kholein, login karein.
2. **⋮ (teen nuqte) → Add to Home screen** (ya "Install app") → Add. Home screen par icon aa jata hai.

Is tareeqe mein app Google ke link se khulti hai, isliye **internet ke bina nahi khulti**.

### B) Offline booking wali app (`hosted-app/` folder)
**Kyun alag hosting?** Google Apps Script ka link bina internet ke khul hi nahi sakta. Isliye app ki ek copy muft static hosting (GitHub Pages) par rakhi jati hai. Wo phone mein asli app ki tarah install hoti hai, bina internet ke khulti hai, aur data Google Sheet se hi baat karta hai.

**Setup:** `hosted-app/README.txt` mein poore qadam hain. Mukhtasar:
1. `hosted-app/index.html` ki `API_URL` wali ek line mein apna web app link likhein.
2. Saari 8 files (index.html, sw.js, manifest, aur 5 icons) GitHub Pages par upload karein (muft).
3. Phone ke Chrome mein wo link kholein → **Install app**.
4. Pehli dafa **internet ke saath** New Booking kholein, taake dukaanein aur prices phone mein utar jayein.

**Offline kaise chalta hai:**
- Internet na ho to booker phir bhi login kar ke **New Booking** bana sakta hai (apni dukaanein, products aur prices phone ki copy se).
- Submit dabane par "Saved on this phone" aata hai. Booking phone mein mehfooz hai. Upar laal batan "**N to send**" dikhta hai.
- Internet aate hi booking **khud Google Sheet mein chali jati hai**, aur Admin ko app aur Excel dono mein nazar aati hai. Booking us din ki lagti hai jis din booker ne li thi (7 din tak). Note mein likha hota hai "[Booked offline ...]".
- Booker **To Send (offline)** list mein dekh sakta hai ke kaun si booking "Waiting", "Sent" ya "Needs attention" hai.
- Ek booking do dafa kabhi nahi banti, chahe signal baar baar jaye aaye.

**Offline mein ye nahi hoga (internet chahiye):** booking edit karna, nayi dukaan add karna, price request ka jawab, dashboard aur reports.

**Prices ka qaida:** phone purani price dikha sakta hai. Jab booking bheji jati hai to **server dobara price lagata hai** (special price khatam ho gayi ho ya product ki price badli ho to naya hisaab). Booker ko "Price changed" nazar aa jata hai. Agar product band ho gaya ya dukaan us booker ki nahi rahi, to booking "Needs attention" mein aati hai aur wajah likhi hoti hai; wo gum nahi hoti.

**Booker ko ye batana zaroori hai:**
1. Booking tab tak **sirf us phone mein** hai jab tak "Sent" na likha aaye.
2. Us se pehle browser ka data clear na karein, app uninstall na karein.
3. Logout se booking nahi jati, wo agle login par bhej di jati hai.
4. Safar par jane se pehle ek dafa internet par app kholein taake nayi prices utar jayein.
5. Agar din bhar offline rehna ho to Admin **Settings → "A login stays valid for (hours)"** ko 24 kar de.

---

## 8b. Bonus (free units)

Booking mein har product ki line par **"Bonus (free) units"** ka box hota hai. Booker jitne units free de rahe hain wo likhta hai.
- Bonus ki price 0 hoti hai: dukaan ke baaqi (outstanding) mein nahi judta.
- Dispatch par bonus units stock se nikalte hain (batch ke saath), aur unki **cost profit se katti hai**. Dispatch ki screen par bonus line alag "BONUS - free" likhi hoti hai; Admin ise charge nahi kar sakta.
- Invoice par "(BONUS)" aur "Free" likha hota hai.
- Dashboard, Profit & Loss, Products aur Bookers ki reports mein **"Bonus given (cost)"** alag dikhta hai, taake aap dekh sakein ke kon sa booker kitna maal free de raha hai.
- Bonus wapas aaye (return) to credit 0 hota hai, aur theek maal stock mein wapas ja sakta hai.
- **Zyada bonus se bachao (optional):** Settings mein "Biggest bonus ... (0 = no limit)". Jaise 10 likhne par booker 10 units par sirf 1 free de sakta hai. 0 ka matlab koi hadd nahi (booker apni marzi se).
- Har bonus ek alag line banata hai, is liye rows kuch zyada banti hain.

---

## 9. Security: kya mehfooz hai, aur kya nahi

**Mehfooz:**
- Har ijazat **server par** check hoti hai. Booker ko cost, profit, margin, credit limit ya doosre booker ka data kabhi bheja hi nahi jata. Sirf button chupana kaafi nahi samjha gaya.
- Passwords plain text mein kahin nahi hote (salt ke saath hash).
- 5 galat koshishon par account 15 minute ke liye lock.
- Logout ke baad us login ka token dobara nahi chalta. Password badalne ya user band karne par purane login foran khatam.
- Price, user aur profit browser se nahi liye jate; server khud hisaab lagata hai.
- Booking, dispatch, return aur payment do dafa dab jane par do dafa nahi banti.
- Screen par dikhne wala har text mehfooz tareeqe se dikhaya jata hai. Sheet mein likhe hue text se formula nahi chalta.
- Har ahem kaam Audit_Log mein jata hai, jo app se badla nahi ja sakta.

**Kamzoriyan (sach):**
- Web app ka **login page link jaanne wale ko dikhta hai** (taake bookers ko Google account na chahiye). Link sirf apne logon ko dein. Mazboot passwords rakhein.
- Apps Script mein bcrypt nahi hai. Maine 3,000 baar dohrayi hui SHA-256 (salt ke saath) use ki hai, jo bcrypt se kamzor hai.
- **Jis ke paas Google Sheet ka edit ya view access hai wo sab kuch dekh sakta hai**, hashed passwords bhi. Sheet kisi se share na karein.
- Do-step verification ya SMS code nahi hai.
- Ye app aap ke Google account ke naam par chalti hai. Is liye sab ka istemal aap ke free quota se hota hai.

---

## 10. Free hadein aur speed (sach)

**Google Sheet ki ek workbook mein kul 1 crore (10 million) cells ki hadd hai.** Ye is system ki sab se asli hadd hai.

Maine ek saal ka asli jitna data bana kar jaanch ki (100 orders rozana):
- 36,500 bookings, 1,82,500 booking lines, 36,200 supplies, 1,81,000 supply lines, 20,000 payments = takreeban **53 lakh cells**.
- Har hisaab brute-force se milaya gaya aur sab sahi nikla.

Ek screen kitna data parhti hai (ek saal ke baad):

| Kaam | Cells parhe | Takreeban hissa |
|---|---|---|
| Naya booking save karna | 3 lakh | 6% |
| Dispatch karna | 9 lakh | 17% |
| Admin dashboard (aaj) | 5 lakh | 10% |
| Admin dashboard (poora saal) | 15 lakh | 29% |
| Dukaanon ka baaqi (list) | 2.5 lakh | 5% |
| Stock screen | 12 hazaar | 0.2% |
| Data health check | 72 lakh | 136% |

**Matlab:** shuru ke mahine bohat tez chalenge. Ek saal ke qareeb kuch screens ko kuch seconds lag sakte hain. Health check (jo sab kuch parhta hai) bade data par ek minute ya zyada le sakta hai. Roz mat chalayein.

Google ke aam free limits (ye badal sakti hain; Google ka page dekh lein):
- Ek script ek dafa mein zyada se zyada **6 minute** chalti hai.
- Zyada log ek saath save karein to kuch ko "The system is busy, try again" mil sakta hai. Phir se koshish karein.
- Is system mein email, SMS ya bahari service istemal nahi hoti.

**Saal ka naya workbook (rollover)** jab data 6 se 9 mahine purana ho jaye ya sheet sust lage:
1. Purani sheet ki ek **backup copy** rakh lein (ye aap ka purana record hai).
2. **Reports → Year-end** kholein. Isme 3 hisse hain:
   1. Customers (har dukaan ka **closing baqaya**)
   2. Stock ka pehla hissa
   3. Stock ka doosra hissa
3. Naya workbook `Medrixes_Distribution_Master_Sheet.xlsx` se banayein (naya Google Sheet).
4. Purane workbook se in tabs ko **poora copy** kar ke naye mein daalein: Products, Bookers, Users, Settings, Counters. (Isse passwords, settings aur numbering jaari rehti hain.)
5. Year-end report ke hisson ko "Copy CSV" se copy kar ke naye workbook mein paste karein:
   - Hissa 1 → Customers, **A2**
   - Hissa 2 → Stock_Batches, **A2**
   - Hissa 3 → Stock_Batches, **J2**
6. Naya Apps Script project banayein (section 2), naye sheet ka ID `SHEET_ID` mein daalein.
7. **Settings → Data check** chalayein aur dekhein sab theek hai.

---

## 11. Mushkilat ka hal

| Masla | Wajah / hal |
|---|---|
| "Something went wrong [bracket mein kuch likha]" | Bracket ka text mujhe bhej dein. Ya Apps Script → **Executions** mein sab se naya failed run kholein. Aksar koi file add nahi hui. |
| `... is not defined` | Koi `PhaseN.gs` file project mein nahi ya adhoori paste hui. |
| "System is not set up yet" | `initialSetup` run nahi hua. |
| "Authorization required" | Editor mein koi function Run karein aur Allow karein. Phir dobara deploy karein. |
| Purana page / nayi cheezein nahi dikh rahi | Deploy mein **New version** nahi banaya. Section 3. |
| "Session expired. Please log in again." | Dobara login karein. |
| "The system is busy..." | Kuch second baad dobara koshish karein. |
| Booker ko "Invalid username or password" | Username chhote huroof mein hai? 5 galat koshishon par 15 minute lock. Admin "Reset" kar sakta hai. |
| Stock ya totals galat lage | **Settings → Data health check** chalayein. "Fix wrong totals" dabayein. |
| PDF nahi bana | **Print** dabayein aur "Save as PDF" chunein. |
| CSV download nahi hota | **Copy CSV** dabayein aur Excel ya Sheets mein paste karein. |
| Dashboard par bohat zyada "Out of stock" | Abhi batches add nahi kiye. Stock → Batches. |
| Sheet sust ho gayi | Section 10 (rollover). Aur Dashboard, Booker_Daily_Profit, Stock_Summary, Customer_Ledger wali purani tabs delete ya chhupa dein (app unki jagah le chuki hai). |

---

## 12. Jo mujhe asli Google mahol mein test karna baqi tha

Maine saara code nakli sheet par hazaron jaanchon se test kiya hai, lekin **asli Google Apps Script par maine isay nahi chalaya** (mere paas aap ka Google account nahi hai). Is liye `TESTING_CHECKLIST.md` ki fehrist asli mahol mein ek dafa zaroor chalayein (is mein bonus aur offline ke hisse L, M bhi hain). Khaas taur par:
1. Server se PDF banana.
2. Print aur CSV download phone par.
3. `Back up now` (Drive ki ijazat).
4. Dastoor ke mutabiq saari screens phone ke size par.
5. 5-10 bookers ka ek saath istemal.
6. **`hosted-app` (offline booking):** GitHub Pages par install, phone par offline booking, aur internet aane par khud sending. Maine isay nakli browser mein test kiya hai, asli phone ya GitHub Pages par nahi. Khaas taur par ye dekhna hai ke Google ka link doosri website se aane wali requests (CORS) maan le.
