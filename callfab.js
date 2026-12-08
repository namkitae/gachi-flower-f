/* 가치플라워 통화 플로팅 버튼: 첫 터치 = 상담 시간 안내, 두 번째 터치 = 전화 연결 */
(function () {
  if (window.__callfab) return;
  window.__callfab = 1;
  var OPEN_H = 8, CLOSE_H = 22, NUM = '070-7705-1310', TEL = 'tel:07077051310';
  var SHOP = 'https://shop4.flowerbiz.co.kr/gb/home?agencyid=sky2003x';
  var box = null, owner = null, timer = 0;

  function isMobile() {
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 900);
  }
  function kstNow() { var d = new Date(Date.now() + 9 * 3600000); return { h: d.getUTCHours(), m: d.getUTCMinutes() }; }
  function isOpen() { var t = kstNow(); return t.h >= OPEN_H && t.h < CLOSE_H; }
  function isFixed(el) {
    for (var n = el, i = 0; n && n !== document.body && i < 6; n = n.parentElement, i++) {
      var p = getComputedStyle(n).position;
      if (p === 'fixed' || p === 'sticky') return p === 'fixed';
    }
    return false;
  }
  function isFab(a) {
    if (!a || !isFixed(a)) return false;
    var r = a.getBoundingClientRect();
    if (!r.width) return false;
    return (r.left + r.width / 2) > window.innerWidth * 0.6 && r.top > window.innerHeight * 0.3;
  }
  function themeColor(a) {
    var c = getComputedStyle(a).backgroundColor;
    if (!c || c === 'transparent' || c.indexOf('rgba(0, 0, 0, 0)') === 0) {
      var m = document.querySelector('meta[name="theme-color"]');
      c = m ? m.content : '#c8102e';
    }
    return c;
  }
  function css() {
    if (document.getElementById('cfab-css')) return;
    var s = document.createElement('style');
    s.id = 'cfab-css';
    s.textContent = [
      '#cfab{position:fixed;z-index:2147483000;width:258px;max-width:calc(100vw - 96px);background:#fff;color:#222;border-radius:16px;',
      'box-shadow:0 10px 34px rgba(0,0,0,.22);padding:16px 16px 14px;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;',
      'text-align:left;opacity:0;transform:translateX(8px) scale(.96);transform-origin:right bottom;transition:opacity .18s,transform .18s;box-sizing:border-box}',
      '#cfab.on{opacity:1;transform:none}',
      '#cfab *{box-sizing:border-box;margin:0;letter-spacing:0}',
      '#cfab .cf-x{position:absolute;top:8px;right:8px;width:28px;height:28px;border:0;background:none;font-size:20px;line-height:28px;color:#999;cursor:pointer;padding:0}',
      '#cfab .cf-st{display:flex;align-items:center;gap:7px;font-weight:800;font-size:15px;padding-right:24px}',
      '#cfab .cf-dot{width:9px;height:9px;border-radius:50%;flex:none}',
      '#cfab .cf-hr{margin-top:8px;color:#444}',
      '#cfab .cf-hr b{color:#111}',
      '#cfab .cf-num{display:block;margin-top:2px;font-size:19px;font-weight:800;color:#111;text-decoration:none}',
      '#cfab .cf-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:46px;margin-top:12px;border:0;border-radius:12px;color:#fff;font-weight:800;font-size:16px;text-decoration:none;cursor:pointer}',
      '#cfab .cf-sub{display:flex;align-items:center;justify-content:center;width:100%;height:40px;margin-top:8px;border-radius:12px;border:1px solid #ddd;background:#fff;color:#333;font-weight:700;font-size:14px;text-decoration:none}',
      '#cfab .cf-tip{margin-top:9px;font-size:12px;color:#888;text-align:center}',
      '#cfab:after{content:"";position:absolute;right:-7px;bottom:20px;border:7px solid transparent;border-right:0;border-left-color:#fff}'
    ].join('');
    document.head.appendChild(s);
  }
  function close() {
    clearTimeout(timer);
    if (!box) return;
    var b = box; box = null; owner = null;
    b.classList.remove('on');
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 200);
  }
  function place(a) {
    if (!box) return;
    var r = a.getBoundingClientRect();
    box.style.right = Math.max(8, window.innerWidth - r.left + 12) + 'px';
    box.style.bottom = Math.max(8, window.innerHeight - r.bottom) + 'px';
  }
  function open(a) {
    css(); close();
    var on = isOpen(), mob = isMobile(), col = themeColor(a);
    var t = kstNow(), hm = (t.h < 10 ? '0' : '') + t.h + ':' + (t.m < 10 ? '0' : '') + t.m;
    box = document.createElement('div');
    box.id = 'cfab';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', '전화 상담 가능 시간 안내');
    var h = '<button type="button" class="cf-x" aria-label="닫기">×</button>' +
      '<p class="cf-st"><span class="cf-dot" style="background:' + (on ? '#1db954' : '#e0413a') + '"></span>' +
      (on ? '지금 상담 가능해요' : '지금은 상담 시간이 아니에요') + '</p>' +
      '<p class="cf-hr">전화주문 <b>365일 오전 8시~밤 10시</b><br><span style="font-size:12px;color:#999">현재 ' + hm + ' (한국 시간)</span></p>' +
      '<a class="cf-num" href="' + TEL + '">' + NUM + '</a>';
    if (mob) {
      h += '<a class="cf-btn" href="' + TEL + '" style="background:' + (on ? col : '#9a9a9a') + '">📞 ' + (on ? '전화 걸기' : '그래도 전화 걸기') + '</a>';
    }
    if (!on) {
      h += '<a class="cf-sub" href="' + SHOP + '" target="_blank" rel="noopener">온라인으로 바로 주문하기 (24시간)</a>';
    }
    h += '<p class="cf-tip">' + (mob ? '통화 버튼을 한 번 더 누르면 바로 연결돼요' : '휴대폰으로 위 번호에 전화 주세요') + '</p>';
    box.innerHTML = h;
    document.body.appendChild(box);
    owner = a;
    place(a);
    requestAnimationFrame(function () { if (box) box.classList.add('on'); });
    box.querySelector('.cf-x').addEventListener('click', function (e) { e.preventDefault(); close(); });
    box.addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(timer); });
    timer = setTimeout(close, 10000);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (a && box && box.contains(a)) { setTimeout(close, 300); return; }
    if (a && isFab(a)) {
      if (box && owner === a) {
        if (isMobile()) { setTimeout(close, 300); return; }
        e.preventDefault(); e.stopImmediatePropagation(); close(); return;
      }
      e.preventDefault(); e.stopImmediatePropagation();
      open(a);
      return;
    }
    if (box && !box.contains(e.target)) close();
  }, true);
  window.addEventListener('resize', function () { if (box && owner) place(owner); });
  window.addEventListener('scroll', function () { if (box && owner) place(owner); }, { passive: true });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
