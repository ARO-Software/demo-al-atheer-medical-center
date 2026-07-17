# مركز الأثير الطبي — Al-Atheer Medical Center

Demo website built by **ARO Solutions**.

| | |
|---|---|
| **Business** | مركز الأثير الطبي — طوارئ عام وأسنان ٢٤ ساعة (Al-Atheer Medical Center) |
| **Category** | Medical center — 24h general emergency + dental + OB/GYN |
| **Pitch type** | `site` |
| **Build date** | 2026-07-17 |
| **Demo URL** | https://aro-software.github.io/demo-al-atheer-medical-center/ |
| **Locale** | Arabic-first, full RTL (`lang="ar" dir="rtl"`) |

## Category note

The enriched CSV tagged this row **"dental clinic"** — that is a mis-tag. The centre's own
signage and Google listing show a **multi-specialty 24-hour medical center with three
departments**, of which dental is only one:

1. **الإسعاف والطوارئ ٢٤ ساعة** — طب عام · جراحة · أطفال · زيارات منزلية · معتمدون لدى شركات التأمين
2. **عيادة الأسنان** — طوارئ أسنان · تجميل · تبييض · علاج العصب · تركيبات وزراعة
3. **عيادة النسائية والتوليد والعقم وأطفال الأنابيب**

The site is built as a medical center accordingly, with the 24/7 emergency availability as
the hero-level differentiator.

## Business details

- **Address:** شارع أمير بن مالك ٣٠، عمّان، الأردن
- **Phone:** +962 6 534 4451
- **Hours:** مفتوح ٢٤ ساعة، طوال أيام الأسبوع
- **Rating:** 4.2 on Google
- **WhatsApp CTA:** https://wa.me/96265344451

## Design

Palette and art direction are pulled from the centre's real interior: slate-blue walls, a
brass-gold reception sign, warm wood floors. Type pairs **Amiri** (naskh display) with
**IBM Plex Sans Arabic** (body/UI). The signature element is the heart-with-ECG mark from
their own wall relief, reused as the logotype, the hero trace, and a live "مفتوح الآن"
clock showing current Amman time.

## Structure

Static single page, no backend, no build step.

```
index.html           markup + inlined CSS
main.js              sticky header, scroll reveal, live clock
assets/photo-1.jpg   reception + gold logo
assets/photo-2.jpg   dental operatory (no patients)
assets/photo-3.jpg   hallway / waiting area
assets/fonts/*.woff2 self-hosted Amiri + IBM Plex Sans Arabic
```

CSS is inlined into `index.html` and the fonts are self-hosted rather than pulled from
Google Fonts — both remove render-blocking round trips before the Arabic hero can paint.
Amiri is subset to the glyphs the page actually uses (117 KB → 32 KB), with GSUB/GPOS
layout features preserved so Arabic shaping stays correct.

## Lighthouse (mobile)

| Performance | Accessibility | Best practices | SEO |
|---|---|---|---|
| 94 | 100 | 100 | 100 |

CLS 0 · TBT 0 ms · LCP 2.6 s

## Photo policy

Only the three approved interior photos above are used. No stock, no hotlinked images. Two
other Google photos were rejected during screening (an exterior sign covered in low-quality
posters; a laptop displaying a patient radiograph — patient privacy).

## Notes

No trackers, no analytics, no cookie banner, no localStorage. All motion is
transform/opacity only and fully disabled under `prefers-reduced-motion`.

---

Demo by ARO Solutions
