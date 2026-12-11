MEDRIXES - installable app with offline bookings (hosted copy)
==============================================================

Ye folder app ki ek copy hai jo muft hosting (GitHub Pages) par rakhi jati hai.
Phone mein ye asli app ki tarah install hoti hai aur bina internet ke bhi khulti hai.
Booking phone mein save hoti hai aur internet aate hi khud Google Sheet mein chali jati hai.

Is mein 8 files hain: index.html, sw.js, manifest.webmanifest, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-192.png, icon-maskable-512.png (ye icons aap ke logo se bane hain)

STEP 1 - Apna link daalein (sirf ek line)
  index.html kholein (Notepad se). Upar dhoondein:
      var API_URL = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
  Quotes ke andar apna web app link likhein (wo link jo /exec par khatam hota hai).
  Link ke aage peeche space na ho. Save karein.

STEP 2 - Muft hosting par daalein (GitHub Pages)
  1. github.com par muft account banayein.
  2. New repository -> naam medrixes -> Public -> Create.
  3. "uploading an existing file" par click karein aur folder ki saari 8 files upload karein. Commit karein.
  4. Settings -> Pages -> Branch: main, folder: / (root) -> Save.
  5. 1-2 minute baad aap ko link milega, jaise  https://AAPKA-NAAM.github.io/medrixes/

STEP 3 - Phone par install karein (Android, Chrome)
  1. Wo link kholein, login karein.
  2. Chrome ka menu (3 nuqte) -> "Install app" (ya "Add to Home screen").
  3. Pehli dafa internet ke saath New Booking kholein taake dukaanein aur prices phone mein utar jayein.
  4. Test: Airplane mode on karein, app kholein, ek booking banayein. "To Send" mein nazar aayegi.
     Airplane mode band karte hi wo khud chali jati hai.

Jab app update ho (nayi Index.html milay):
  Nayi index.html mein dobara apna link daalein (STEP 1) aur GitHub par purani index.html ki jagah upload karein.
  Phone par app do dafa kholne par nayi version aa jati hai.

Zaroori baatein
  - Apps Script mein "Deploy -> Manage deployments -> New version" zaroor karein, warna offline sending nahi chalegi.
  - Booking tab tak sirf us phone mein hoti hai jab tak "Sent" na likha aaye. Us se pehle browser ka data clear na karein
    aur app uninstall na karein.
  - Is copy mein sirf app ka code hai, aap ka koi data nahi. Data sirf aap ki Google Sheet mein rehta hai.
  - Agar offline hone par ya online hone par bhi har cheez "No internet" kahe, to Apps Script ka link ya deploy theek se check karein
    ("Who has access: Anyone" hona chahiye).
