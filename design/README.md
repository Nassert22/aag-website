# ملفات تصميم الصفحات

لكل صفحة ملف واحد هنا باسم ملف الـHTML. مثال: `thakai-iot.html` ← `design/thakai-iot.md`.
الألوان والشعار والخط لا تُكتب هنا، لأنها ثابتة في [`DESIGN.md`](../DESIGN.md).

## الحالات

**لم يُختر** ← **مسودة** (اختير المرجع وكُتب الملف) ← **معتمد** (وافق صاحب الموقع) ← **منفّذ**

لا يبدأ التنفيذ قبل **معتمد**.

## السجل

| الصفحة | الملف | الحالة | المرجع من UXKIN |
|---|---|---|---|
| الرئيسية `index.html` | [`home.md`](home.md) | معتمد | تصميم المجموعة نفسه |
| ذكائي IoT `thakai-iot.html` | [`thakai-iot.md`](thakai-iot.md) | منفّذ | [Amaterasu](https://uxkin.com/web?pack=w_6lFO2eif1jXo) |
| أجهزة Talk PTT `talk-ptt.html` | [`talk-ptt.md`](talk-ptt.md) | قيد الإنجاز | خاص بالمجموعة |
| جهاز TP-X1 Pro `talk-ptt-tp-x1-pro.html` | — | لم يُختر | — |
| الكاميرات `cctv.html` | — | لم يُختر | — |
| إنذار الحريق `fire-alarm.html` | — | لم يُختر | — |
| DJI Enterprise | — | صفحة جديدة | — |
| أنظمة ICT وELV | — | صفحة جديدة | — |
| صفحات الخدمات الثماني | — | صفحات جديدة | — |

الصفحات الموجودة تبقى كما هي إلى أن يُعتمد لها تصميم جديد.

## إضافة تصميم صفحة

1. صاحب الموقع يختار تصميماً من [UXKIN](https://uxkin.com/web) ويرسل اسمه أو رابطه، أو يحفظه في مجموعة «موقع الشريف».
2. اسحب ملفه بأداة `find_ui_materials` بالبحث عن اسم الموقع. إذا أُرسل الملف جاهزاً، استخدمه مباشرة.
3. انسخ [`_TEMPLATE.md`](_TEMPLATE.md) إلى `design/<page>.md`، وحوّل الأسلوب حسب القسم 8 في `DESIGN.md`.
4. حدّث السجل إلى **مسودة**، واعرض الملخص على صاحب الموقع.
5. بعد موافقته: **معتمد**، ثم نفّذ، ثم **منفّذ**.

**لا ترفع ملف UXKIN الأصلي إلى المستودع.** المستودع عام والمحتوى باشتراك. سجّل الاسم والرابط فقط، واكتب قواعدنا بعد التحويل. الملف الأصلي يُحفظ محلياً في `design/sources/`، وهو مستثنى من Git.

## المراجع المحفوظة في مجموعة «موقع الشريف»

عمود الاقتراح رأي مبدئي من Claude، وليس قراراً.

| المرجع | الطابع | اقتراح مبدئي |
|---|---|---|
| [Tesla](https://uxkin.com/web?pack=w_H8RPqnAnxtKt) | فاتح، صورة كبيرة ونص قليل | صفحة منتج واحد: TP-X1 Pro أو DJI |
| [Oxide Computer Company](https://uxkin.com/web?pack=w_YM9arzMlOKyq) | داكن، تفاصيل هندسية للأجهزة | الكاميرات أو ICT وELV |
| [Andercore](https://uxkin.com/web?pack=w_xtF5ztiDacyO) | داكن بلمسة حمراء، صناعي | إنذار الحريق أو المقاولات. الأقرب لألوان المجموعة |
| [monday.com](https://uxkin.com/web?pack=w_3ngUhcKi7G3l) | فاتح، عرض منصة ولوحات | ذكائي IoT |
| [Wrike](https://uxkin.com/web?pack=w_SFRAn1Y_fAh3) | فاتح، منصة مؤسسات | ذكائي IoT، بديل |
| [Faire ES](https://uxkin.com/web?pack=w_H2aw_pBKLhTF) | فاتح، شبكة منتجات | أجهزة Talk PTT |
| [Dovetail](https://uxkin.com/web?pack=w_73OeXf66aZiv) | داكن، تحليلات | لم يُحدد |
| [Wope](https://uxkin.com/web?pack=w_zmxVC6PtLotU) | داكن بتوهج بنفسجي | لم يُحدد. التوهج لا يُنقل |
| [Dollar Shave Club](https://uxkin.com/web?pack=w_suot60-34G7F) | داكن، متجر | لم يُحدد |
