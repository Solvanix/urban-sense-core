#!/bin/sh
# Builds the offline trial folder: visitor pages only, no server or build step needed.
set -eu
# Allowlist. Nothing else is copied. Add a file only when a page needs it and its rights are confirmed.
files="index.html field-guide.html experience-passport.html"

out=${1:?usage: package-preview.sh OUTPUT_DIR}
src=$(cd "$(dirname "$0")" && pwd)
if [ -e "$out" ]; then echo "Already exists: $out" >&2; exit 1; fi
mkdir -p "$out/tourism"
for file in $files; do cp "$src/$file" "$out/tourism/$file"; done
cat > "$out/README.txt" <<'TEXT'
SENSE Routes - نسخة تجريبية

التشغيل
1. فك ضغط الملف كاملا، ولا تفتح الصفحات من داخل الملف المضغوط.
2. افتح tourism/index.html بنقرة مزدوجة في متصفح حديث على الكمبيوتر.
لا تحتاج إلى إنترنت أو تثبيت. روابط المصادر الخارجية وحدها تحتاج إلى اتصال.

ما بداخلها
index.html صفحة الدخول
field-guide.html الدليل ومخطط الرحلة وخطة اليوم
experience-passport.html جواز التجربة
الرسوم أصلية ومضمنة في الصفحات. لا صور فوتوغرافية ولا خطوط مرفقة.

بياناتك
تحفظ الخطة وقائمة الاستعداد والبطاقات واللغة في متصفحك فقط.
إجابات أسئلة الإتاحة لا تحفظ ولا ترسل، وتختفي عند إغلاق الصفحة.
الخطط المحفوظة في الصفحة الرئيسية القديمة لا تنقل إلى هذه النسخة.

هذه عينة تحريرية، وليست تأكيدا للوصول أو حجزا.


SENSE Routes - trial version

How to open
1. Unzip the whole file. Do not open the pages from inside the zip.
2. Double-click tourism/index.html to open it in a modern browser on a computer.
No internet or installation is needed. Only the external source links require a connection.

What is inside
index.html                 entry page
field-guide.html           guide, journey builder and day plan
experience-passport.html   experience passport
The drawings are original and built into the pages. There are no photos or bundled fonts.

Your data
Your plan, checklist, saved cards and language are kept in your browser only.
Answers to the accessibility questions are never saved or sent, and disappear when the page closes.
Plans saved by the earlier home page are not migrated to this version.

This is an editorial sample, not confirmed access or a booking.
TEXT
# Checksums let anyone compare a downloaded package with this build.
(cd "$out" && find . -type f | LC_ALL=C sort | xargs sha256sum)
