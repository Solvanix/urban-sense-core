#!/bin/sh
# Builds the offline trial folder: visitor pages only, no server or build step needed.
set -eu
out=${1:?usage: package-preview.sh OUTPUT_DIR}
src=$(cd "$(dirname "$0")" && pwd)
if [ -e "$out" ]; then echo "Already exists: $out" >&2; exit 1; fi
mkdir -p "$out/tourism/media"
cp "$src/index.html" "$src/field-guide.html" "$src/experience-passport.html" "$out/tourism/"
cp "$src/media/hero.jpg" "$out/tourism/media/"
cat > "$out/START-HERE.txt" <<'TEXT'
SENSE Routes - نسخة تجريبية

1. فك ضغط الملف كاملا، ولا تفتح الصفحات من داخل الملف المضغوط.
2. افتح tourism/index.html بنقرة مزدوجة في Chrome أو Edge أو Firefox أو Safari.
لا تحتاج إلى إنترنت. روابط المصادر الخارجية وحدها تحتاج إلى اتصال.
هذه عينة تحريرية، وليست تأكيدا للوصول أو حجزا. حقوق نشر صورة الدليل لم تُؤكد بعد، فلا تنشر المجلد.

SENSE Routes - trial version

1. Unzip the whole file. Do not open the pages from inside the zip.
2. Double-click tourism/index.html to open it in Chrome, Edge, Firefox or Safari.
No internet is needed. Only the external source links require a connection.
This is an editorial sample, not confirmed access or a booking. Publication rights for the guide photo are not yet confirmed, so do not publish the folder.
TEXT
