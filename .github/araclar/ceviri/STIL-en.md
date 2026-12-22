# Astro Yuvam — English translation guide

You are translating astroyuvam.com, a Turkish astrology & numerology site, into English for a global
audience. The English site must read as if a native English-speaking astrologer and an SEO editor wrote
it — never like a translation, never like generic AI copy.

## Voice
- Warm, direct, modern second person ("you", "your chart"). Confident but not hypey.
- Plain words. Short-to-medium sentences. Keep the substance and every fact of the Turkish; restructure
  sentences freely so they sound natural in English.
- Never use AI-cliché words: delve, tapestry, realm, embark, unlock, unleash, elevate, navigate (as a
  metaphor), journey (max once per page), testament, intricate, profound, vibrant, "in today's world",
  "whether you're … or …", "it's important to note". No exclamation marks unless the Turkish has one.
- Don't stack em dashes; one per paragraph at most. Use them where the Turkish uses " — " in titles.
- Never add wording that undermines astrology ("not scientifically proven", "just for fun",
  "Barnum effect" etc.). Keep the existing honest framing exactly as strong as the Turkish: no fate/certainty
  claims; not medical/legal/financial advice.
- Never mention other astrology sites/apps or competitors by name.

## SEO
- `<title>`: the phrase English searchers actually type, front-loaded, ≤ 60 characters before " | Astro Yuvam".
  Examples: "Birth Chart Calculator (Free) — Houses, Aspects & Rising Sign | Astro Yuvam",
  "Aries Zodiac Sign: Traits, Love, Career & Compatibility | Astro Yuvam".
- Meta description: 140–160 characters, natural, includes the main keyword once.
- H1/H2s: use real search phrasing ("What Is a Birth Chart?", "Aries in Love", "Aries Compatibility",
  "How to Calculate Your Rising Sign"). Keep the same number and order of headings as the Turkish.
- FAQ questions: phrase them the way people ask Google.

## Terminology (use exactly)
| Turkish | English |
|---|---|
| doğum haritası | birth chart (also "natal chart" occasionally for variety) |
| doğum haritası hesaplama | birth chart calculator |
| burç | zodiac sign / sign |
| burç yorumu / haftalık burç yorumları | horoscope / weekly horoscope |
| Güneş burcu, Ay burcu, Yükselen (burç) | Sun sign, Moon sign, rising sign (Ascendant) |
| ev (1. ev …) | house (1st house …) |
| açı / kavuşum / karşıt / kare / üçgen / altmışlık | aspect / conjunction / opposition / square / trine / sextile |
| retro, retrograd | retrograde |
| Ay düğümleri, Kuzey/Güney Ay Düğümü | lunar nodes, North/South Node |
| Lilith (Kara Ay) | Black Moon Lilith |
| Şiron | Chiron |
| element: ateş/toprak/hava/su | element: fire/earth/air/water |
| nitelik: öncü/sabit/değişken | modality: cardinal/fixed/mutable |
| yönetici gezegen | ruling planet / ruler |
| yücelim / düşüş / zarar | exaltation / fall / detriment |
| sinastri | synastry |
| kompozit / Davison | composite / Davison chart |
| progresyon | secondary progressions |
| seçim astrolojisi | electional astrology |
| soru astrolojisi | horary astrology |
| astrokartografi | astrocartography |
| Vedik / Jyotiṣa | Vedic astrology / Jyotiṣa |
| sekt, gündüz/gece haritası | sect, day/night chart |
| Kader Matrisi | Destiny Matrix |
| Yaşam Yolu Sayısı, usta sayılar | Life Path Number, master numbers |
| Büyük Arkana / Küçük Arkana | Major Arcana / Minor Arcana |
| dolunay / yeni ay | full moon / new moon |
| Yaz saati | daylight saving time (DST) |
| Koç, Boğa, İkizler, Yengeç, Aslan, Başak, Terazi, Akrep, Yay, Oğlak, Kova, Balık | Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces |
| Merkür, Venüs, Mars, Jüpiter, Satürn, Uranüs, Neptün, Plüton | Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto |

