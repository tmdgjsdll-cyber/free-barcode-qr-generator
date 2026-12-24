/* 바코드랩 — 바코드·QR코드 생성 로직 (100% 브라우저 로컬 처리) */
(function () {
  'use strict';

  // qrcode-generator: 한글(UTF-8) 지원을 위해 인코더 교체
  if (typeof qrcode === 'function' && qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  }

  var $ = function (id) { return document.getElementById(id); };
  var t = function (key, params) { return window.t ? window.t(key, params) : key; };
  var isEn = function () { return !!(window.RTTP_I18N && window.RTTP_I18N.isEn && window.RTTP_I18N.isEn()); };

  var dom = {
    tabs: Array.prototype.slice.call(document.querySelectorAll('.type-tab')),
    valueLabel: $('valueLabel'),
    valueInput: $('valueInput'),
    valueHint: $('valueHint'),
    barcodeSizeRow: $('barcodeSizeRow'),
    widthField: $('widthField'),
    widthLabel: $('widthLabel'),
    widthRange: $('widthRange'),
    widthVal: $('widthVal'),
    heightField: $('heightField'),
    heightRange: $('heightRange'),
    heightVal: $('heightVal'),
    qrSizeField: $('qrSizeField'),
    qrSizeRange: $('qrSizeRange'),
    qrSizeVal: $('qrSizeVal'),
    qrOptionField: $('qrOptionField'),
    qrEcl: $('qrEcl'),
    qrEclNote: $('qrEclNote'),
    marginLabel: $('marginLabel'),
    marginRange: $('marginRange'),
    marginVal: $('marginVal'),
    marginUnit: $('marginUnit'),
    showTextField: $('showTextField'),
    showText: $('showText'),
    fgColor: $('fgColor'),
    bgColor: $('bgColor'),
    swapColors: $('swapColors'),
    errorMsg: $('errorMsg'),
    previewStage: $('previewStage'),
    previewMeta: $('previewMeta'),
    downloadPng: $('downloadPng'),
    downloadSvg: $('downloadSvg'),
    toolCard: $('toolCard'),
    modeTabs: Array.prototype.slice.call(document.querySelectorAll('.mode-tab')),
    valueField: $('valueField'),
    batchField: $('batchField'),
    singlePreview: $('singlePreview'),
    batchPreview: $('batchPreview'),
    batchInput: $('batchInput'),
    batchCount: $('batchCount'),
    batchHint: $('batchHint'),
    fillSample: $('fillSample'),
    clearBatch: $('clearBatch'),
    generateBatch: $('generateBatch'),
    batchSummary: $('batchSummary'),
    batchErrorMsg: $('batchErrorMsg'),
    batchGrid: $('batchGrid'),
    downloadZip: $('downloadZip'),
    printBatch: $('printBatch'),
    batchPrintHead: $('batchPrintHead'),
    openBatchGuide: $('openBatchGuide')
  };

  // 종류별 기본 설정·문구·예시값
  var TYPES = {
    code128: {
      label: '바코드 내용',
      hint: '영문·숫자·기호를 자유롭게 입력하세요. 예: SKU-2026-001',
      placeholder: 'SKU-2026-001',
      widthLabel: '막대 두께',
      marginLabel: '여백',
      marginMax: 40,
      marginDefault: 10,
      sample: 'SKU-2026-001',
      widthDefault: 2,
      heightDefault: 100,
      showTextDefault: true
    },
    ean13: {
      label: '상품 바코드 숫자 (12자리 또는 13자리)',
      hint: '숫자만 입력하세요. 12자리를 입력하면 13번째 체크 디지트를 자동으로 계산합니다. 예: 880123456789',
      placeholder: '880123456789',
      widthLabel: '막대 두께',
      marginLabel: '여백',
      marginMax: 40,
      marginDefault: 10,
      sample: '880123456789',
      widthDefault: 2,
      heightDefault: 100,
      showTextDefault: true
    },
    ean8: {
      label: 'EAN-8 숫자 (7자리 또는 8자리)',
      hint: '숫자만 입력하세요. 7자리를 입력하면 8번째 체크 디지트를 자동으로 계산합니다. 예: 1234567',
      placeholder: '1234567',
      widthLabel: '막대 두께',
      marginLabel: '여백',
      marginMax: 40,
      marginDefault: 10,
      sample: '1234567',
      widthDefault: 2,
      heightDefault: 100,
      showTextDefault: true
    },
    qr: {
      label: 'QR코드에 담을 내용 (URL·텍스트)',
      hint: '웹사이트 주소, 한글 문장, 연락처 등 무엇이든 좋습니다. 내용이 짧을수록 촘촘하지 않아 잘 읽힙니다.',
      placeholder: 'https://example.com',
      widthLabel: 'QR 모듈 크기',
      marginLabel: '여백(모듈)',
      marginMax: 8,
      marginDefault: 4,
      sample: 'https://example.com',
      widthDefault: 6,
      heightDefault: 100,
      showTextDefault: false
    }
  };

  var state = {
    type: 'code128',
    mode: 'single',
    values: {
      code128: TYPES.code128.sample,
      ean13: TYPES.ean13.sample,
      ean8: TYPES.ean8.sample,
      qr: TYPES.qr.sample
    },
    svgString: '',
    width: 0,
    height: 0,
    fileNameBase: 'barcode',
    batch: {
      generated: false,
      items: [],
      truncated: 0,
      zipping: false
    }
  };

  /* ── 일괄 생성 설정 ── */
  var MAX_BATCH = 100;
  var TYPE_NAMES = { code128: 'Code128', ean13: 'EAN-13', ean8: 'EAN-8', qr: 'QR코드' };
  var BATCH_PLACEHOLDERS = {
    code128: '무선 마우스, SKU-2026-001\n기계식 키보드, SKU-2026-002\nSKU-2026-003',
    ean13: '유기농 녹차 100입, 880123456789\n제주 감귤 주스, 880123456790',
    ean8: '미니 초콜릿, 1234567\n딸기 우유 200ml, 1234568',
    qr: '매장 메뉴, https://example.com/menu\n리뷰 작성, https://example.com/review'
  };
  var BATCH_PLACEHOLDERS_EN = {
    code128: 'Wireless Mouse, SKU-2026-001\nMechanical Keyboard, SKU-2026-002\nSKU-2026-003',
    ean13: 'Organic Green Tea 100 bags, 880123456789\nJeju Tangerine Juice, 880123456790',
    ean8: 'Mini Chocolate, 1234567\nStrawberry Milk 200ml, 1234568',
    qr: 'Store Menu, https://example.com/menu\nLeave a Review, https://example.com/review'
  };
  var BATCH_SAMPLES_EN = {
    code128: [
      'Wireless Mouse, SKU-2026-001',
      'Mechanical Keyboard, SKU-2026-002',
      'USB-C Cable, SKU-2026-003',
      'Laptop Stand, SKU-2026-004',
      'USB-C Charger, SKU-2026-005'
    ].join('\n'),
    ean13: [
      'Organic Green Tea 100 bags, 880123456789',
      'Jeju Tangerine Juice, 880123456790',
      'Sesame Oil 300ml, 880123456791',
      'Organic Brown Rice 2kg, 880123456792',
      'Perilla Oil 250ml, 880123456793'
    ].join('\n'),
    ean8: [
      'Mini Chocolate, 1234567',
      'Strawberry Milk 200ml, 1234568',
      'Banana Milk 200ml, 1234569',
      'Plain Yogurt, 1234570',
      'Apple Juice 190ml, 1234571'
    ].join('\n'),
    qr: [
      'Store Menu, https://example.com/menu',
      'Leave a Review, https://example.com/review',
      'Wi-Fi Info, https://example.com/wifi',
      'Event Page, https://example.com/event',
      'Contact Us, https://example.com/contact'
    ].join('\n')
  };
  var BATCH_SAMPLES = {
    code128: [
      '무선 마우스, SKU-2026-001',
      '기계식 키보드, SKU-2026-002',
      'USB-C 케이블, SKU-2026-003',
      '노트북 거치대, SKU-2026-004',
      'C타입 충전기, SKU-2026-005'
    ].join('\n'),
    ean13: [
      '유기농 녹차 100입, 880123456789',
      '제주 감귤 주스, 880123456790',
      '국산 참기름 300ml, 880123456791',
      '유기농 현미 2kg, 880123456792',
      '들기름 250ml, 880123456793'
    ].join('\n'),
    ean8: [
      '미니 초콜릿, 1234567',
      '딸기 우유 200ml, 1234568',
      '바나나 우유 200ml, 1234569',
      '플레인 요거트, 1234570',
      '사과 주스 190ml, 1234571'
    ].join('\n'),
    qr: [
      '매장 메뉴, https://example.com/menu',
      '리뷰 작성, https://example.com/review',
      '와이파이 안내, https://example.com/wifi',
      '이벤트 페이지, https://example.com/event',
      '고객 문의, https://example.com/contact'
    ].join('\n')
  };

  /* ── 체크 디지트 ── */
  function eanCheckDigit(dataDigits) {
    var sum = 0;
    var rev = dataDigits.split('').reverse();
    for (var i = 0; i < rev.length; i++) {
      sum += (parseInt(rev[i], 10) || 0) * (i % 2 === 0 ? 3 : 1);
    }
    return (10 - (sum % 10)) % 10;
  }

  function normalizeEan(raw, totalLen) {
    var name = totalLen === 13 ? 'EAN-13' : 'EAN-8';
    var dataLen = totalLen - 1;
    var digits = raw.replace(/[\s-]/g, '');
    if (!digits) return { error: t('바코드 숫자를 입력해 주세요.') };
    if (!/^[0-9]+$/.test(digits)) return { error: t('{name}은(는) 숫자만 입력할 수 있습니다.', { name: name }) };
    if (digits.length === dataLen) {
      var cd = eanCheckDigit(digits);
      return { value: digits + cd, autoCheck: cd };
    }
    if (digits.length === totalLen) {
      var expect = eanCheckDigit(digits.slice(0, dataLen));
      if (parseInt(digits.charAt(dataLen), 10) !== expect) {
        return { error: t('체크 디지트가 올바르지 않습니다. {total}번째 숫자는 {expect}이어야 합니다. ({name}은 {data}자리만 입력하면 자동으로 계산됩니다.)', { total: totalLen, expect: expect, name: name, data: dataLen }) };
      }
      return { value: digits };
    }
    return { error: t('{name}은 {data}자리(체크 디지트 자동 계산) 또는 {total}자리를 입력해 주세요. (현재 {cur}자리)', { name: name, data: dataLen, total: totalLen, cur: digits.length }) };
  }

  /* ── SVG 생성: 바코드 ── */
  function buildBarcodeSvg(type, raw) {
    var format, value, autoCheck = null;
    if (type === 'code128') {
      if (!raw) return { error: t('바코드 내용을 입력해 주세요.') };
      if (!/^[\x20-\x7E]+$/.test(raw)) {
        return { error: t('Code128은 영문·숫자·기호(ASCII)만 지원합니다. 한글은 QR코드를 이용해 주세요.') };
      }
      format = 'CODE128';
      value = raw;
    } else if (type === 'ean13') {
      var n13 = normalizeEan(raw, 13);
      if (n13.error) return n13;
      format = 'EAN13';
      value = n13.value;
      autoCheck = n13.autoCheck;
    } else {
      var n8 = normalizeEan(raw, 8);
      if (n8.error) return n8;
      format = 'EAN8';
      value = n8.value;
      autoCheck = n8.autoCheck;
    }

    var width = parseFloat(dom.widthRange.value);
    var height = parseFloat(dom.heightRange.value);
    var margin = parseFloat(dom.marginRange.value);
    var showText = dom.showText.checked;
    var fg = dom.fgColor.value;
    var bg = dom.bgColor.value;

    var svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    var ok = false;
    try {
      JsBarcode(svgEl, value, {
        format: format,
        width: width,
        height: height,
        margin: margin,
        displayValue: showText,
        fontSize: Math.max(12, Math.round(height * 0.18)),
        textMargin: 3,
        font: 'Arial, Helvetica, sans-serif',
        textAlign: 'center',
        textPosition: 'bottom',
        lineColor: fg,
        background: bg,
        valid: function (isValid) { ok = isValid !== false; return isValid !== false; }
      });
    } catch (e) {
      return { error: t('이 값으로는 바코드를 만들 수 없습니다. 입력값을 확인해 주세요.') };
    }
    if (!ok) return { error: t('입력값이 해당 바코드 규격에 맞지 않습니다.') };

    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    var str = new XMLSerializer().serializeToString(svgEl);
    var w = parseFloat(svgEl.getAttribute('width')) || 0;
    var h = parseFloat(svgEl.getAttribute('height')) || 0;

    var notes = [];
    if (autoCheck !== null) notes.push(t('체크 디지트 {n} 자동 계산', { n: autoCheck }));
    if (type === 'code128') notes.push(t('{n}자', { n: value.length }));

    return { svg: str, width: w, height: h, value: value, notes: notes };
  }

  /* ── SVG 생성: QR ── */
  function escapeXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildQrSvg(raw) {
    if (!raw) return { error: t('QR코드에 담을 내용을 입력해 주세요.') };
    var ecl = dom.qrEcl.value;
    var cell = parseInt(dom.qrSizeRange.value, 10);
    var marginModules = parseInt(dom.marginRange.value, 10);
    var fg = dom.fgColor.value;
    var bg = dom.bgColor.value;

    var qr;
    try {
      qr = qrcode(0, ecl);
      qr.addData(raw, 'Byte');
      qr.make();
    } catch (e) {
      return { error: t('내용이 너무 길어 QR코드로 만들 수 없습니다. 내용을 줄이거나 오류 정정 레벨을 낮춰 보세요.') };
    }

    var count = qr.getModuleCount();
    var total = count + marginModules * 2;
    var sizePx = total * cell;
    var parts = [];
    parts.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + sizePx + '" height="' + sizePx + '" viewBox="0 0 ' + sizePx + ' ' + sizePx + '" shape-rendering="crispEdges" role="img" aria-label="' + escapeXml(t('QR 코드')) + '">');
    parts.push('<rect width="' + sizePx + '" height="' + sizePx + '" fill="' + bg + '"/>');
    var d = '';
    for (var r = 0; r < count; r++) {
      var c = 0;
      while (c < count) {
        if (qr.isDark(r, c)) {
          var start = c;
          while (c < count && qr.isDark(r, c)) c++;
          var x = (start + marginModules) * cell;
          var y = (r + marginModules) * cell;
          var runW = (c - start) * cell;
          d += 'M' + x + ' ' + y + 'h' + runW + 'v' + cell + 'h-' + runW + 'z';
        } else {
          c++;
        }
      }
    }
    parts.push('<path d="' + d + '" fill="' + fg + '"/>');
    parts.push('</svg>');

    return {
      svg: parts.join(''),
      width: sizePx,
      height: sizePx,
      value: raw,
      notes: [t('모듈 {a}×{b}', { a: count, b: count }), t('오류 정정 {e}', { e: ecl })]
    };
  }

  /* ── 미리보기 렌더 ── */
  function showError(message) {
    dom.errorMsg.textContent = message;
    dom.errorMsg.hidden = false;
  }

  function clearError() {
    dom.errorMsg.hidden = true;
    dom.errorMsg.textContent = '';
  }

  function setEmpty(message) {
    dom.previewStage.innerHTML = '<p class="preview-empty">' + escapeXml(message) + '</p>';
    dom.previewMeta.textContent = t('값을 입력하면 실시간으로 코드가 생성됩니다.');
    dom.downloadPng.disabled = true;
    dom.downloadSvg.disabled = true;
    state.svgString = '';
  }

  function updateMetaInfo() {
    dom.widthVal.textContent = dom.widthRange.value;
    dom.heightVal.textContent = dom.heightRange.value;
    dom.qrSizeVal.textContent = dom.qrSizeRange.value;
    dom.marginVal.textContent = dom.marginRange.value;

    var ecl = dom.qrEcl.value;
    var eclText = { L: 'L · 약 7% 복원', M: 'M · 기본', Q: 'Q · 약 25% 복원', H: 'H · 약 30% 복원' };
    dom.qrEclNote.textContent = eclText[ecl] ? t(eclText[ecl]) : ecl;
  }

  function render() {
    updateMetaInfo();
    if (state.mode !== 'single') return;
    clearError();

    var type = state.type;
    var raw = dom.valueInput.value.trim();

    if (!raw) {
      setEmpty(type === 'qr' ? t('QR코드에 담을 내용을 입력하세요.') : t('바코드 내용을 입력하세요.'));
      return;
    }

    var result = type === 'qr' ? buildQrSvg(raw) : buildBarcodeSvg(type, raw);
    if (result.error) {
      showError(result.error);
      setEmpty(t('입력값을 확인해 주세요.'));
      return;
    }

    state.svgString = result.svg;
    state.width = result.width;
    state.height = result.height;
    dom.previewStage.innerHTML = result.svg;
    dom.downloadPng.disabled = false;
    dom.downloadSvg.disabled = false;

    var typeName = { code128: 'Code128', ean13: 'EAN-13', ean8: 'EAN-8', qr: t('QR코드') }[type];
    var meta = [typeName];
    meta = meta.concat(result.notes || []);
    meta.push(Math.round(result.width) + ' × ' + Math.round(result.height) + ' px');
    dom.previewMeta.textContent = meta.join(' · ');

    var safe = (type === 'qr' ? 'qr-code' : type + '-' + result.value.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 24));
    state.fileNameBase = safe || type;
  }

  /* ── 종류 전환 ── */
  function switchType(type) {
    if (!TYPES[type]) return;
    state.type = type;
    var cfg = TYPES[type];

    dom.tabs.forEach(function (tab) {
      var selected = tab.getAttribute('data-type') === type;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    });

    dom.valueLabel.textContent = t(cfg.label);
    dom.valueHint.textContent = t(cfg.hint);
    dom.valueInput.placeholder = cfg.placeholder;
    dom.valueInput.value = state.values[type];

    dom.widthLabel.textContent = t(cfg.widthLabel);
    dom.widthRange.min = type === 'qr' ? 2 : 1;
    dom.widthRange.max = type === 'qr' ? 12 : 4;
    dom.widthRange.step = type === 'qr' ? 1 : 0.5;
    dom.widthRange.value = cfg.widthDefault;

    dom.heightRange.value = cfg.heightDefault;

    dom.marginLabel.firstChild.nodeValue = t(cfg.marginLabel) + ' ';
    dom.marginUnit.textContent = type === 'qr' ? ' ' + t('모듈') : 'px';
    dom.marginRange.max = cfg.marginMax;
    dom.marginRange.value = cfg.marginDefault;

    dom.showText.checked = cfg.showTextDefault;

    var isQr = type === 'qr';
    dom.widthField.hidden = isQr;
    dom.heightField.hidden = isQr;
    dom.qrSizeField.hidden = !isQr;
    dom.qrOptionField.hidden = !isQr;
    dom.showTextField.hidden = isQr;

    render();
    if (state.mode === 'batch') {
      updateBatchTypeInfo();
      scheduleBatchRender();
    }
  }

  /* ── 다운로드 ── */
  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function svgToPngBlob(svgString, w, h, scale, bg) {
    return new Promise(function (resolve, reject) {
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = bg || '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      var svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(svgBlob);
      var img = new Image();
      img.onload = function () {
        try {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error(t('PNG 변환에 실패했습니다.')));
          }, 'image/png');
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error(t('PNG 변환에 실패했습니다.')));
      };
      img.src = url;
    });
  }

  function downloadPng() {
    if (!state.svgString) return;
    var btn = dom.downloadPng;
    var originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = t('저장 중…');
    clearError();
    svgToPngBlob(state.svgString, state.width, state.height, 4, dom.bgColor.value)
      .then(function (blob) {
        downloadBlob(blob, state.fileNameBase + '.png');
      })
      .catch(function (err) {
        showError(err && err.message ? err.message : t('PNG 저장 중 오류가 발생했습니다.'));
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = originalText;
      });
  }

  function downloadSvg() {
    if (!state.svgString) return;
    var content = '<?xml version="1.0" encoding="UTF-8"?>\n' + state.svgString;
    var blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, state.fileNameBase + '.svg');
  }

  /* ── 일괄 생성: 입력 파싱·상태 ── */
  function padNum(n, len) {
    var s = String(n);
    while (s.length < len) s = '0' + s;
    return s;
  }

  function getBatchLines() {
    return dom.batchInput.value.split(/\r?\n/).map(function (line) {
      return line.trim();
    }).filter(function (line) { return line.length > 0; });
  }

  function parseBatchLine(line) {
    var label = '';
    var value = line;
    if (line.indexOf('\t') !== -1) {
      var cells = line.split('\t').map(function (c) { return c.trim(); }).filter(function (c) { return c.length > 0; });
      if (cells.length >= 2) {
        label = cells[0];
        value = cells[1];
      } else if (cells.length === 1) {
        value = cells[0];
      }
    } else {
      var comma = line.indexOf(',');
      if (comma > 0) {
        var left = line.slice(0, comma).trim();
        var right = line.slice(comma + 1).trim();
        if (left && right) {
          label = left;
          value = right;
        }
      }
    }
    return { label: label, value: value };
  }

  function updateBatchCount() {
    var n = getBatchLines().length;
    dom.batchCount.textContent = n + ' / ' + MAX_BATCH;
    dom.batchCount.classList.toggle('over', n > MAX_BATCH);
  }

  function updateBatchTypeInfo() {
    dom.batchInput.placeholder = (isEn() ? BATCH_PLACEHOLDERS_EN : BATCH_PLACEHOLDERS)[state.type] || '';
  }

  function showBatchError(message) {
    dom.batchErrorMsg.textContent = message;
    dom.batchErrorMsg.hidden = false;
  }

  function clearBatchError() {
    dom.batchErrorMsg.hidden = true;
    dom.batchErrorMsg.textContent = '';
  }

  function showBatchEmptyState(message) {
    state.batch.generated = false;
    state.batch.items = [];
    state.batch.truncated = 0;
    dom.batchSummary.innerHTML = message || t('아직 생성된 카드가 없습니다. 왼쪽에 코드를 입력하고 <strong>일괄 생성</strong>을 눌러 주세요.');
    dom.batchGrid.innerHTML = '<p class="preview-empty batch-empty">' + t('한 줄에 하나씩 입력하고 <strong>일괄 생성</strong>을 누르면 여기에 카드가 표시됩니다.') + '</p>';
    dom.downloadZip.disabled = true;
    dom.printBatch.disabled = true;
    dom.batchPrintHead.textContent = t('바코드랩 일괄 라벨');
    clearBatchError();
  }

  /* ── 일괄 생성: 카드 렌더 ── */
  function generateBatch() {
    clearBatchError();
    var lines = getBatchLines();
    if (!lines.length) {
      showBatchEmptyState(t('입력된 코드가 없습니다. 왼쪽에 한 줄 이상 입력해 주세요.'));
      return;
    }
    var truncated = Math.max(0, lines.length - MAX_BATCH);
    var used = lines.slice(0, MAX_BATCH);
    var items = used.map(function (line, i) {
      var parsed = parseBatchLine(line);
      var result = state.type === 'qr' ? buildQrSvg(parsed.value) : buildBarcodeSvg(state.type, parsed.value);
      return {
        index: i,
        line: line,
        label: parsed.label,
        value: parsed.value,
        result: result,
        error: result.error || ''
      };
    });
    state.batch.generated = true;
    state.batch.items = items;
    state.batch.truncated = truncated;
    renderBatchGrid();
  }

  function renderBatchGrid() {
    var items = state.batch.items;
    var validCount = 0;
    for (var i = 0; i < items.length; i++) {
      if (!items[i].error) validCount++;
    }
    var errorCount = items.length - validCount;

    var summary = t('<strong>총 {n}개</strong> · <span class="sum-ok">정상 {ok}개</span>', { n: items.length, ok: validCount });
    if (errorCount) summary += ' · ' + t('<span class="sum-err">오류 {err}개</span>', { err: errorCount });
    if (state.batch.truncated) summary += ' · ' + t('<span class="sum-err">최대 {max}개 초과 {n}개 제외</span>', { max: MAX_BATCH, n: state.batch.truncated });
    dom.batchSummary.innerHTML = summary;

    var html = '';
    for (var j = 0; j < items.length; j++) {
      var it = items[j];
      var num = padNum(j + 1, 3);
      var label = it.label ? escapeXml(it.label) : '';
      var valText = escapeXml(it.value);
      var head = '<div class="batch-card-head"><span class="batch-card-num">#' + num + '</span>' +
        (label ? '<span class="batch-card-label" title="' + label + '">' + label + '</span>' : '') +
        '</div>';
      if (it.error) {
        html += '<article class="batch-card is-error" data-idx="' + j + '">' + head +
          '<div class="batch-card-error-msg">⚠ ' + escapeXml(it.error) + '</div>' +
          '<div class="batch-card-foot"><span class="batch-card-value" title="' + valText + '">' + (valText || escapeXml(t('(빈 값)'))) + '</span></div>' +
          '</article>';
      } else {
        html += '<article class="batch-card" data-idx="' + j + '">' + head +
          '<div class="batch-card-stage">' + it.result.svg + '</div>' +
          '<div class="batch-card-foot"><span class="batch-card-value" title="' + valText + '">' + valText + '</span>' +
          '<button type="button" class="btn ghost batch-card-png" data-idx="' + j + '" aria-label="' + escapeXml(t('{num}번 코드 PNG 다운로드', { num: num })) + '">⬇ PNG</button></div>' +
          '</article>';
      }
    }
    dom.batchGrid.innerHTML = html;

    dom.downloadZip.disabled = validCount === 0;
    dom.printBatch.disabled = validCount === 0;
    dom.batchPrintHead.textContent = t('바코드랩 일괄 라벨 · {type} · {n}개', { type: state.type === 'qr' ? t('QR코드') : TYPE_NAMES[state.type], n: validCount });
  }

  function batchFileBase(it, idx) {
    var v = (it.result && it.result.value) ? it.result.value : it.value;
    var safe = String(v || '').replace(/[^A-Za-z0-9_-]/g, '');
    if (safe.length > 28) safe = safe.slice(0, 28);
    return padNum(idx + 1, 3) + '_' + state.type + (safe ? '_' + safe : '');
  }

  function downloadCardPng(btn) {
    var idx = parseInt(btn.getAttribute('data-idx'), 10);
    var it = state.batch.items[idx];
    if (!it || it.error || btn.disabled) return;
    var original = btn.textContent;
    btn.disabled = true;
    btn.textContent = '…';
    clearBatchError();
    var r = it.result;
    svgToPngBlob(r.svg, r.width, r.height, 4, dom.bgColor.value)
      .then(function (blob) {
        downloadBlob(blob, batchFileBase(it, idx) + '.png');
      })
      .catch(function (err) {
        showBatchError(err && err.message ? err.message : t('PNG 저장 중 오류가 발생했습니다.'));
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = original;
      });
  }

  /* ── 일괄 생성: 순수 JS ZIP(비압축 store) 빌더 ── */
  function crc32(buf) {
    if (!crc32.table) {
      crc32.table = new Uint32Array(256);
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        crc32.table[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < buf.length; i++) crc = crc32.table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function makeZipBlob(files) {
    var enc = new TextEncoder();
    var now = new Date();
    var time = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
    var date = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
    var parts = [];
    var central = [];
    var offset = 0;
    var cdSize = 0;

    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var crc = crc32(f.data);
      var len = f.data.length;

      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true);
      lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true);
      lh.setUint16(8, 0, true);
      lh.setUint16(10, time, true);
      lh.setUint16(12, date, true);
      lh.setUint32(14, crc, true);
      lh.setUint32(18, len, true);
      lh.setUint32(22, len, true);
      lh.setUint16(26, name.length, true);
      lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, f.data);

      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true);
      ch.setUint16(4, 20, true);
      ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true);
      ch.setUint16(12, time, true);
      ch.setUint16(14, date, true);
      ch.setUint32(16, crc, true);
      ch.setUint32(20, len, true);
      ch.setUint32(24, len, true);
      ch.setUint16(28, name.length, true);
      ch.setUint16(30, 0, true);
      ch.setUint16(32, 0, true);
      ch.setUint16(34, 0, true);
      ch.setUint16(36, 0, true);
      ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      cdSize += 46 + name.length;
      offset += 30 + name.length + len;
    });

    var eocd = new DataView(new ArrayBuffer(22));
    eocd.setUint32(0, 0x06054b50, true);
    eocd.setUint16(4, 0, true);
    eocd.setUint16(6, 0, true);
    eocd.setUint16(8, files.length, true);
    eocd.setUint16(10, files.length, true);
    eocd.setUint32(12, cdSize, true);
    eocd.setUint32(16, offset, true);
    eocd.setUint16(20, 0, true);

    return new Blob(parts.concat(central, [new Uint8Array(eocd.buffer)]), { type: 'application/zip' });
  }

  function downloadZip() {
    var valid = state.batch.items.filter(function (it) { return !it.error; });
    if (!valid.length || state.batch.zipping) return;
    var btn = dom.downloadZip;
    var original = btn.textContent;
    state.batch.zipping = true;
    btn.disabled = true;
    clearBatchError();

    var files = [];
    var i = 0;
    function next() {
      if (i >= valid.length) {
        try {
          var blob = makeZipBlob(files);
          downloadBlob(blob, 'barcodelab-' + state.type + '-' + files.length + 'items.zip');
        } catch (e) {
          showBatchError(t('ZIP 파일 생성 중 오류가 발생했습니다.'));
        }
        state.batch.zipping = false;
        btn.disabled = false;
        btn.textContent = original;
        return;
      }
      var it = valid[i];
      btn.textContent = t('ZIP 생성 중… ({i}/{n})', { i: i + 1, n: valid.length });
      var r = it.result;
      svgToPngBlob(r.svg, r.width, r.height, 4, dom.bgColor.value)
        .then(function (b) { return b.arrayBuffer(); })
        .then(function (buf) {
          files.push({ name: batchFileBase(it, it.index) + '.png', data: new Uint8Array(buf) });
          i++;
          next();
        })
        .catch(function (err) {
          state.batch.zipping = false;
          btn.disabled = false;
          btn.textContent = original;
          showBatchError(err && err.message ? err.message : t('ZIP 생성 중 오류가 발생했습니다.'));
        });
    }
    next();
  }

  /* ── 모드 전환 ── */
  var batchTimer = null;

  function scheduleBatchRender() {
    if (state.mode !== 'batch' || !state.batch.generated) return;
    clearTimeout(batchTimer);
    batchTimer = setTimeout(function () {
      if (state.mode === 'batch' && state.batch.generated) generateBatch();
    }, 160);
  }

  function setMode(mode) {
    state.mode = mode === 'batch' ? 'batch' : 'single';
    var isBatch = state.mode === 'batch';
    dom.modeTabs.forEach(function (tab) {
      tab.setAttribute('aria-selected', tab.getAttribute('data-mode') === state.mode ? 'true' : 'false');
    });
    document.body.classList.toggle('mode-batch', isBatch);
    dom.toolCard.classList.toggle('batch-mode', isBatch);
    dom.valueField.hidden = isBatch;
    dom.batchField.hidden = !isBatch;
    dom.singlePreview.hidden = isBatch;
    dom.batchPreview.hidden = !isBatch;
    if (isBatch) {
      updateBatchTypeInfo();
      updateBatchCount();
      if (state.batch.generated) renderBatchGrid();
    } else {
      render();
    }
  }

  /* ── 이벤트 연결 ── */
  dom.tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      switchType(tab.getAttribute('data-type'));
    });
  });

  dom.valueInput.addEventListener('input', function () {
    state.values[state.type] = dom.valueInput.value;
    render();
  });

  function handleSettingChange() {
    render();
    scheduleBatchRender();
  }

  [dom.widthRange, dom.heightRange, dom.qrSizeRange, dom.marginRange, dom.qrEcl].forEach(function (el) {
    el.addEventListener('input', handleSettingChange);
  });
  dom.showText.addEventListener('change', handleSettingChange);
  dom.fgColor.addEventListener('input', handleSettingChange);
  dom.bgColor.addEventListener('input', handleSettingChange);

  dom.swapColors.addEventListener('click', function () {
    var fg = dom.fgColor.value;
    dom.fgColor.value = dom.bgColor.value;
    dom.bgColor.value = fg;
    handleSettingChange();
  });

  dom.downloadPng.addEventListener('click', downloadPng);
  dom.downloadSvg.addEventListener('click', downloadSvg);

  dom.modeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setMode(tab.getAttribute('data-mode'));
    });
  });

  dom.batchInput.addEventListener('input', updateBatchCount);
  dom.batchInput.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      generateBatch();
    }
  });
  dom.fillSample.addEventListener('click', function () {
    dom.batchInput.value = (isEn() ? BATCH_SAMPLES_EN : BATCH_SAMPLES)[state.type] || '';
    updateBatchCount();
    generateBatch();
  });
  dom.clearBatch.addEventListener('click', function () {
    dom.batchInput.value = '';
    updateBatchCount();
    showBatchEmptyState();
    dom.batchInput.focus();
  });
  dom.generateBatch.addEventListener('click', generateBatch);
  dom.downloadZip.addEventListener('click', downloadZip);
  dom.printBatch.addEventListener('click', function () { window.print(); });
  dom.batchGrid.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.batch-card-png') : null;
    if (btn) downloadCardPng(btn);
  });
  dom.openBatchGuide.addEventListener('click', function () {
    setMode('batch');
    var tool = document.getElementById('tool');
    if (tool && tool.scrollIntoView) tool.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { if (dom.batchInput && dom.batchInput.focus) dom.batchInput.focus(); }, 350);
  });

  /* ── 언어 전환 ── */
  document.addEventListener('rttp:langchange', function () {
    updateBatchTypeInfo();
    render();
    updateBatchCount();
    if (state.batch.generated) renderBatchGrid();
  });

  /* ── 시작 ── */
  setMode('single');
  switchType('code128');
})();
