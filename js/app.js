/* 바코드랩 — 바코드·QR코드 생성 로직 (100% 브라우저 로컬 처리) */
(function () {
  'use strict';

  // qrcode-generator: 한글(UTF-8) 지원을 위해 인코더 교체
  if (typeof qrcode === 'function' && qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  }

  var $ = function (id) { return document.getElementById(id); };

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
    downloadSvg: $('downloadSvg')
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
    values: {
      code128: TYPES.code128.sample,
      ean13: TYPES.ean13.sample,
      ean8: TYPES.ean8.sample,
      qr: TYPES.qr.sample
    },
    svgString: '',
    width: 0,
    height: 0,
    fileNameBase: 'barcode'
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
    if (!digits) return { error: '바코드 숫자를 입력해 주세요.' };
    if (!/^[0-9]+$/.test(digits)) return { error: name + '은(는) 숫자만 입력할 수 있습니다.' };
    if (digits.length === dataLen) {
      var cd = eanCheckDigit(digits);
      return { value: digits + cd, autoCheck: cd };
    }
    if (digits.length === totalLen) {
      var expect = eanCheckDigit(digits.slice(0, dataLen));
      if (parseInt(digits.charAt(dataLen), 10) !== expect) {
        return { error: '체크 디지트가 올바르지 않습니다. ' + totalLen + '번째 숫자는 ' + expect + '이어야 합니다. (' + name + '은 ' + dataLen + '자리만 입력하면 자동으로 계산됩니다.)' };
      }
      return { value: digits };
    }
    return { error: name + '은 ' + dataLen + '자리(체크 디지트 자동 계산) 또는 ' + totalLen + '자리를 입력해 주세요. (현재 ' + digits.length + '자리)' };
  }

  /* ── SVG 생성: 바코드 ── */
  function buildBarcodeSvg(type, raw) {
    var format, value, autoCheck = null;
    if (type === 'code128') {
      if (!raw) return { error: '바코드 내용을 입력해 주세요.' };
      if (!/^[\x20-\x7E]+$/.test(raw)) {
        return { error: 'Code128은 영문·숫자·기호(ASCII)만 지원합니다. 한글은 QR코드를 이용해 주세요.' };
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
      return { error: '이 값으로는 바코드를 만들 수 없습니다. 입력값을 확인해 주세요.' };
    }
    if (!ok) return { error: '입력값이 해당 바코드 규격에 맞지 않습니다.' };

    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    var str = new XMLSerializer().serializeToString(svgEl);
    var w = parseFloat(svgEl.getAttribute('width')) || 0;
    var h = parseFloat(svgEl.getAttribute('height')) || 0;

    var notes = [];
    if (autoCheck !== null) notes.push('체크 디지트 ' + autoCheck + ' 자동 계산');
    if (type === 'code128') notes.push(value.length + '자');

    return { svg: str, width: w, height: h, value: value, notes: notes };
  }

  /* ── SVG 생성: QR ── */
  function escapeXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildQrSvg(raw) {
    if (!raw) return { error: 'QR코드에 담을 내용을 입력해 주세요.' };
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
      return { error: '내용이 너무 길어 QR코드로 만들 수 없습니다. 내용을 줄이거나 오류 정정 레벨을 낮춰 보세요.' };
    }

    var count = qr.getModuleCount();
    var total = count + marginModules * 2;
    var sizePx = total * cell;
    var parts = [];
    parts.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + sizePx + '" height="' + sizePx + '" viewBox="0 0 ' + sizePx + ' ' + sizePx + '" shape-rendering="crispEdges" role="img" aria-label="QR 코드">');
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
      notes: ['모듈 ' + count + '×' + count, '오류 정정 ' + ecl]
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
    dom.previewMeta.textContent = '값을 입력하면 실시간으로 코드가 생성됩니다.';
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
    dom.qrEclNote.textContent = eclText[ecl] || ecl;
  }

  function render() {
    updateMetaInfo();
    clearError();

    var type = state.type;
    var raw = dom.valueInput.value.trim();

    if (!raw) {
      setEmpty(type === 'qr' ? 'QR코드에 담을 내용을 입력하세요.' : '바코드 내용을 입력하세요.');
      return;
    }

    var result = type === 'qr' ? buildQrSvg(raw) : buildBarcodeSvg(type, raw);
    if (result.error) {
      showError(result.error);
      setEmpty('입력값을 확인해 주세요.');
      return;
    }

    state.svgString = result.svg;
    state.width = result.width;
    state.height = result.height;
    dom.previewStage.innerHTML = result.svg;
    dom.downloadPng.disabled = false;
    dom.downloadSvg.disabled = false;

    var typeName = { code128: 'Code128', ean13: 'EAN-13', ean8: 'EAN-8', qr: 'QR코드' }[type];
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

    dom.valueLabel.textContent = cfg.label;
    dom.valueHint.textContent = cfg.hint;
    dom.valueInput.placeholder = cfg.placeholder;
    dom.valueInput.value = state.values[type];

    dom.widthLabel.textContent = cfg.widthLabel;
    dom.widthRange.min = type === 'qr' ? 2 : 1;
    dom.widthRange.max = type === 'qr' ? 12 : 4;
    dom.widthRange.step = type === 'qr' ? 1 : 0.5;
    dom.widthRange.value = cfg.widthDefault;

    dom.heightRange.value = cfg.heightDefault;

    dom.marginLabel.firstChild.nodeValue = cfg.marginLabel + ' ';
    dom.marginUnit.textContent = type === 'qr' ? ' 모듈' : 'px';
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
            else reject(new Error('PNG 변환에 실패했습니다.'));
          }, 'image/png');
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('PNG 변환에 실패했습니다.'));
      };
      img.src = url;
    });
  }

  function downloadPng() {
    if (!state.svgString) return;
    var btn = dom.downloadPng;
    var originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = '저장 중…';
    clearError();
    svgToPngBlob(state.svgString, state.width, state.height, 4, dom.bgColor.value)
      .then(function (blob) {
        downloadBlob(blob, state.fileNameBase + '.png');
      })
      .catch(function (err) {
        showError(err && err.message ? err.message : 'PNG 저장 중 오류가 발생했습니다.');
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

  [dom.widthRange, dom.heightRange, dom.qrSizeRange, dom.marginRange, dom.qrEcl].forEach(function (el) {
    el.addEventListener('input', render);
  });
  dom.showText.addEventListener('change', render);
  dom.fgColor.addEventListener('input', render);
  dom.bgColor.addEventListener('input', render);

  dom.swapColors.addEventListener('click', function () {
    var fg = dom.fgColor.value;
    dom.fgColor.value = dom.bgColor.value;
    dom.bgColor.value = fg;
    render();
  });

  dom.downloadPng.addEventListener('click', downloadPng);
  dom.downloadSvg.addEventListener('click', downloadSvg);

  /* ── 시작 ── */
  switchType('code128');
})();
