# PREFLIGHT — 9 شيكات قبل أي رندر (بتوفر ساعات)

> اتعملت من الأخطاء الحقيقية اللي في `index.md`. متخطيش ولا واحدة.

```bash
cd "<مجلد المشروع>"
export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
```

| # | الشيك | الأمر | لو فشل |
|---|---|---|---|
| 1 | TypeScript نضيف | `npx tsc --noEmit` | صلّح قبل أي حاجة |
| 2 | الـ fps صح (30) والـ duration = مجموع الفصول | `npx remotion compositions` | راجع `Root.tsx` — `fps` من `timing.ts` |
| 3 | الصوت اتزامن بعد آخر تسجيل | `npm run vo:all` | شوف ERR-003 |
| 4 | مدد المشاهد مطابقة للكلام | اطبع `SCENES` وقارنها بالسكوت | ERR-005 (weight) |
| 5 | مفيش نص عربي خارج الكادر | 2–3 ستِلات للمشاهد الطويلة | ERR-009 / ERR-015 |
| 6 | مفيش CTA قديم فاضل | `grep -rn "اشترك\|SubscribeButton" src/` | ERR-014 |
| 7 | الستِلات الحرجة تمام | `--frame=<mid> --scale=0.6` ×4 | ERR-013 |
| 8 | مفيش `<Still>` بيتطلب منه فريم 1 | `grep -n "<Still" src/Root.tsx` | ERR-006 |
| 9 | المساحة التخزينية والوقت | `df -h .` + تقدير ~10 دقائق رندر | اشتغل في الخلفية |

## ترتيب رندر مقترح

```bash
# 1) معاينة رخيصة
npx remotion still <ID> /tmp/s.png --frame=534 --scale=0.6

# 2) الرندر الكامل (في الخلفية)
npx remotion render <ID> out/final.mp4 --codec=h264 --crf=18

# 3) تأكيد بعد الرندر
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate,codec_name -of default=nw=1 out/final.mp4
```
