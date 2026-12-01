# Hareket ve dokunma

Uygulamadaki animasyon ve titreşim kuralları (2026-12 yenileme). Token'lar `src/theme/motion.ts` (`motion` olarak
`@/theme`'dan), titreşimler `src/media/haptics.ts`. Bütün animasyonlar işletim sisteminin "hareketi azalt" ayarına uyar.

## İlkeler

- **Hareket bir şeyi anlatır.** Ya kullanıcının yaptığına cevap verir (bastı, işaretledi, seçti) ya da neyin değiştiğini
  gösterir (satır eklendi, liste süzüldü). Süs için sürekli hareket yok.
- **Ekran başına tek giriş anı.** İçerik ilk geldiğinde ana bloklar sırayla belirir (`Reveal`); her bölüm ayrı ayrı
  kaymaz, tekrar ziyarette oynamaz.
- **Aşma yok.** Yaylar zıplamaz (`SPRING`, `SPRING_SOFT`); zıplama yalnızca kutlama anlarında (seri alevi, konfeti).
- **Çıkış girişten kısa** (150 / 320 ms) ve sessiz.
- **Yalnızca `transform` ve `opacity`** canlandırılır; genişlik/yükseklik değil (ilerleme çubuğu kaydırmayla dolar).

## Token'lar (`motion`)

| Ad | Değer | Kullanım |
|---|---|---|
| `SPRING` | damping 22, stiffness 260 | basma, anahtar topuzu, segment, seçim "tık"ı |
| `SPRING_SOFT` | damping 24, stiffness 170 | sekme hapı, yer değiştirme (`reflow`) |
| `TIMING` / `TIMING_FAST` | 250 ms out-cubic / 150 ms in-cubic | renk, saydamlık / çıkış |
| `TIMING_PROGRESS` | 520 ms | ilerleme çubuğu |
| `PRESS_SCALE` | 0.96 | basınca küçülme (0.95'in altı yok) |
| `enterUp(i)` | 320 ms, 12 px yukarı, i × 55 ms (en çok 6) | bölüm ve satır girişi |
| `exitUp` / `exitFade` | 150 ms | çıkış |
| `reflow` | yumuşak yay | listede kalanların yeni yerine kayması |

## Bileşenler

| Bileşen | Hareket | Titreşim |
|---|---|---|
| `PressableScale` | basınca 0.96, bırakınca yay; `static` ile kapalı | `haptic="light" \| "medium" \| "selection"` |
| `Button` | tok gölgeye iner (tasarımdaki gibi) | tok butonlarda hafif (`haptic={false}` ile kapanır) |
| `Reveal` | `enterUp(index)`; `reflow`, `exit` isteğe bağlı | — |
| `TabBar` | seçili hap sekmeler arasında kayar; + butonu küçülür | sekme değişince seçim, + hafif |
| `Segmented` | seçili zemin kayar | seçim |
| `Toggle` | topuz yayla kayar, iz rengi geçer | seçim |
| `Radio` / `Checkbox` | seçilince kısa yay "tık" (ilk çizimde yok) | — (satır verir) |
| `Chip` (basılabilir) | 0.96 | seçim |
| `Card`, `IconButton`, `FriendBubble`, `FriendRowButton`, Keşfet öne çıkan kartı, Bahçem bitkileri | 0.96 | satır butonlarında hafif |
| Liste satırları (Ayarlar, Keşfet listesi, arkadaş satırı gövdesi) | küçülme yok, yalnızca vurgu (iOS grup listesi) | — |
| `TaskCard` aksiyonu | yapılınca yeşil dolgu ortadan büyür, ikon tike döner (0.25 → 1), kısa "tık" | işaretle tipinde hafif |
| `ProgressBar` | değer değişince kayarak dolar (ilk çizimde yerinde) | — |
| `BottomFade` | — (yüzen butonun arkasında zemine geçiş) | — |

Kutlama anları ayrı: seri alevi ve konfeti `src/features/moments` (`streakFlareMotion`, `src/theme/moments.ts`).

## Ekran giriş anları

Bugün (kahraman → başlık → görevler → arkadaşlar), Keşfet (öne çıkan → liste), Arkadaşlar (davet kartı → listeler),
Bahçem (istatistik → raf; bitkiler sırayla → rozetler), Detay (başlık → çipler → ilerleme → grup), Aktivite (gün grupları).
Bugün'de görev ekleme/çıkarma ve Keşfet süzmede satırlar `reflow` ile yer değiştirir.

## Titreşim

Bir kullanıcı eylemine bir titreşim; kaydırma ve yazarken yok; pasif butonda yok.
`lightHaptic` (birincil dokunuş), `selectionHaptic` (seçim değişti), `mediumHaptic` (önemli onay),
`successHaptic` / `errorHaptic` (işlem sonucu), `heavyHaptic` (yalnızca seri kilometre taşı).
