#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
working=$(mktemp -d)
trap 'rm -rf "$working"' EXIT
convert dist/assets/astana.webp "$working/city.png"
sed -e 's#dist/assets/astana.webp#city.png#g' -e "s#dist/assets/#$PWD/dist/assets/#g" social.svg >"$working/ru.svg"
sed -e 's/IT-решения/Бизнес пен/;s/для бизнеса/үйге арналған/;s/и дома/IT-шешімдер/;s/Казахстан/Қазақстан/;s/font-size="74"/font-size="66"/' "$working/ru.svg" >"$working/kk.svg"
for lang in ru kk; do
  suffix=""
  if [ "$lang" = "kk" ]; then suffix="-kk"; fi
  inkscape "$working/$lang.svg" -o "$working/$lang.png"
  convert "$working/$lang.png" -strip -quality 90 "dist/assets/cover$suffix.jpg"
done
