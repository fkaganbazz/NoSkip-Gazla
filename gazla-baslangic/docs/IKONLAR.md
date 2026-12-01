# İkonlar

Uygulamadaki bütün çizgi ikonların kuralı. Kod: `src/components/icons/index.tsx` (ortak) ve ekrana özel
`src/features/<ekran>/icons.tsx`. Geliştirme ekranı: `/dev/components` → "Kategori karosu" (bütün challenge ikonları).
Son elden geçirme: 2026-12-01 (challenge ikonları yeniden çizildi, 8 yeni ikon; diğerleri aynı çizgi diline getirildi).

## Izgara ve çizgi

| Kural | Değer |
|---|---|
| viewBox | `0 0 24 24` |
| Canlı alan | 3–21 (her kenarda 3 boşluk); ince öğeler (kalem ucu, ışın) en çok 2'ye taşabilir |
| Çizgi | `fill="none"`, uç ve köşe yuvarlak (`strokeLinecap="round"`, `strokeLinejoin="round"`) |
| Çizgi kalınlığı | Çağıran yerden, tema token'ından (karoda `cardMetrics.categoryTileStrokeWidth` = 2) |
| Dikdörtgen köşesi | 2–2.5 (telefon, kamera, kilit, takvim, zarf, balon, cüzdan, kopyala, rehber); sivri köşe yok |
| Daire | Ana daire yarıçapı 8.5 (saat, pusula, engelle, hedef, Goal) |
| Dolu ikon | Yalnızca üç nokta, dolu damla, oynat; renk tek, çizgi yok |

Düz çizgi ikonlar (`Plus`, `Close`, `Add`, `Minus`, `Search`) tasarımdaki gibi köşe birleşimi olmadan (`rounded={false}`) çizilir;
uçları yine yuvarlaktır.

## Challenge ikonları (`challengeIcons`)

Görev kartındaki karo (`CategoryTile`): ölçüye göre ikon 22–28, çizgi 2, renk challenge renginin `ink`'i.
Anahtar `challenges.icon` / `challenge_templates.icon`; sunucu listesi `app.challenge_icons()` (listede olmayan
anahtar `check` olur), istemci tipi `ChallengeIconKey`.

| Anahtar | İkon | Kullanım | Addan seçim (Create, `iconForTitle`) |
|---|---|---|---|
| `check` | daire içinde tik (`GoalIcon`) | eşleşme yoksa özel challenge | — |
| `phoneOff` | üstü çizili telefon | telefonsuz, ekran detoksu | telefon, ekran, sosyal medya |
| `book` | açık kitap | okuma | kitap, oku, sayfa |
| `timer` | kronometre | plank, süreli hedef | dakika, saniye, plank |
| `coffee` | buharlı kupa | kahvesiz | kahve, kafein |
| `chatHeart` | kalpli balon | iltifat, aile, arama | ara, mesaj, teşekkür, iltifat |
| `wallet` | cüzdan | harcamasız, birikim | para, harca, birikim |
| `toothbrush` | çapraz diş fırçası | ters elle fırçala | diş |
| `candy` | lolipop | şekersiz | şeker, tatlı, çikolata |
| `water` | dalgalı su bardağı | su içmek | su iç, litre |
| `walk` | spor ayakkabı | yürüyüş, adım, koşu | yürü, adım, koş |
| `dumbbell` | dambıl | spor, antrenman | spor, egzersiz, şınav |
| `sleep` | hilal + yıldız | uyku düzeni | uyku, erken yat |
| `meditate` | lotus | meditasyon, nefes, yoga | meditasyon, nefes, yoga |
| `journal` | kalem | günlük yazmak | yaz, günlük yaz, not al |
| `apple` | elma | sağlıklı beslenme | meyve, sebze, sağlıklı |
| `sunrise` | doğan güneş | erken kalkmak | erken kalk, sabah |

Eşleşmede sıra önemli (önce özel kelime): ör. "Sabah koşusu" → `walk`, "Erken kalk" → `sunrise`. İngilizce karşılıklar da
listede. Renk addan seçilmez: Bugün'de kullanılmayan ilk renk (`pickTint`).

## Yeni ikon eklerken

1. Mevcut ikonlardan biri iş görüyorsa yenisini çizme (ör. arama için `SearchIcon`, kişi araması için de).
2. 24 ızgarada, canlı alanda çiz; dikdörtgenleri yuvarlak köşeli path olarak yaz (`H… C…` yaylarla).
3. Karoda (44 / 24 px, çizgi 2) ve satırda (20–22 px, çizgi 2.2) yan yana bak: görsel ağırlık diğerleriyle aynı mı?
4. Challenge ikonuysa: `ChallengeIconKey` (src/data/types.ts) → `challengeIcons` → `app.challenge_icons()` (yeni migration)
   → gerekiyorsa `ICON_WORDS` (src/features/create/logic.ts) → bu tablo.

## Yapma

- Emoji ya da dolu, çok renkli ikon (Diken ve alev hariç; onlar ayrı bileşen: `Diken`, `Flame`).
- Aynı anlam için iki farklı ikon (ör. iki ayrı "ekle").
- Çizgi kalınlığını ikonun içine sabitlemek; kalınlık her zaman çağıran yerden.
