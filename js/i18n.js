/* RTTP i18n runtime — 한국어/English 자동 전환
   우선순위: ?lang=ko|en → localStorage("rttp_lang") → navigator.language */
(function () {
  'use strict';
  var DICT = {
"무료 바코드·QR코드 생성기 (Code128 · EAN-13 · EAN-8 · QR) | 바코드랩": "Free Barcode & QR Code Generator (Code128 · EAN-13 · EAN-8 · QR) | BarcodeLab",
"바코드랩": "BarcodeLab",
"무료 바코드·QR코드 생성기": "Free Barcode & QR Code Generator",
"생성기": "Generator",
"사용법": "How to use",
"바코드 규격": "Barcode specs",
"소개·문의": "About · Contact",
"무료": "Free",
"바코드·QR코드": "Barcode & QR Code",
"Code128, EAN-13, EAN-8 바코드와 QR코드를 설치 없이 브라우저에서 바로 만드세요. 크기·여백·색상까지 취향대로 설정하고 PNG 또는 SVG로 즉시 다운로드할 수 있습니다. 여러 개는 일괄 생성으로 한 번에 만들고 ZIP·A4 라벨로 뽑으세요.": "Create Code128, EAN-13 and EAN-8 barcodes and QR codes right in your browser — nothing to install. Customize size, margins and colours, then download instantly as PNG or SVG. For multiple codes, use batch generation and export as ZIP or A4 labels.",
"100% 무료": "100% Free",
"회원가입 없음": "No sign-up",
"워터마크 없음": "No watermark",
"서버 전송 없음": "No server transfer",
"일괄 생성 지원": "Batch generation",
"단일 생성": "Single",
"여러 개 일괄 생성": "Batch generate",
"QR코드": "QR Code",
"바코드 내용": "Barcode data",
"영문·숫자·기호를 자유롭게 입력하세요. 예: SKU-2026-001": "Enter letters, digits and symbols freely. e.g. SKU-2026-001",
"코드 내용": "Codes",
"예시 채우기": "Fill example",
"비우기": "Clear",
"한 줄에 하나씩 입력하세요.": "Enter one item per line. Use ",
"상품명, 코드": "product name, code",
"또는 엑셀에서 복사한": " or a ",
"상품명[탭]코드": "product name[tab]code",
"형식이면 상품명을 라벨로 함께 표시합니다. 최대 100개까지 생성됩니다.": " format copied from Excel; the product name is shown on the label. Up to 100 codes.",
"⚡ 일괄 생성": "⚡ Generate batch",
"막대 두께": "Bar width",
"높이": "Height",
"QR 크기(모듈)": "QR size (module)",
"QR 오류 정정 레벨": "QR error correction level",
"M · 기본": "M · Default",
"L — 약 7% 복원 (가장 작은 코드)": "L — recovers ~7% (smallest code)",
"M — 약 15% 복원 (권장)": "M — recovers ~15% (recommended)",
"Q — 약 25% 복원": "Q — recovers ~25%",
"H — 약 30% 복원 (인쇄물·로고 삽입에 적합)": "H — recovers ~30% (best for print and logo overlays)",
"여백": "Margin",
"하단에 내용 표시": "Show data below",
"전경색 (막대·모듈)": "Foreground (bars/modules)",
"배경색": "Background",
"⇄ 전경색·배경색 바꾸기": "⇄ Swap foreground / background",
"미리보기가 여기에 표시됩니다.": "Your preview will appear here.",
"값을 입력하면 실시간으로 코드가 생성됩니다.": "Enter a value to generate the code in real time.",
"⬇ PNG 다운로드": "⬇ Download PNG",
"⬇ SVG 다운로드": "⬇ Download SVG",
"🔒 입력한 내용은 서버로 전송되지 않으며, 이 브라우저 안에서만 코드가 생성됩니다.": "🔒 Your input is never sent to a server — codes are generated only inside this browser.",
"바코드랩 일괄 라벨": "BarcodeLab batch labels",
"아직 생성된 카드가 없습니다. 왼쪽에 코드를 입력하고": "No cards generated yet. Enter codes on the left and press ",
"일괄 생성": "Generate batch",
"을 눌러 주세요.": ".",
"⬇ 모두 ZIP으로 다운로드": "⬇ Download all as ZIP",
"🖨 A4 라벨 인쇄 / PDF": "🖨 Print A4 labels / PDF",
"한 줄에 하나씩 입력하고": "Enter one code per line and press ",
"을 누르면 여기에 카드가 표시됩니다.": " to see cards here.",
"🔒 입력한 내용은 서버로 전송되지 않으며, 이 브라우저 안에서만 코드와 ZIP 파일이 만들어집니다.": "🔒 Your input is never sent to a server — codes and the ZIP file are created only inside this browser.",
"3단계로 끝나는 바코드·QR 만들기": "Make a barcode or QR code in 3 steps",
"복잡한 프로그램 설치 없이, 원하는 코드 종류를 고르고 값을 입력한 뒤 저장하면 끝입니다.": "No complicated installs — choose a code type, enter a value and save.",
"종류를 고르고 값 입력": "Choose a type and enter a value",
"내부 관리용 SKU·택배 라벨은": "For internal SKUs and shipping labels choose ",
", 유통·상품용은": "; for retail products choose ",
"또는": " or ",
", 웹사이트 링크·매장 안내는": "; for website links and store info choose ",
"를 선택하고 내용을 입력합니다.": " and enter the content.",
"옵션으로 모양 조정": "Fine-tune the appearance",
"두께·높이·여백, 전경색과 배경색, 하단 텍스트 표시를 조절합니다. 미리보기를 보며 스캔에 무리 없는 대비와 여백을 유지하세요.": "Adjust bar width, height, margin, foreground/background colours and the bottom caption. Watch the preview to keep enough contrast and quiet zone for reliable scanning.",
"PNG 또는 SVG로 저장": "Save as PNG or SVG",
"온라인 문서·메신저에는": "For online documents and messengers, download ",
", 인쇄물·디자인 작업에는": "; for print and design work, download ",
"를 내려받으세요. 결과물에는 워터마크가 없습니다.": ". Outputs have no watermark.",
"여러 개를 한 번에? 일괄 생성 + A4 라벨 인쇄": "Many at once? Batch generation + A4 label printing",
"[여러 개 일괄 생성]": "[Batch generate]",
"탭에서는 한 줄에 하나씩 최대 100개까지 코드를 만들어 격자 카드로 미리 볼 수 있습니다. 엑셀에서 상품명·코드 두 열을 복사해 붙여넣으면": " tab lets you create up to 100 codes (one per line) and preview them as a grid of cards. Copy and paste the product name and code columns from Excel and the tool recognizes the ",
"형식으로 인식해 상품명을 라벨로 표시하고,": " format, displays the product name on each label, and lets you ",
"모두 ZIP으로 다운로드": "Download all as ZIP",
"하거나": " or print ",
"A4 3열 라벨": "A4 3-column labels",
"로 한 번에 인쇄(PDF 저장)할 수 있습니다. 오류가 있는 줄은 오류 카드로 표시되고 나머지 정상 줄은 그대로 생성됩니다.": " all at once (or save as PDF). Invalid lines appear as error cards and the remaining valid lines are generated as usual.",
"일괄 생성 탭 열기": "Open batch tab",
"바코드·QR 종류 한눈에 보기": "Barcode & QR types at a glance",
"어떤 코드를 골라야 할지 헷갈릴 때 아래 표를 참고하세요.": "Not sure which code to pick? See the table below.",
"종류": "Type",
"담을 수 있는 내용": "Data it can hold",
"길이": "Length",
"주로 쓰는 용도": "Typical uses",
"영문 대소문자, 숫자, 기호(AI 문자 포함)": "Letters (upper/lower), digits, symbols (incl. AI characters)",
"가변 길이 (보통 20자 이내 권장)": "Variable (usually 20 characters or fewer recommended)",
"내부 상품 코드(SKU), 택배·물류 라벨, 자산·문서 관리": "Internal SKUs, shipping and logistics labels, asset and document tracking",
"숫자 13자리 (12자리 + 체크 디지트 1자리)": "13 digits (12 digits + 1 check digit)",
"고정 13자리": "Fixed 13 digits",
"소매 상품 바코드(GTIN), 스마트스토어·쿠팡·마트 상품 라벨": "Retail product barcodes (GTIN), online store, Coupang and supermarket labels",
"숫자 8자리 (7자리 + 체크 디지트 1자리)": "8 digits (7 digits + 1 check digit)",
"고정 8자리": "Fixed 8 digits",
"공간이 좁은 소형·소용량 상품 포장": "Small or low-volume packaging with limited space",
"한글·영문·숫자·URL 등 (UTF-8)": "Korean, English, digits, URLs, etc. (UTF-8)",
"최대 약 2,000자 (바이트 모드 기준)": "Up to about 2,000 characters (byte mode)",
"홈페이지·메뉴 링크, 매장 이벤트, 리뷰 작성, 와이파이 접속, 명함": "Website and menu links, store events, review pages, Wi-Fi access, business cards",
"스마트스토어·쿠팡 바코드 규격 안내": "Barcode specifications for online stores and Coupang",
"온라인 판매를 시작할 때 꼭 알아 두면 좋은 바코드 기초 지식입니다.": "Barcode basics worth knowing before you start selling online.",
"① 상품 바코드는 EAN-13이 기본": "① EAN-13 is the standard product barcode",
"국내 유통 상품의 표준 바코드는 13자리": "The standard retail barcode is the 13-digit ",
"입니다. 앞의 12자리로 상품을 식별하고, 마지막 13번째 자리는 앞자리 오류를 검출하는": ". The first 12 digits identify the product and the final 13th digit is a ",
"체크 디지트": "check digit",
"입니다. 이 도구에서는 12자리만 입력하면 체크 디지트를 자동으로 계산해 줍니다.": " that detects errors in the preceding digits. Enter just 12 digits here and the check digit is calculated automatically.",
"한국에서 GS1으로 발급되는 상품 코드는 보통": "Product codes issued by GS1 in Korea usually start with ",
"으로 시작합니다.": ".",
"GS1 표준의 EAN-13 기본 인쇄 크기(100%)는 가로 약 37.3mm × 세로 약 25.9mm이며, 최소 80%(가로 약 29.8mm) 이상을 권장합니다.": "The GS1 standard EAN-13 print size (100%) is about 37.3mm wide × 25.9mm high, and at least 80% (about 29.8mm wide) is recommended.",
"바코드 양쪽에는 흰색 여백(Quiet Zone)을 두어야 스캐너가 첫 막대와 끝 막대를 정확히 인식합니다.": "Leave a white quiet zone on both sides so the scanner can accurately detect the first and last bars.",
"② 스마트스토어·쿠팡 판매 시 체크포인트": "② Checkpoints for selling on online stores and Coupang",
"플랫폼마다 상품 등록과 입고 라벨 규격이 조금씩 다릅니다. 아래 사항을 확인한 뒤": "Product registration and inbound label rules differ slightly by platform. Check the points below, and give priority to ",
"각 플랫폼 셀러센터의 최신 안내": "each platform's latest seller center guidance",
"를 우선 적용하세요.": ".",
"GTIN 확보:": "Get a GTIN: ",
"상품 등록 시 상품 바코드(EAN-13 등)를 요구받을 수 있습니다. 정식 상품 코드가 없다면 GS1 Korea 발급 절차를 확인하세요.": "Listings may require a product barcode (such as EAN-13). If you don't have an official code, check the GS1 Korea issuance process.",
"인쇄 품질:": "Print quality: ",
"검정 막대와 흰 바탕의 대비를 높게 유지하고, 잉크 번짐·기울기·접힘을 피하세요.": "Keep high contrast between black bars and white background, and avoid ink spread, tilt and folding.",
"라벨 크기·위치:": "Label size & placement: ",
"입고 라벨은 플랫폼이 지정한 규격(크기, 부착 위치, 용지)을 따르세요.": "Follow the platform's inbound label spec (size, position, paper).",
"코드 종류:": "Barcode type: ",
"유통 상품은 EAN-13, 자체 운영용 라벨(재고·박스·배송)은 Code128을 많이 사용합니다.": "Retail products use EAN-13; internal labels (stock, boxes, shipping) often use Code128.",
"③ 인쇄·스캔이 잘 되는 비결": "③ Tips for clean printing and scanning",
"여백(Quiet Zone)은 기본값 이상으로 두고, 코드에 글자나 그림을 겹치지 마세요.": "Keep the quiet zone at or above the default and don't overlay text or graphics on the code.",
"색상은": "For colours, ",
"검정 전경 + 흰 배경": "black bars on a white background",
"이 가장 안정적입니다. 반전(흰 막대·검은 바탕)은 일부 스캐너에서 인식되지 않을 수 있습니다.": " is the most reliable. Inverted colours (white bars on black) may not be read by some scanners.",
"EAN-13·EAN-8은 바코드 규격상 지정된 숫자 위치가 있으므로 하단 텍스트 표시를 켜는 것이 좋습니다.": "EAN-13 and EAN-8 have digits at specified positions in the standard, so keep the bottom caption enabled.",
"인쇄 후 반드시 실제 스캐너나 휴대폰 카메라로 한 번 읽어 보세요.": "After printing, always test-scan with a real scanner or phone camera.",
"④ QR코드 활용 팁": "④ QR code tips",
"링크가 길면": "For long links,",
"짧은 주소나 단축 URL을 넣어 모듈 수를 줄이면 더 작게 인쇄해도 잘 읽힙니다.": " use a short address or URL shortener to reduce the number of modules — it will still scan when printed smaller.",
"인쇄물·로고 삽입": "Print materials and logo overlays",
"에는 오류 정정 레벨": " work best with error correction level ",
"를 권장합니다.": ".",
"인쇄 최소 크기는 내용에 따라 다르지만, 일반적으로 2cm × 2cm 이상이면 인식률이 안정적입니다.": "Minimum print size depends on the content, but generally 2cm × 2cm or larger scans reliably.",
"QR코드 안의 링크는 나중에 바꿀 수 없으므로, 상품 페이지 주소처럼 변하지 않는 주소를 넣는 것이 안전합니다.": "A link inside a QR code can't be changed later, so use a permanent address such as a product page URL.",
"ℹ️ 바코드 인쇄 규격과 플랫폼 정책은 변경될 수 있습니다. 실제 상품 등록·입고 전에는 GS1 Korea 및 각 플랫폼 셀러센터의 최신 규격 안내를 확인해 주세요. 이 페이지의 도구는 바코드 이미지를 만들어 주는 무료 도구이며, GS1 정식 상품 코드(GTIN)를 발급하지는 않습니다.": "ℹ️ Barcode print standards and platform policies may change. Before registering or stocking products, check the latest guidance from GS1 Korea and each platform's seller center. This tool creates barcode images for free; it does not issue official GS1 product codes (GTINs).",
"자주 묻는 질문 (FAQ)": "Frequently Asked Questions (FAQ)",
"사용 전에 많이 궁금해하시는 내용을 모았습니다.": "Answers to the questions people ask most before using the tool.",
"정말 무료인가요? 회원가입이나 워터마크가 있나요?": "Is it really free? Do I need to sign up or accept a watermark?",
"네, 완전 무료입니다. 회원가입·설치·결제가 필요 없고 결과물에 워터마크도 넣지 않습니다. 사이트 운영 비용은 광고 수익으로 충당합니다.": "Yes, it is completely free. No sign-up, installation or payment, and no watermark on outputs. Site costs are covered by ad revenue.",
"만든 바코드가 휴대폰으로 스캔되지 않아요.": "My barcode won't scan with my phone.",
"여백(Quiet Zone)을 충분히 두고, 전경과 배경 대비를 높게(검정 막대·흰 바탕) 유지하세요. 너무 작게 인쇄하면 판독률이 떨어지므로 EAN-13은 가로 3cm 이상을 권장합니다. 화면이 아닌 인쇄물을 스캔할 때는 잉크 번짐과 기울어짐도 확인하세요.": "Leave enough quiet zone and keep high contrast between foreground and background (black bars on white). Printing too small reduces readability, so at least 3cm width is recommended for EAN-13. When scanning printed output, also check for ink spread and tilt.",
"EAN-13의 13번째 숫자는 무엇인가요?": "What is the 13th digit of EAN-13?",
"12자리 데이터로 오류를 검출하는 체크 디지트입니다. 앞의 12자리만 입력하면 자동으로 계산해 드리고, 13자리를 입력하면 체크 디지트가 올바른지 검사합니다.": "It is a check digit that detects errors in the 12-digit data. Enter only the first 12 digits and it is calculated automatically; enter 13 digits and the tool verifies the check digit.",
"만든 바코드에 만료 기한이 있나요?": "Do generated barcodes expire?",
"없습니다. 생성된 PNG·SVG는 정적 이미지 파일이라 계정이나 만료 기한, 추적 기능이 없습니다. 한 번 저장하면 영구적으로 사용할 수 있습니다.": "No. The generated PNG and SVG are static image files with no account, expiry or tracking. Once saved, they can be used permanently.",
"QR코드에 한글을 넣을 수 있나요?": "Can I put Korean text in a QR code?",
"네. UTF-8 인코딩으로 한글, 영문, 숫자, 기호, URL을 모두 담을 수 있습니다. 한글은 영문보다 많은 용량을 차지하므로 긴 문장보다는 짧은 주소나 메뉴 링크를 권장합니다.": "Yes. UTF-8 encoding supports Korean, English, digits, symbols and URLs. Korean takes more space than English, so short addresses or menu links are recommended over long sentences.",
"상업용으로 사용해도 되나요?": "Can I use the barcodes commercially?",
"네. 상품 라벨, 매장 홍보물, 명함, 포스터 등 상업·비상업 목적으로 자유롭게 사용하실 수 있습니다. 다만 정식 GS1 상품 바코드(GTIN)가 필요하다면 GS1 Korea를 통해 발급받아야 합니다.": "Yes. Use them freely for commercial and non-commercial purposes such as product labels, store promotions, business cards and posters. For an official GS1 product barcode (GTIN), you need to obtain one through GS1 Korea.",
"입력한 내용이 서버에 저장되나요?": "Is my input stored on a server?",
"아니요. 바코드와 QR코드 생성은 전부 이용자의 브라우저 안에서 처리되며, 입력값을 서버로 전송하거나 저장하지 않습니다. 페이지를 닫으면 입력한 내용도 함께 사라집니다.": "No. All barcode and QR code generation happens inside your browser; input values are never sent to or stored on a server. Closing the page clears your input.",
"PNG와 SVG 중 어떤 형식을 선택해야 하나요?": "Should I choose PNG or SVG?",
"인쇄물처럼 확대해도 선명해야 하는 곳에는 벡터 형식인 SVG를, 문서·메신저·홈페이지처럼 바로 붙여 넣어야 하는 곳에는 PNG를 권장합니다. PNG는 고해상도(4배)로 저장됩니다.": "Use SVG (vector) where it must stay sharp when scaled, such as print; use PNG where you paste it directly, such as documents, messengers and web pages. PNG is saved at high resolution (4×).",
"여러 개의 바코드를 한 번에 만들 수 있나요?": "Can I create multiple barcodes at once?",
"네. 생성기 상단의": "Yes. In the ",
"탭에서 한 줄에 하나씩 최대 100개까지 입력하고": " tab at the top of the generator, enter up to 100 codes (one per line) and press ",
"을 누르면 격자 카드로 미리 보이며,": " to preview them as a grid of cards. Then ",
"로 인쇄(또는 PDF 저장)할 수 있습니다. 오류가 있는 줄(EAN 자릿수 오류 등)은 오류 카드로 표시되고 나머지 정상 줄은 그대로 생성됩니다.": " (or save as PDF). Invalid lines (e.g. wrong EAN digit count) appear as error cards and the remaining valid lines are still generated.",
"엑셀에 정리한 상품 목록으로 바코드를 만들 수 있나요?": "Can I create barcodes from a product list in Excel?",
"네. 엑셀에서 상품명 열과 코드 열을 복사해 일괄 생성 입력창에 붙여넣으면": "Yes. Copy the product name and code columns from Excel and paste them into the batch input — the ",
"(쉼표 또는 탭 구분) 형식이 자동으로 인식되어 상품명이 각 라벨 위에 표시됩니다. 코드 값만 있는 한 열만 붙여넣어도 됩니다.": " format (comma or tab separated) is detected automatically and each product name appears above its label. Pasting a single column of codes also works.",
"A4 라벨로 인쇄하거나 PDF로 저장하려면 어떻게 하나요?": "How do I print on A4 labels or save as PDF?",
"일괄 생성 후": "After generating a batch, press the ",
"[A4 라벨 인쇄 / PDF]": "[Print A4 labels / PDF]",
"버튼을 누르면 인쇄 화면이 열립니다. 메뉴·설정·버튼은 자동으로 숨겨지고 A4 세로 용지에 3열 격자 라벨만 깔끔하게 출력됩니다. 인쇄 대화상자에서 대상을 'PDF로 저장'으로 선택하면 PDF 파일로 받을 수 있습니다.": " button to open the print view. Menus, settings and buttons are hidden automatically, printing only a clean 3-column label grid on A4 portrait paper. Choose 'Save as PDF' as the destination to get a PDF file.",
"설치도 회원가입도 없이 브라우저에서 바로 쓰는 무료 바코드·QR코드 생성기입니다. 입력한 내용은 서버가 아닌 내 기기 안에서만 처리됩니다.": "A free barcode and QR code generator that works right in your browser with no install or sign-up. Your input is processed only on your device, never on a server.",
"개인정보처리방침": "Privacy Policy",
"© 2026 바코드랩. 이 사이트는 GS1 Korea와 무관하며 정식 상품 코드(GTIN)를 발급하지 않습니다.": "© 2026 BarcodeLab. This site is not affiliated with GS1 Korea and does not issue official product codes (GTINs).",
"바코드랩 홈": "BarcodeLab home",
"주요 메뉴": "Main menu",
"생성 모드 선택": "Choose generation mode",
"코드 종류 선택": "Choose code type",
"무선 마우스, SKU-2026-001 기계식 키보드, SKU-2026-002 SKU-2026-003": "Wireless Mouse, SKU-2026-001\nMechanical Keyboard, SKU-2026-002\nSKU-2026-003",
"상품 바코드 숫자 (12자리 또는 13자리)": "Product barcode digits (12 or 13 digits)",
"숫자만 입력하세요. 12자리를 입력하면 13번째 체크 디지트를 자동으로 계산합니다. 예: 880123456789": "Digits only. Enter 12 digits and the 13th check digit is calculated automatically. e.g. 880123456789",
"EAN-8 숫자 (7자리 또는 8자리)": "EAN-8 digits (7 or 8 digits)",
"숫자만 입력하세요. 7자리를 입력하면 8번째 체크 디지트를 자동으로 계산합니다. 예: 1234567": "Digits only. Enter 7 digits and the 8th check digit is calculated automatically. e.g. 1234567",
"QR코드에 담을 내용 (URL·텍스트)": "QR code content (URL or text)",
"웹사이트 주소, 한글 문장, 연락처 등 무엇이든 좋습니다. 내용이 짧을수록 촘촘하지 않아 잘 읽힙니다.": "A website address, a sentence, contact info — anything works. Shorter content is less dense and easier to scan.",
"QR 모듈 크기": "QR module size",
"여백(모듈)": "Margin (modules)",
"모듈": "modules",
"바코드 숫자를 입력해 주세요.": "Please enter the barcode digits.",
"{name}은(는) 숫자만 입력할 수 있습니다.": "{name} accepts digits only.",
"체크 디지트가 올바르지 않습니다. {total}번째 숫자는 {expect}이어야 합니다. ({name}은 {data}자리만 입력하면 자동으로 계산됩니다.)": "Invalid check digit. Digit {total} should be {expect}. ({name}: the check digit is calculated automatically if you enter just {data} digits.)",
"{name}은 {data}자리(체크 디지트 자동 계산) 또는 {total}자리를 입력해 주세요. (현재 {cur}자리)": "{name}: enter {data} digits (check digit calculated automatically) or {total} digits. (Currently {cur} digits)",
"바코드 내용을 입력해 주세요.": "Please enter the barcode data.",
"Code128은 영문·숫자·기호(ASCII)만 지원합니다. 한글은 QR코드를 이용해 주세요.": "Code128 supports only ASCII letters, digits and symbols. For Korean text, use a QR code.",
"이 값으로는 바코드를 만들 수 없습니다. 입력값을 확인해 주세요.": "Cannot create a barcode from this value. Please check the input.",
"입력값이 해당 바코드 규격에 맞지 않습니다.": "The input does not match this barcode specification.",
"체크 디지트 {n} 자동 계산": "Check digit {n} calculated automatically",
"{n}자": "{n} chars",
"QR코드에 담을 내용을 입력해 주세요.": "Please enter the content for the QR code.",
"내용이 너무 길어 QR코드로 만들 수 없습니다. 내용을 줄이거나 오류 정정 레벨을 낮춰 보세요.": "The content is too long for a QR code. Shorten it or lower the error correction level.",
"QR 코드": "QR code",
"모듈 {a}×{b}": "Modules {a}×{b}",
"오류 정정 {e}": "EC level {e}",
"QR코드에 담을 내용을 입력하세요.": "Enter the content for the QR code.",
"바코드 내용을 입력하세요.": "Enter the barcode data.",
"입력값을 확인해 주세요.": "Please check the input.",
"L · 약 7% 복원": "L · recovers ~7%",
"Q · 약 25% 복원": "Q · recovers ~25%",
"H · 약 30% 복원": "H · recovers ~30%",
"PNG 변환에 실패했습니다.": "PNG conversion failed.",
"저장 중…": "Saving…",
"PNG 저장 중 오류가 발생했습니다.": "An error occurred while saving the PNG.",
"아직 생성된 카드가 없습니다. 왼쪽에 코드를 입력하고 <strong>일괄 생성</strong>을 눌러 주세요.": "No cards generated yet. Enter codes on the left and press <strong>Generate batch</strong>.",
"한 줄에 하나씩 입력하고 <strong>일괄 생성</strong>을 누르면 여기에 카드가 표시됩니다.": "Enter one code per line and press <strong>Generate batch</strong> to see cards here.",
"입력된 코드가 없습니다. 왼쪽에 한 줄 이상 입력해 주세요.": "No codes entered. Please enter at least one line on the left.",
"<strong>총 {n}개</strong> · <span class=\"sum-ok\">정상 {ok}개</span>": "<strong>{n} total</strong> · <span class=\"sum-ok\">{ok} valid</span>",
"(빈 값)": "(empty)",
"{num}번 코드 PNG 다운로드": "Download PNG for code {num}",
"바코드랩 일괄 라벨 · {type} · {n}개": "BarcodeLab batch labels · {type} · {n} codes",
"ZIP 파일 생성 중 오류가 발생했습니다.": "An error occurred while creating the ZIP file.",
"ZIP 생성 중… ({i}/{n})": "Creating ZIP… ({i}/{n})",
"ZIP 생성 중 오류가 발생했습니다.": "An error occurred while creating the ZIP.",
"· <span class=\"sum-err\">오류 {err}개</span>": "<span class=\"sum-err\">{err} errors</span>",
"· <span class=\"sum-err\">최대 {max}개 초과 {n}개 제외</span>": "<span class=\"sum-err\">{n} over the {max} limit excluded</span>"
};
  var META = {
  "title": "Free Barcode & QR Code Generator (Code128 · EAN-13 · EAN-8 · QR) | BarcodeLab",
  "description": "Generate Code128, EAN-13 and EAN-8 barcodes and QR codes for free with no install or sign-up. Customize size, margin and colours, then download PNG or SVG instantly. Batch-generate many codes, download as ZIP and print A4 labels. Everything runs inside your browser.",
  "og:title": "Free Barcode & QR Code Generator | BarcodeLab",
  "og:description": "Generate Code128, EAN-13, EAN-8 barcodes and QR codes in your browser for free, save as PNG or SVG, batch-generate and print A4 labels.",
  "og:site_name": "BarcodeLab"
};
  var STORE_KEY = 'rttp_lang';
  var TEXT_ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  var origTitle = document.title;
  var origMeta = {};
  var origText = new WeakMap();
  var appliedText = new WeakMap();
  var origAttr = new WeakMap();
  var appliedAttr = new WeakMap();
  var current = 'ko';

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function has(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); }

  function queryLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'ko') return q;
    } catch (e) {}
    var m = /[?&]lang=(en|ko)(?:[&#]|$)/.exec(window.location.search + window.location.hash);
    return m ? m[1] : null;
  }
  function storedLang() {
    try {
      var s = window.localStorage.getItem(STORE_KEY);
      if (s === 'en' || s === 'ko') return s;
    } catch (e) {}
    return null;
  }
  function browserLang() {
    var n = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    return n.indexOf('ko') === 0 ? 'ko' : 'en';
  }
  function resolveLang() { return queryLang() || storedLang() || browserLang(); }

  var META_SELECTORS = {
    'description': 'meta[name="description"]',
    'og:title': 'meta[property="og:title"]',
    'og:description': 'meta[property="og:description"]',
    'og:site_name': 'meta[property="og:site_name"]',
    'og:locale': 'meta[property="og:locale"]'
  };
  function metaEl(sel) { try { return document.querySelector(sel); } catch (e) { return null; } }
  Object.keys(META_SELECTORS).forEach(function (k) {
    var el = metaEl(META_SELECTORS[k]);
    if (el) origMeta[k] = el.getAttribute('content');
  });

  function applyMeta(lang) {
    var en = lang === 'en';
    document.title = en && META.title ? META.title : origTitle;
    Object.keys(META_SELECTORS).forEach(function (k) {
      var el = metaEl(META_SELECTORS[k]);
      if (!el) return;
      if (en && has(META, k)) {
        el.setAttribute('content', META[k]);
      } else if (k === 'og:locale') {
        el.setAttribute('content', en ? 'en_US' : (origMeta[k] || 'ko_KR'));
      } else if (origMeta[k] != null) {
        el.setAttribute('content', origMeta[k]);
      }
    });
  }

  function insideSwitch(el) {
    return !!(el && el.closest && (el.closest('[data-i18n-skip]') || el.closest('.lang-switch')));
  }

  function applyText(lang) {
    var en = lang === 'en';
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var parent = node.parentNode;
      if (!parent || SKIP_TAGS[parent.nodeName] || insideSwitch(parent)) continue;
      var val = node.nodeValue;
      if (en) {
        var key = norm(val);
        if (!key || !has(DICT, key)) continue;
        if (!origText.has(node)) origText.set(node, val);
        var trimmed = val.trim();
        var start = val.indexOf(trimmed);
        var next = val.slice(0, start) + DICT[key] + val.slice(start + trimmed.length);
        if (next === val) continue;
        node.nodeValue = next;
        appliedText.set(node, next);
      } else {
        if (appliedText.has(node) && node.nodeValue === appliedText.get(node) && origText.has(node)) {
          node.nodeValue = origText.get(node);
        }
        appliedText.delete(node);
      }
    }
  }

  function applyAttrs(lang) {
    var en = lang === 'en';
    if (!document.body) return;
    var els = document.body.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (SKIP_TAGS[el.nodeName] || insideSwitch(el)) continue;
      var map = origAttr.get(el);
      var app = appliedAttr.get(el);
      for (var j = 0; j < TEXT_ATTRS.length; j++) {
        var a = TEXT_ATTRS[j];
        if (!el.hasAttribute(a)) continue;
        var val = el.getAttribute(a);
        if (en) {
          var key = norm(val);
          if (!key || !has(DICT, key)) continue;
          if (!map) { map = {}; origAttr.set(el, map); }
          if (!app) { app = {}; appliedAttr.set(el, app); }
          if (!has(map, a)) map[a] = val;
          el.setAttribute(a, DICT[key]);
          app[a] = DICT[key];
        } else if (app && has(app, a) && val === app[a] && map && has(map, a)) {
          el.setAttribute(a, map[a]);
          delete app[a];
        }
      }
    }
  }

  function applyControls() {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang') === current;
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) btns[i].classList.add('active');
      else btns[i].classList.remove('active');
    }
  }

  function apply() {
    document.documentElement.setAttribute('lang', current === 'en' ? 'en' : 'ko');
    applyMeta(current);
    applyText(current);
    applyAttrs(current);
    applyControls();
  }

  function removeQueryLang() {
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.has('lang')) {
        u.searchParams.delete('lang');
        window.history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash);
      }
    } catch (e) {}
  }

  function setLang(lang, opts) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (!opts || opts.persist !== false) {
      try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) {}
      removeQueryLang();
    }
    current = lang;
    apply();
    try {
      document.dispatchEvent(new CustomEvent('rttp:langchange', { detail: { lang: current } }));
    } catch (e) {}
  }

  window.t = function (key, params) {
    var s = key;
    if (current === 'en' && has(DICT, key)) s = DICT[key];
    if (params) {
      s = String(s).replace(/\{(\w+):([^{}|]*)\|([^{}|]*)\}/g, function (m, k, one, many) {
        var v = params[k];
        return v != null ? (v + ' ' + (Number(v) === 1 ? one : many)) : m;
      });
      s = String(s).replace(/\{(\w+)\}/g, function (m, k) {
        return params[k] != null ? params[k] : m;
      });
    }
    return s;
  };

  window.RTTP_I18N = {
    get lang() { return current; },
    isEn: function () { return current === 'en'; },
    t: window.t,
    setLang: setLang,
    apply: apply
  };

  function init() {
    current = resolveLang();
    apply();
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-lang'));
      });
    }
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