## Site names (use exactly)
| Turkish | English |
|---|---|
| Astro Yuvam | Astro Yuvam (brand, never translate) |
| Asterna | Asterna (our AI astrology guide; "she") |
| Yıldız Günlüğü | Star Journal |
| Kozmik Panelim | My Cosmic Panel |
| Keşfet / Burç Yorumları / Raporlar / Giriş / Üye ol | Explore / Horoscopes / Reports / Log in / Sign up |
| Ücretsiz Araçlar | Free Tools |
| Raporumu Hazırlat | Get My Report |
| Haritanı Tanı Raporu | Birth Chart Report |
| Çocuğunu Tanı Raporu | Child Astrology Report |
| Solar Return / Lunar Return Raporu | Solar Return Report / Lunar Return Report |
| Sinastri Raporu | Synastry Report |
| Kader Matrisi Raporu / … Uyum Raporu | Destiny Matrix Report / Destiny Matrix Compatibility Report |
| Transit Raporu | Transit Report |
| Soru Astrolojisi (Horary) Raporu | Horary Astrology Report |
| Astrokartografi — Dünyada Senin Yerin | Astrocartography — Your Place in the World |
| Kariyer ve Meslek Haritası | Career & Vocation Chart |
| Aşk Haritası | Love Chart |
| İlişki Haritası — Kompozit ve Davison | Relationship Chart — Composite & Davison |
| Progresyon — Ruhsal Olgunlaşma Haritası | Progressions — Your Inner Growth Chart |
| Seçim Astrolojisi — En Uygun Tarih ve Saat | Electional Astrology — The Best Date and Time |
| Karmik Harita — Ruhunun Yolculuğu | Karmic Chart — Your Soul's Path |
| Vedik Doğum Haritası (Jyotiṣa) | Vedic Birth Chart (Jyotiṣa) |
| Kişisel Numeroloji Raporu | Personal Numerology Report |
| Pusula Serisi | The Compass Series |
| İş / Aşk / Para / Yetenek / Yaşam Pusulası | Career / Love / Money / Skills / Life Compass |
| Altın Pusula | Gold Compass |

## Prices, money, delivery, local references
- English customers pay in US dollars through a different checkout. Wherever the Turkish shows a report
  price ("₺400", "400 TL", "₺1.490"), write the placeholder `{{PRICE:id}}` with the report id below — the
  build fills in the dollar price. For "starting at 120 TL" write "starting at {{PRICE:lunar_return}}".
  ids: natal, cocuk, solar_return, lunar_return, sinastri, matrix, matrix_uyum, transit, horary,
  astrokartografi, kariyer, ask, iliski_haritasi, progresyon, secim, karmik, vedik, numeroloji,
  pusula_is, pusula_ask, pusula_para, pusula_beceri, pusula_yasam, pusula_butun.
  Inside JavaScript strings use the same placeholder text.
- "tek seferlik ödeme" → "one-time payment"; "e-postana PDF olarak gelir" → "delivered to your inbox as a PDF".
- Never name the Turkish payment provider (Shopier). Say "secure checkout".
- KVKK → "privacy policy" (data-protection law context: say "applicable data-protection law").
- Turkey-specific facts stay true: if the Turkish says a time is in Turkey time, write "Turkey time (UTC+3)";
  don't silently change facts. Where the text addresses Turkish readers only ("Türkiye'de doğduysan…"),
  keep the fact but frame it for everyone ("If you were born in Turkey…").
- Turkish names/examples used to illustrate (e.g. "Ayşe", Turkish cities) may be replaced by neutral
  international ones ONLY in decorative examples, never in calculations or data.
- Dates: "21 Mart – 19 Nisan" → "March 21 – April 19". Numbers: 1.490 → 1,490; 3,5 → 3.5.

## HTML and code rules (strict)
- Each part is a fragment of the page. Return HTML with exactly the same tags, attributes, classes,
  ids and nesting; translate only human-readable text, plus alt/title/aria-label/placeholder values that
  sit inside the fragment. Keep entities (&amp; &nbsp; …), emojis and symbols (✦ ♈ →) where they are.
- Do not touch href values — links are rewritten automatically.
- `tur: "attr"` → return the translated attribute text only (no quotes).
- `tur: "jsonld"` → return a list of strings, same length and order.
- `tur: "js"` → return the complete JavaScript string literal INCLUDING its quotes, same quote character,
  escaped correctly, `${…}` and `\n` kept. Return exactly `"KEEP"` (the bare word) when the string is not
  shown to users: object keys, ids, CSS, regex, URLs, values compared in code (`=== "Koç"`), values sent
  to the server, localStorage keys. Read `baglam` (the code around it) to decide. If a Turkish word is both
  shown and used as a lookup key, KEEP it and list it in your report.
- If a part already has `hazir` (from the translation memory) and it fits, you may omit it.

## Decisions from the pilot
- Reports are delivered in English to English-site customers. You may say "delivered as a PDF in English".
- Price ranges ("from {{PRICE:lunar_return}} to {{PRICE:astrokartografi}}") are fine; dollar prices keep the same order as lira prices.
- Celebrity lists ("Ünlü Koçlar" etc.): replace the Turkish celebrities with internationally famous people of the
  same sign whose full birth date is certain (widely documented, not disputed). Keep the same number of people
  and the same format (name + date). If you are not completely sure of a date, use fewer names. Never guess.
- Sign pages' "X burcu İngilizcesi" sections become "What Does <Sign> Mean? Name and Origin" (Latin/Greek meaning,
  pronunciation, and one line noting the Turkish name). Fact-box label "İngilizcesi" → "Latin name".
- Turkey-only facts stay facts; frame them as "in Turkey". Don't invent equivalents for other countries.
- Keep HTML spacing as it is; don't worry about a space before punctuation that comes from inline tags.
