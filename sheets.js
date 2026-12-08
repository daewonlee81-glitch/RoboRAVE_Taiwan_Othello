/* Documents for the operations page — score sheets (one per match, two per A4) and the official results sheet.
   Both are built from the current state: the draw, match times, player names and every result saved on site,
   in the page language (ko / en / zh). They open in a new window for printing or "Save as PDF". */
(function () {
  const L = {
    en: { ss: 'Othello Score Sheet', mno: 'Match No.', stage: 'Stage', grp: g => 'Group ' + g, sf: 'Semifinal', p3: '3rd place', fin: 'Final', arena: 'Arena', time: 'Time', red: 'RED', blue: 'BLUE',
      rows: ['ID · Name', 'Blocks in own color (0–11)', 'Warnings', ['Bonus (+)', 'opponent\'s warnings − 1'], ['Penalty (−)', 'repair time'], ['Total', 'Blocks + Bonus − Penalty']],
      res: 'Result', meth: { points: 'Score', called: 'Called game (11)', golden: 'Golden point', decision: 'Decision', dq: 'Disqualification', forfeit: 'Forfeit' },
      draw: 'Draw (group only)', nodraw: 'No draw', winner: 'Winner', id: 'ID', name: 'Name', nat: 'Nationality',
      ref: 'Match 2:00 · Tie → golden point 1:00 · All 11 blocks = called game · Each warning after the first = +1 to the opponent', sgs: ['Judge', 'RED player', 'BLUE player'],
      place: (g, k) => (['1st', '2nd', '3rd', '4th'][k - 1] || k) + ' Group ' + g, loser: n => 'Loser M' + n, winnerOf: n => 'Winner M' + n,
      recorded: 'Recorded', notyet: 'Not played yet', popup: 'Allow pop-ups for this site to print.',
      rt: 'Official Results', rs: 'Robot Battle Othello', gen: 'Generated', judge: 'Judge', sign: 'Signature', date: 'Date',
      podium: 'Final standings', ranks: ['1st', '2nd', '3rd', '4th'], nopod: 'The final has not been played yet.',
      groups: 'Group standings', sh: ['Rank', 'ID', 'Name', 'P', 'W', 'D', 'L', 'Pts', 'For', 'Agst', 'Diff', 'Warn'], adv: 'advances',
      results: 'Match results', mh: ['No.', 'Time', 'Stage', 'RED', 'Score', 'BLUE', 'Winner', 'Result'], drawn: 'Draw',
      done: (a, b) => `${a} of ${b} matches finished`, rule: 'Group ranking: points (win 3 · draw 1 · loss 0) → score difference → total score → fewer warnings → head-to-head.' },
    zh: { ss: '黑白棋　計分表', mno: '場次', stage: '階段', grp: g => g + ' 組', sf: '準決賽', p3: '季軍戰', fin: '決賽', arena: '場地', time: '時間', red: '紅方 RED', blue: '藍方 BLUE',
      rows: ['編號・姓名', '己方顏色方塊數（0–11）', '警告', ['加分（+）', '對手警告數 − 1'], ['扣分（−）', '維修時間'], ['總分', '方塊 + 加分 − 扣分']],
      res: '結果', meth: { points: '比分', called: '提前結束（11 個）', golden: '黃金得分', decision: '判定', dq: '失格', forfeit: '棄權' },
      draw: '平手（僅分組賽）', nodraw: '無平手', winner: '勝方', id: '編號', name: '姓名', nat: '國籍',
      ref: '比賽 2:00・同分 → 黃金得分 1:00・11 個方塊全部 = 提前結束・第一次警告之後每次警告，對手 +1', sgs: ['裁判', '紅方選手', '藍方選手'],
      place: (g, k) => g + ' 組第 ' + k + ' 名', loser: n => '第 ' + n + ' 場敗方', winnerOf: n => '第 ' + n + ' 場勝方',
      recorded: '已記錄', notyet: '尚未比賽', popup: '請允許本網站開啟彈出式視窗以列印。',
      rt: '比賽成績表', rs: '機器人對戰黑白棋', gen: '產生時間', judge: '裁判', sign: '簽名', date: '日期',
      podium: '最終名次', ranks: ['第 1 名', '第 2 名', '第 3 名', '第 4 名'], nopod: '決賽尚未進行。',
      groups: '分組積分', sh: ['名次', '編號', '姓名', '場', '勝', '和', '負', '積分', '得分', '失分', '分差', '警告'], adv: '晉級',
      results: '各場結果', mh: ['場次', '時間', '階段', '紅方', '比分', '藍方', '勝方', '結果'], drawn: '平手',
      done: (a, b) => `已完成 ${a} / ${b} 場`, rule: '分組排名：積分（勝 3・和 1・負 0）→ 得失分差 → 總得分 → 警告較少 → 對戰成績。' },
    ko: { ss: '오셀로 스코어 시트', mno: '경기 번호', stage: '단계', grp: g => '조별 ' + g + '조', sf: '4강', p3: '3·4위전', fin: '결승', arena: '경기장', time: '시간', red: 'RED', blue: 'BLUE',
      rows: ['참가번호 · 이름', '블록 수 (우리 색, 0–11)', '경고', ['상대 경고 점수 (+)', '상대 경고 수 − 1'], ['감점 (−)', '수리 시간'], ['합계', '블록 + 상대 경고 점수 − 감점']],
      res: '결과 방식', meth: { points: '점수', called: '콜드게임(11개)', golden: '골든포인트', decision: '판정', dq: '실격', forfeit: '기권' },
      draw: '무승부(조별만)', nodraw: '무승부 없음', winner: '승자', id: '참가번호', name: '이름', nat: '국적',
      ref: '경기 2:00 · 동점 → 골든포인트 1:00 · 블록 11개 모두 = 콜드게임 · 첫 경고 이후 경고 1개마다 상대 +1', sgs: ['심판', 'RED 선수', 'BLUE 선수'],
      place: (g, k) => g + '조 ' + k + '위', loser: n => n + '번 패자', winnerOf: n => n + '번 승자',
      recorded: '기록 완료', notyet: '경기 전', popup: '인쇄하려면 이 사이트의 팝업을 허용하세요.',
      rt: '경기 결과지', rs: '로봇배틀 오셀로', gen: '작성', judge: '심판', sign: '서명', date: '날짜',
      podium: '최종 순위', ranks: ['1위', '2위', '3위', '4위'], nopod: '결승이 아직 끝나지 않았습니다.',
      groups: '조별 순위', sh: ['순위', '참가번호', '이름', '경기', '승', '무', '패', '승점', '득점', '실점', '득실', '경고'], adv: '진출',
      results: '경기별 결과', mh: ['No.', '시간', '단계', 'RED', '점수', 'BLUE', '승자', '결과 방식'], drawn: '무승부',
      done: (a, b) => `${b}경기 중 ${a}경기 종료`, rule: '조별 순위: 승점(승 3 · 무 1 · 패 0) → 득실차 → 다득점 → 경고 적은 순 → 승자승.' }
  };
  const tr = () => L[OT.lang] || L.en;
  const esc = OT.esc, n0 = v => (v === '' || v == null || isNaN(+v)) ? null : +v;
  const FONT = 'system-ui,-apple-system,"Noto Sans CJK TC","Noto Sans CJK KR","Microsoft JhengHei","Malgun Gothic",sans-serif';
  const BASE = `@page{size:A4;margin:0}*{box-sizing:border-box}
body{margin:0;font-family:${FONT};color:#111;font-size:9.5pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
table{border-collapse:collapse;width:100%}`;
  const SHEET_CSS = BASE + `
.pg{width:210mm;height:296mm;padding:10mm 11mm;page-break-after:always;overflow:hidden}.pg:last-child{page-break-after:auto}
.ss{height:134mm;overflow:hidden;border:1.6px solid #111;border-radius:2mm;padding:3.5mm 4.5mm;display:flex;flex-direction:column;gap:2mm}.ss+.ss{margin-top:4mm}
.t1{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.4px solid #111;padding-bottom:1.5mm}.t1 b{font-size:14pt}.t1 .sub{font-size:8pt;color:#444}
.stamp{display:inline-block;margin-left:3mm;border:1.4px solid #16794a;color:#16794a;border-radius:1.5mm;padding:0 2mm;font-size:8pt;font-weight:700;vertical-align:middle}
.stamp.no{border-color:#999;color:#777}
.meta{display:grid;grid-template-columns:17% 51% 14% 18%;border:1px solid #888}
.meta>div{border-right:1px solid #888;padding:1.4mm 2mm;font-size:8.8pt;line-height:1.5}.meta>div:last-child{border-right:none}
.lb{font-size:7.2pt;color:#555;font-weight:400}.meta .lb{display:block;line-height:1.2}
.sc th,.sc td{border:1px solid #888;padding:1mm 2mm;font-size:9pt;height:8.5mm;line-height:1.25}
.sc th.k{width:38%;background:#f4f4f4;text-align:left;font-weight:700}
.sc th.red{background:#C62828;color:#fff;font-size:11pt;height:7mm}.sc th.blue{background:#1565C0;color:#fff;font-size:11pt;height:7mm}.sc td{text-align:center}
.sc td.pn{text-align:left;font-weight:700}.sc td.v{font-size:13pt;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace}
.sc td.win{box-shadow:inset 0 0 0 2px #111}
.wk{display:inline-flex;gap:1.8mm;align-items:center}.wk i{display:inline-block;width:4.8mm;height:4.8mm;border:1.1px solid #333;border-radius:50%}.wk i.on{background:#111}
.res{border:1px solid #888;padding:1.4mm 2mm;font-size:8.6pt;line-height:1.8}.res .o{margin-right:3mm;white-space:nowrap}.res .o.on{font-weight:800}
.ref{font-size:7.4pt;color:#333;border:1px dashed #aaa;border-radius:1.5mm;padding:1mm 2mm;line-height:1.4}
.sg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm;margin-top:auto}.sg div{border-bottom:1px solid #333;height:8mm;font-size:8pt;color:#444}`;
  const RES_CSS = BASE + `
@page{size:A4;margin:12mm 12mm 12mm}
body{font-size:9.6pt}
.hd{display:flex;justify-content:space-between;align-items:flex-end;gap:6mm;border-bottom:2.4px solid #111;padding-bottom:2mm;margin-bottom:4mm}
.hd h1{margin:0;font-size:19pt}.hd .s{font-size:9pt;color:#444;margin-top:1mm}.hd .r{text-align:right;font-size:8.6pt;color:#444}
h2{font-size:12pt;margin:6mm 0 2mm;border-left:4px solid #111;padding-left:2.5mm;break-after:avoid}
h3{font-size:10.5pt;margin:4mm 0 1.5mm}
.pod{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}
.pod div{border:1.4px solid #111;border-radius:2mm;padding:2.5mm 3mm;text-align:center}
.pod div.p1{background:#fff6d5}.pod div.p2{background:#f1f3f5}.pod div.p3{background:#fbeee2}
.pod .k{font-size:9pt;color:#555}.pod .n{font-size:12pt;font-weight:800;margin-top:1mm}.pod .i{font-size:8.4pt;color:#555}
.st th,.st td,.mt th,.mt td{border:1px solid #999;padding:1.4mm 1.8mm;text-align:center;font-size:9pt}
.st th,.mt th{background:#eee;font-size:8.2pt}
.st td.l,.mt td.l{text-align:left}.st tr.adv td{background:#eef7f0}.st tr.adv td:first-child{font-weight:800}
.mt tr{break-inside:avoid}.mt .w{font-weight:800}.mt td.sc{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:700;white-space:nowrap}
.mt tr.ko td{background:#f6f8ff}.muted{color:#777}
.note{font-size:8.2pt;color:#555;margin-top:2mm}
.sig{display:grid;grid-template-columns:1fr 1fr;gap:10mm;margin-top:10mm;break-inside:avoid}.sig div{border-bottom:1px solid #333;height:12mm;font-size:8.6pt;color:#444}`;

  // ---------- shared helpers ----------
  const drawJ = (S, div) => { const d = S.draws.find(x => x.division === div); return { d, J: d ? (typeof d.json === 'string' ? JSON.parse(d.json || '{}') : (d.json || {})) : {} }; };
  OT.sheetMatches = (S, div) => {
    const { J } = drawJ(S, div), R = J.rounds || 1;
    const ph = m => m.stage === 'G' ? +m.round : m.grp === '3P' ? 1000 + R * 10 - 5 : 1000 + (+m.round) * 10;
    const tk = m => { const v = OT.toMin(m.time); return v == null ? 99999 : v; };
    const M = S.matches.filter(m => m.division === div && m.method !== 'bye')
      .sort((a, b) => tk(a) - tk(b) || ph(a) - ph(b) || String(a.grp).localeCompare(String(b.grp)) || a.slot - b.slot);
    return { M, R, J };
  };
  // the match numbers that feed each knockout slot, for labels like "Winner M10"
  function feeders(M, R) {
    const no = new Map(M.map((m, i) => [m.id, i + 1])), byRound = r => M.filter(m => m.stage === 'K' && m.grp !== '3P' && +m.round === r).sort((a, b) => a.slot - b.slot);
    const f = new Map();
    for (let r = 2; r <= R; r++) byRound(r).forEach(m => { const prev = byRound(r - 1), a = prev[2 * (m.slot - 1)], b = prev[2 * (m.slot - 1) + 1]; f.set(m.id, { red: a && ['W', no.get(a.id)], blue: b && ['W', no.get(b.id)] }); });
    const third = M.find(m => m.stage === 'K' && m.grp === '3P'), semis = byRound(R - 1);
    if (third && semis.length === 2) f.set(third.id, { red: ['L', no.get(semis[0].id)], blue: ['L', no.get(semis[1].id)] });
    return f;
  }
  const blocksOf = (m, side) => { // stored on site, or worked back from the total when an older backend did not keep them
    const o = side === 'red' ? 'blue' : 'red', b = n0(m[side + '_blocks']);
    if (b != null) return { b, pen: n0(m[side + '_pen']) || 0, exact: true };
    const tot = n0(m[side + '_score']); if (tot == null) return { b: null, pen: null, exact: false };
    return { b: Math.max(0, tot - Math.max(0, (n0(m[o + '_warn']) || 0) - 1)), pen: null, exact: false };
  };
  const methodOf = m => m.status !== 'done' ? '' : (!m.winner && m.stage === 'G') ? 'draw' : (m.method || 'points');
  function open(html) {
    const w = window.open('', '_blank'); if (!w) { alert(tr().popup); return; }
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 500);
  }
  const stamp = () => { try { return new Date().toLocaleString(OT.lang === 'zh' ? 'zh-TW' : OT.lang === 'ko' ? 'ko-KR' : 'en-GB', { timeZone: 'Asia/Taipei', dateStyle: 'medium', timeStyle: 'short' }) + ' (UTC+8)'; } catch (e) { return new Date().toISOString(); } };

  // ---------- score sheets ----------
  OT.scoreSheetsHTML = (S, div, blanks) => {
    const t = tr(), C = window.OT_CONFIG || {}, P = new Map(S.participants.map(p => [p.id, p])), { M, R } = OT.sheetMatches(S, div), F = feeders(M, R);
    const label = (m, side) => {
      const v = m && m[side];
      if (v && !String(v).startsWith('@')) return v + ' ' + ((P.get(v) || {}).name || '');
      if (v) return t.place(v.slice(1, 2), +v.slice(2));
      const f = m && F.get(m.id) && F.get(m.id)[side]; return f ? (f[0] === 'W' ? t.winnerOf(f[1]) : t.loser(f[1])) : '';
    };
    const stageOf = m => !m ? '' : m.stage === 'G' ? t.grp(m.grp) : m.grp === '3P' ? t.p3 : R - m.round === 0 ? t.fin : R - m.round === 1 ? t.sf : OT.roundName(+m.round, R);
    const lab = x => Array.isArray(x) ? `${esc(x[0])} <span class="lb">${esc(x[1])}</span>` : esc(x);
    const wk = w => w == null ? '<span class="wk"><i></i><i></i><i></i><i></i></span>' : `<span class="wk">${[0, 1, 2, 3].map(i => `<i class="${i < w ? 'on' : ''}"></i>`).join('')}${w > 4 ? ' +' + (w - 4) : ''} <b style="margin-left:1.5mm">${w}</b></span>`;
    const sheet = (m, n) => {
      const done = m && m.status === 'done', rb = done ? blocksOf(m, 'red') : null, bb = done ? blocksOf(m, 'blue') : null;
      const rw = done ? n0(m.red_warn) || 0 : null, bw = done ? n0(m.blue_warn) || 0 : null, meth = done ? methodOf(m) : '';
      const cell = (v, extra) => `<td class="v${extra || ''}">${v == null ? '' : esc(String(v))}</td>`;
      const wr = done && m.winner === m.red, wb = done && m.winner === m.blue, wp = done && m.winner ? P.get(m.winner) || {} : null;
      const opts = Object.entries(t.meth).map(([k, x]) => `<span class="o${meth === k ? ' on' : ''}">${meth === k ? '☑' : '☐'} ${esc(x)}</span>`).join('') +
        (!m || m.stage === 'G' ? `<span class="o${meth === 'draw' ? ' on' : ''}">${meth === 'draw' ? '☑' : '☐'} ${esc(t.draw)}</span>` : `<span class="o" style="color:#999">${esc(t.nodraw)}</span>`);
      return `<div class="ss"><div class="t1"><div><b>${esc(t.ss)}</b>${m ? (done ? `<span class="stamp">✓ ${esc(t.recorded)}</span>` : `<span class="stamp no">${esc(t.notyet)}</span>`) : ''}</div><div class="sub">${esc(C.EVENT || '')}${C.DATE ? ' · ' + esc(C.DATE) : ''} · ${esc(OT.t(div === 'junior' ? 'Junior' : 'Senior'))}</div></div>
<div class="meta"><div><span class="lb">${esc(t.mno)}</span>${m ? `<b style="font-size:13pt">${n}</b>` : '______'}</div><div><span class="lb">${esc(t.stage)}</span>${m ? `<b>${esc(stageOf(m))}</b>` : '&nbsp;'}</div><div><span class="lb">${esc(t.arena)}</span>${m && m.arena ? `<b>${esc(m.arena)}</b>` : '______'}</div><div><span class="lb">${esc(t.time)}</span>${m && m.time ? `<b style="font-size:12pt">${esc(m.time)}</b>` : '____ : ____'}</div></div>
<table class="sc"><tr><th class="k"></th><th class="red">${esc(t.red)}</th><th class="blue">${esc(t.blue)}</th></tr>
<tr><th class="k">${lab(t.rows[0])}</th><td class="pn" style="color:#C62828">${esc(label(m, 'red'))}</td><td class="pn" style="color:#1565C0">${esc(label(m, 'blue'))}</td></tr>
<tr><th class="k">${lab(t.rows[1])}</th>${cell(rb && rb.b)}${cell(bb && bb.b)}</tr>
<tr><th class="k">${lab(t.rows[2])}</th><td>${wk(rw)}</td><td>${wk(bw)}</td></tr>
<tr><th class="k">${lab(t.rows[3])}</th>${cell(done ? Math.max(0, bw - 1) : null)}${cell(done ? Math.max(0, rw - 1) : null)}</tr>
<tr><th class="k">${lab(t.rows[4])}</th>${cell(rb && rb.pen)}${cell(bb && bb.pen)}</tr>
<tr><th class="k" style="background:#fff8d6">${lab(t.rows[5])}</th>${cell(done ? n0(m.red_score) : null, wr ? ' win' : '')}${cell(done ? n0(m.blue_score) : null, wb ? ' win' : '')}</tr></table>
<div class="res"><b>${esc(t.res)}</b>&nbsp; ${opts}<br>
<b>${esc(t.winner)}</b>&nbsp; <span class="o${wr ? ' on' : ''}">${wr ? '☑' : '☐'} ${esc(t.red)}</span><span class="o${wb ? ' on' : ''}">${wb ? '☑' : '☐'} ${esc(t.blue)}</span> ${esc(t.id)}: ${wp ? `<b>${esc(m.winner)}</b>` : '________'} &nbsp; ${esc(t.name)}: ${wp ? `<b>${esc(wp.name || '')}</b>` : (meth === 'draw' ? `<b>${esc(t.drawn)}</b>` : '____________________')}</div>
<div class="ref">${esc(t.ref)}</div><div class="sg">${t.sgs.map(x => `<div>${esc(x)}</div>`).join('')}</div></div>`;
    };
    const list = M.map((m, i) => [m, i + 1]); for (let i = 0; i < (blanks == null ? (list.length % 2 ? 1 : 2) : blanks); i++) list.push([null, 0]);
    let pages = ''; for (let i = 0; i < list.length; i += 2) pages += `<div class="pg">${sheet(...list[i])}${list[i + 1] ? sheet(...list[i + 1]) : ''}</div>`;
    return `<!doctype html><html lang="${OT.lang === 'zh' ? 'zh-Hant' : OT.lang}"><head><meta charset="utf-8"><title>${esc(t.ss)} · ${esc(C.EVENT || '')}</title><style>${SHEET_CSS}</style></head><body>${pages}</body></html>`;
  };
  OT.printScoreSheets = (S, div) => open(OT.scoreSheetsHTML(S, div));

  // ---------- official results sheet ----------
  OT.resultsHTML = (S, div) => {
    const t = tr(), C = window.OT_CONFIG || {}, P = new Map(S.participants.map(p => [p.id, p])), { M, R, J } = OT.sheetMatches(S, div), F = feeders(M, R), { d } = drawJ(S, div);
    const nm = id => { const p = P.get(id); return p ? `${esc(p.name)}` : esc(id || ''); };
    const natOf = id => { const p = P.get(id); return p ? esc(OT.natLabel ? OT.natLabel(p) : p.nationality) : ''; };
    const slotLabel = (m, side) => { const v = m[side]; if (v && !String(v).startsWith('@')) return `<b>${esc(v)}</b> ${nm(v)}`; if (v) return `<span class="muted">${esc(t.place(v.slice(1, 2), +v.slice(2)))}</span>`; const f = F.get(m.id) && F.get(m.id)[side]; return f ? `<span class="muted">${esc(f[0] === 'W' ? t.winnerOf(f[1]) : t.loser(f[1]))}</span>` : ''; };
    const stageOf = m => m.stage === 'G' ? t.grp(m.grp) : m.grp === '3P' ? t.p3 : R - m.round === 0 ? t.fin : R - m.round === 1 ? t.sf : OT.roundName(+m.round, R);
    const done = M.filter(m => m.status === 'done').length;
    // podium
    const pod = OT.podium(div, d, S.matches);
    let h = `<div class="hd"><div><h1>${esc(t.rt)}</h1><div class="s">${esc(t.rs)} · ${esc(C.EVENT || '')}${C.DATE ? ' · ' + esc(C.DATE) : ''}${C.VENUE ? ' · ' + esc(C.VENUE) : ''} · ${esc(OT.t(div === 'junior' ? 'Junior' : 'Senior'))}</div></div><div class="r">${esc(t.done(done, M.length))}<br>${esc(t.gen)}: ${esc(stamp())}</div></div>`;
    h += `<h2>${esc(t.podium)}</h2>`;
    if (pod) h += `<div class="pod">${[pod.first, pod.second, pod.third, pod.fourth].map((id, k) => `<div class="p${k + 1}"><div class="k">${['🥇', '🥈', '🥉', ''][k]} ${esc(t.ranks[k])}</div><div class="n">${id ? nm(id) : '—'}</div><div class="i">${id ? esc(id) + ' · ' + natOf(id) : ''}</div></div>`).join('')}</div>`;
    else h += `<p class="muted">${esc(t.nopod)}</p>`;
    // group standings
    if (d && d.format === 'groups' && (J.groups || []).length) {
      h += `<h2>${esc(t.groups)}</h2>`;
      (J.groups || []).forEach((ids, gi) => {
        const g = OT.GL[gi], gm = S.matches.filter(m => m.division === div && m.stage === 'G' && m.grp === g), fin = gm.length && gm.every(m => m.status === 'done');
        const st = OT.standings(ids, gm), adv = J.adv || 2;
        h += `<h3>${esc(t.grp(g))}${fin ? '' : ` <span class="muted" style="font-weight:400">(${esc(t.done(gm.filter(m => m.status === 'done').length, gm.length))})</span>`}</h3><table class="st"><tr>${t.sh.map(x => `<th>${esc(x)}</th>`).join('')}</tr>` +
          st.map((s, k) => `<tr class="${fin && k < adv ? 'adv' : ''}"><td>${k + 1}${fin && k < adv ? ' ✓' : ''}</td><td>${esc(s.id)}</td><td class="l">${nm(s.id)}</td><td>${s.p}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td><b>${s.pts}</b></td><td>${s.bf}</td><td>${s.ba}</td><td>${s.bf - s.ba > 0 ? '+' : ''}${s.bf - s.ba}</td><td>${s.warn}</td></tr>`).join('') + '</table>';
      });
      h += `<p class="note">${esc(t.rule)} ✓ = ${esc(t.adv)}</p>`;
    }
    // match results
    h += `<h2>${esc(t.results)}</h2><table class="mt"><tr>${t.mh.map((x, i) => `<th style="${['width:6%', 'width:7%', 'width:11%', '', 'width:9%', '', 'width:17%', 'width:13%'][i]}">${esc(x)}</th>`).join('')}</tr>` +
      M.map((m, i) => {
        const dn = m.status === 'done', meth = dn ? methodOf(m) : '';
        const score = dn ? `${esc(String(n0(m.red_score) ?? ''))} : ${esc(String(n0(m.blue_score) ?? ''))}` : '<span class="muted">–</span>';
        const win = dn ? (m.winner ? `<b>${esc(m.winner)}</b> ${nm(m.winner)}` : esc(t.drawn)) : '';
        const ml = !dn ? `<span class="muted">${esc(t.notyet)}</span>` : meth === 'draw' ? esc(t.drawn) : esc(t.meth[meth] || OT.t(meth));
        return `<tr class="${m.stage === 'G' ? '' : 'ko'}"><td>${i + 1}</td><td>${esc(m.time || '')}</td><td>${esc(stageOf(m))}</td><td class="l${dn && m.winner === m.red ? ' w' : ''}">${slotLabel(m, 'red')}</td><td class="sc">${score}</td><td class="l${dn && m.winner === m.blue ? ' w' : ''}">${slotLabel(m, 'blue')}</td><td class="l">${win}</td><td>${ml}</td></tr>`;
      }).join('') + '</table>';
    h += `<div class="sig"><div>${esc(t.judge)} · ${esc(t.sign)}</div><div>${esc(t.date)}</div></div>`;
    return `<!doctype html><html lang="${OT.lang === 'zh' ? 'zh-Hant' : OT.lang}"><head><meta charset="utf-8"><title>${esc(t.rt)} · ${esc(C.EVENT || '')}</title><style>${RES_CSS}</style></head><body>${h}</body></html>`;
  };
  OT.printResults = (S, div) => open(OT.resultsHTML(S, div));

  // ---------- results CSV (Excel-friendly, UTF-8 with BOM) ----------
  OT.downloadResultsCSV = (S, div) => {
    const t = tr(), P = new Map(S.participants.map(p => [p.id, p])), { M, R } = OT.sheetMatches(S, div);
    const stageOf = m => m.stage === 'G' ? t.grp(m.grp) : m.grp === '3P' ? t.p3 : R - m.round === 0 ? t.fin : R - m.round === 1 ? t.sf : OT.roundName(+m.round, R);
    const q = v => { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const head = ['no', 'time', 'arena', 'stage', 'red_id', 'red_name', 'red_blocks', 'red_warn', 'red_pen', 'red_total', 'blue_id', 'blue_name', 'blue_blocks', 'blue_warn', 'blue_pen', 'blue_total', 'winner_id', 'winner_name', 'method', 'status'];
    const real = v => v && !String(v).startsWith('@') ? v : '';
    const rows = M.map((m, i) => { const dn = m.status === 'done', rb = dn ? blocksOf(m, 'red') : {}, bb = dn ? blocksOf(m, 'blue') : {};
      return [i + 1, m.time || '', m.arena || '', stageOf(m), real(m.red), (P.get(m.red) || {}).name || '', rb.b ?? '', dn ? m.red_warn : '', rb.pen ?? '', dn ? m.red_score : '',
        real(m.blue), (P.get(m.blue) || {}).name || '', bb.b ?? '', dn ? m.blue_warn : '', bb.pen ?? '', dn ? m.blue_score : '', m.winner || '', (P.get(m.winner) || {}).name || '', dn ? methodOf(m) : '', m.status || 'pending']; });
    const csv = '﻿' + [head].concat(rows).map(r => r.map(q).join(',')).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `othello_results_${div}.csv`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
})();
