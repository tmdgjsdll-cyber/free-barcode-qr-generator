# 바코드랩 — 무료 바코드·QR코드 생성기

Code128, EAN-13, EAN-8 바코드와 QR코드를 브라우저에서 바로 생성하고 PNG·SVG로 다운로드하는 한국어 무료 웹툴입니다. 모든 처리는 클라이언트 JS로 이뤄지며 외부 서버·유료 API를 사용하지 않습니다.

## 라이브 주소

https://tmdgjsdll-cyber.github.io/free-barcode-qr-generator/

## 주요 기능

- Code128 / EAN-13 / EAN-8 / QR코드 실시간 생성
- EAN 체크 디지트 자동 계산 및 검증
- 막대 두께, 높이, 여백, 전경색·배경색, 하단 텍스트 표시 설정
- QR 오류 정정 레벨(L/M/Q/H), 한글(UTF-8) 지원
- PNG(4배 고해상도) · SVG 다운로드
- **일괄(여러 개) 생성**: 한 줄에 하나씩 최대 100개, `상품명, 코드` / 엑셀 탭 붙여넣기 라벨 지원, 오류 줄만 표시
- 격자 카드 미리보기 + 카드별 PNG 다운로드, **모두 ZIP 다운로드**(외부 라이브러리 없는 순수 JS ZIP 빌더), **A4 3열 라벨 인쇄 / PDF**

## 구성

- `index.html` — 생성기, 사용법 가이드, 규격 안내, FAQ
- `about.html`, `privacy.html` — 소개·문의, 개인정보처리방침
- `css/style.css`, `js/app.js`
- `vendor/JsBarcode.all.min.js` (MIT), `vendor/qrcode.min.js` (MIT, qrcode-generator)
- `robots.txt`, `sitemap.xml`, `ads.txt`

## 광고(Google AdSense)

각 HTML의 `<head>`에 `ca-pub-4256517596046842` 메타 태그가 있고, 로더 스크립트는 주석 처리되어 있습니다. 애드센스 승인 후 주석을 해제하면 광고가 표시됩니다. `ads.txt`가 함께 제공됩니다.
