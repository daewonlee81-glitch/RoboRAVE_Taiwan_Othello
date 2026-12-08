/* Printable score sheets for the operations page — one per match, two per A4, in the current page language.
   Uses the draw, match times and player names already in the state, so the paper matches the screen. */
(function () {
  const L = {
    en: { ss: 'Othello Score Sheet', mno: 'Match No.', stage: 'Stage', grp: g => 'Group ' + g, sf: 'Semifinal', p3: '3rd place', fin: 'Final', arena: 'Arena', time: 'Time', red: 'RED', blue: 'BLUE',
      rows: ['ID · Name', 'Blocks in own color (0–11)', 'Warnings', ['Bonus (+)', 'opponent\'s warnings − 1'], ['Penalty (−)', 'repair time'], ['Total', 'Blocks + Bonus − Penalty']],
      res: 'Result', ro: ['Score', 'Called game (11)', 'Golden point', 'Decision', 'Disqualification', 'Forfeit'], draw: 'Draw (group only)', nodraw: 'No draw', winner: 'Winner', id: 'ID', name: 'Name',
      ref: 'Match 2:00 · Tie → golden point 1:00 · All 11 blocks = called game · Each warning after the first = +1 to the opponent', sgs: ['Judge', 'RED player', 'BLUE player'],
      place: (g, k) => (['1st', '2nd', '3rd', '4th'][k - 1] || k) + ' Group ' + g, popup: 'Allow pop-ups for this site to print the score sheets.' },
    zh: { ss: '黑白棋　計分表', mno: '場次', stage: '階段', grp: g => g + ' 組', sf: '準決賽', p3: '季軍戰', fin: '決賽', arena: '場地', time: '時間', red: '紅方 RED', blue: '藍方 BLUE',
      rows: ['編號・姓名', '己方顏色方塊數（0–11）', '警告', ['加分（+）', '對手警告數 − 1'], ['扣分（−）', '維修時間'], ['總分', '方塊 + 加分 − 扣分']],
      res: '結果', ro: ['比分', '提前結束（11 個）', '黃金得分', '判定', '失格', '棄權'], draw: '平手（僅分組賽）', nodraw: '無平手', winner: '勝方', id: '編號', name: '姓名',
      ref: '比賽 2:00・同分 → 黃金得分 1:00・11 個方塊全部 = 提前結束・第一次警告之後每次警告，對手 +1', sgs: ['裁判', '紅方選手', '藍方選手'],
      place: (g, k) => g + ' 組第 ' + k + ' 名', popup: '請允許本網站開啟彈出式視窗，以列印計分表。' },
    ko: { ss: '오셀로 스코어 시트', mno: '경기 번호', stage: '단계', grp: g => '조별 ' + g + '조', sf: '4강', p3: '3·4위전', fin: '결승', arena: '경기장', time: '시간', red: 'RED', blue: 'BLUE',
      rows: ['참가번호 · 이름', '블록 수 (우리 색, 0–11)', '경고', ['상대 경고 점수 (+)', '상대 경고 수 − 1'], ['감점 (−)', '수리 시간'], ['합계', '블록 + 상대 경고 점수 − 감점']],
      res: '결과 방식', ro: ['점수', '콜드게임(11개)', '골든포인트', '판정', '실격', '기권'], draw: '무승부(조별만)', nodraw: '무승부 없음', winner: '승자', id: '참가번호', name: '이름',
      ref: '경기 2:00 · 동점 → 골든포인트 1:00 · 블록 11개 모두 = 콜드게임 · 첫 경고 이후 경고 1개마다 상대 +1', sgs: ['심판', 'RED 선수', 'BLUE 선수'],
      place: (g, k) => g + '조 ' + k + '위', popup: '스코어 시트를 인쇄하려면 이 사이트의 팝업을 허용하세요.' }
  };
  const CSS = `@page{size:A4;margin:0}*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Noto Sans CJK TC","Noto Sans CJK KR","Microsoft JhengHei","Malgun Gothic",sans-serif;color:#111;font-size:9.5pt}
.pg{width:210mm;height:296mm;padding:10mm 11mm;page-break-after:always;overflow:hidden}.pg:last-child{page-break-after:auto}
table{border-collapse:collapse;width:100%}
.ss{height:134mm;overflow:hidden;border:1.6px solid #111;border-radius:2mm;padding:3.5mm 4.5mm;display:flex;flex-direction:column;gap:2mm}.ss+.ss{margin-top:4mm}
.t1{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.4px solid #111;padding-bottom:1.5mm}.t1 b{font-size:14pt}.t1 .sub{font-size:8pt;color:#444}
.meta{display:grid;grid-template-columns:17% 51% 14% 18%;border:1px solid #888}
.meta>div{border-right:1px solid #888;padding:1.4mm 2mm;font-size:8.8pt;line-height:1.5}.meta>div:last-child{border-right:none}
.lb{font-size:7.2pt;color:#555;font-weight:400}.meta .lb{display:block;line-height:1.2}
.sc th,.sc td{border:1px solid #888;padding:1mm 2mm;font-size:9pt;height:8.5mm;line-height:1.25}
.sc th.k{width:38%;background:#f4f4f4;text-align:left;font-weight:700}
.sc th.red{background:#C62828;color:#fff;font-size:11pt;height:7mm}.sc th.blue{background:#1565C0;color:#fff;font-size:11pt;height:7mm}.sc td{text-align:center}
.sc td.pn{text-align:left;font-weight:700}.sc th,.sc td{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.wk{display:inline-flex;gap:1.8mm}.wk i{display:inline-block;width:4.8mm;height:4.8mm;border:1.1px solid #333;border-radius:50%}
.res{border:1px solid #888;padding:1.4mm 2mm;font-size:8.6pt;line-height:1.8}.res .o{margin-right:3mm;white-space:nowrap}
.ref{font-size:7.4pt;color:#333;border:1px dashed #aaa;border-radius:1.5mm;padding:1mm 2mm;line-height:1.4}
.sg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm;margin-top:auto}.sg div{border-bottom:1px solid #333;height:8mm;font-size:8pt;color:#444}`;
  const esc = OT.esc;
  // matches of a division in playing order: by time, then group rounds before knockout
  OT.sheetMatches = (S, div) => {
    const d = S.draws.find(x => x.division === div), J = d ? (typeof d.json === 'string' ? JSON.parse(d.json || '{}') : d.json) : {}, R = J.rounds || 1;
    const ph = m => m.stage === 'G' ? +m.round : m.grp === '3P' ? 1000 + R * 10 - 5 : 1000 + (+m.round) * 10;
    const M = S.matches.filter(m => m.division === div && m.method !== 'bye')
      .sort((a, b) => String(a.time || '99:99').padStart(5, '0').localeCompare(String(b.time || '99:99').padStart(5, '0')) || ph(a) - ph(b) || String(a.grp).localeCompare(String(b.grp)) || a.slot - b.slot);
    return { M, R };
  };
  OT.scoreSheetsHTML = (S, div, blanks) => {
    const t = L[OT.lang] || L.en, C = window.OT_CONFIG || {}, P = new Map(S.participants.map(p => [p.id, p])), { M, R } = OT.sheetMatches(S, div);
    const who = v => !v ? '' : String(v).startsWith('@') ? t.place(v.slice(1, 2), +v.slice(2)) : v + ' ' + ((P.get(v) || {}).name || '');
    const stageOf = m => !m ? '' : m.stage === 'G' ? t.grp(m.grp) : m.grp === '3P' ? t.p3 : R - m.round === 0 ? t.fin : R - m.round === 1 ? t.sf : OT.roundName(+m.round, R);
    const lab = x => Array.isArray(x) ? `${esc(x[0])} <span class="lb">${esc(x[1])}</span>` : esc(x), wk = '<span class="wk"><i></i><i></i><i></i><i></i></span>';
    const sheet = (m, n) => `<div class="ss"><div class="t1"><div><b>${esc(t.ss)}</b></div><div class="sub">${esc(C.EVENT || '')}${C.DATE ? ' · ' + esc(C.DATE) : ''} · ${esc(OT.t(div === 'junior' ? 'Junior' : 'Senior'))}</div></div>
<div class="meta"><div><span class="lb">${esc(t.mno)}</span>${m ? `<b style="font-size:13pt">${n}</b>` : '______'}</div><div><span class="lb">${esc(t.stage)}</span>${m ? `<b>${esc(stageOf(m))}</b>` : '&nbsp;'}</div><div><span class="lb">${esc(t.arena)}</span>${m && m.arena ? `<b>${esc(m.arena)}</b>` : '______'}</div><div><span class="lb">${esc(t.time)}</span>${m && m.time ? `<b style="font-size:12pt">${esc(m.time)}</b>` : '____ : ____'}</div></div>
<table class="sc"><tr><th class="k"></th><th class="red">${esc(t.red)}</th><th class="blue">${esc(t.blue)}</th></tr>
<tr><th class="k">${lab(t.rows[0])}</th><td class="pn" style="color:#C62828">${esc(who(m && m.red))}</td><td class="pn" style="color:#1565C0">${esc(who(m && m.blue))}</td></tr>
<tr><th class="k">${lab(t.rows[1])}</th><td></td><td></td></tr><tr><th class="k">${lab(t.rows[2])}</th><td>${wk}</td><td>${wk}</td></tr>
<tr><th class="k">${lab(t.rows[3])}</th><td></td><td></td></tr><tr><th class="k">${lab(t.rows[4])}</th><td></td><td></td></tr>
<tr><th class="k" style="background:#fff8d6">${lab(t.rows[5])}</th><td style="background:#fffbea"></td><td style="background:#fffbea"></td></tr></table>
<div class="res"><b>${esc(t.res)}</b>&nbsp; ${t.ro.map(x => `<span class="o">☐ ${esc(x)}</span>`).join('')}${!m || m.stage === 'G' ? `<span class="o">☐ ${esc(t.draw)}</span>` : `<span class="o" style="color:#999">${esc(t.nodraw)}</span>`}<br>
<b>${esc(t.winner)}</b>&nbsp; <span class="o">☐ ${esc(t.red)}</span><span class="o">☐ ${esc(t.blue)}</span> ${esc(t.id)}: ________ &nbsp; ${esc(t.name)}: ____________________</div>
<div class="ref">${esc(t.ref)}</div><div class="sg">${t.sgs.map(x => `<div>${esc(x)}</div>`).join('')}</div></div>`;
    const list = M.map((m, i) => [m, i + 1]); for (let i = 0; i < (blanks == null ? (list.length % 2 ? 1 : 2) : blanks); i++) list.push([null, 0]);
    let pages = ''; for (let i = 0; i < list.length; i += 2) pages += `<div class="pg">${sheet(...list[i])}${list[i + 1] ? sheet(...list[i + 1]) : ''}</div>`;
    return `<!doctype html><html lang="${OT.lang === 'zh' ? 'zh-Hant' : OT.lang}"><head><meta charset="utf-8"><title>${esc(t.ss)}</title><style>${CSS}</style></head><body>${pages}</body></html>`;
  };
  OT.printScoreSheets = (S, div) => {
    const w = window.open('', '_blank'); if (!w) return alert((L[OT.lang] || L.en).popup);
    w.document.open(); w.document.write(OT.scoreSheetsHTML(S, div)); w.document.close();
    setTimeout(() => { w.focus(); w.print(); }, 400);
  };
})();
