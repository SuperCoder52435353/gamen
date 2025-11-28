Tezkor brauzer smoke-test (AI DeepThink va urgencyni tekshirish)

Qisqacha maqsad:
- Brauzerda tezda DeepThink, urgency badge va asosiy AI funksiyalarining mavjudligini tekshirish.

Tayyorlash (Windows, PowerShell):
- Oddiy statik serverda ishlatish uchun loyihaning ildiz papkasida (d:\CODE) quyidagi buyruqlardan birini ishlating:

PowerShell (agar Python o'rnatilgan bo'lsa):
```powershell
cd d:\CODE
python -m http.server 8000
```

Yoki (agar Node mavjud bo'lsa):
```powershell
cd d:\CODE
npx http-server -p 8000
```

- Brauzerda oching: http://localhost:8000/index.html

Ishga tushirish (DevTools console):
1) Brauzerda DevTools (F12) oching va Console tab-ga o'ting.

2) Agar siz `smoke_test.js` faylini loyihada qoldirdim deb o'ylasangiz, konsolga quyidagilarni yozing (bu faylni yuklab oladi va bajaradi):
```javascript
fetch('smoke_test.js').then(r => r.text()).then(eval).catch(e => console.error(e));

// so'ng:
AI.runSmokeTest().then(result => console.log('Smoke test natijasi:', result));
```

3) Agar siz faylni avtomatik yuklashni xohlamasangiz, `smoke_test.js` ichidagi kodni to'liq nusxalab (copy) va konsolga paste qilib Enter bosing, so'ng `AI.runSmokeTest()` ni chaqiring.

Nima tekshiriladi (natijalarni ko'rasiz):
- `AI` global mavjudligi
- `AI.deepThink` funksiyasi mavjudligi va u chaqirilganda javob qaytarishi
- `AI.showUrgencyBadge` va `AI.searchPastMessages` kabi yordamchi funksiyalar
- `Storage` bilan o'quv/yozuv amaliyotlari
- Chat konteynerlari (DOM elementlari) mavjudligi

Muammolarni aniqlash:
- Agar `AI` undefined bo'lsa, siz `ai.js` hali sahifaga yuklanmagan yoki xatolik yuz bergan.
- Agar `deepThink` ishlamasa, console-da chiqayotgan xatoni nusxa ko'chirib menga yuboring — men uni tahlil qilib tuzataman.

Qo'shimcha eslatma:
- Agar cross-device (phone→PC) real-time xabar yetkazish kerak bo'lsa, `index.html` ga Firebase konfiguratsiyasini qo'shishingiz kerak; men buni xavfsiz tarzda sozlashga yordam beraman.

Agar hozir sinab ko'rishni xohlasangiz, ayting — men `smoke_test.js` ni yaratdim va keyingi qadam sifatida todo-ni tugataman va test uslubini qisqacha natija bilan qaytaraman.
