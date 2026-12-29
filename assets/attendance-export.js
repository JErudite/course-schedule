/* Export one student's attendance record (user 11-27): an Excel workbook (month grid, detail, summary)
   and a printable page for "Save as PDF" (month calendars + detail). Read-only; uses records already
   returned by get_student_attendance_records. */
window.AttendanceExport = (() => {
  const LABEL = { present: "到课", makeup: "补课", leave: "请假", uncounted: "不计次" };
  const SHORT = { present: "到", makeup: "补", leave: "假", uncounted: "到" };
  const WEEKDAY = ["日", "一", "二", "三", "四", "五", "六"];
  const parse = (iso) => { const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = () => { const d = new Date(); return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`; };
  const nowText = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const esc = (t) => String(t ?? "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]);
  const safeName = (t) => String(t || "学生").replace(/[\\/:*?"<>|]/g, "_");

  // Old per-day records from before the lesson ledger (12-29): when the ledger opened at 0 and never
  // charged that date afterwards, the lesson is not part of 已上. It becomes "uncounted", so it stays
  // on the calendar but out of 到课. A non-zero opening figure may already include it: left alone.
  function markUncounted(records, ledger = []) {
    const first = ledger[0];
    if (!first || !String(first.reason || "").includes("快照") || Number(first.new_current) !== 0) return records;
    return records.map((r) => {
      if (!r.is_legacy || r.status !== "present") return r;
      const day = String(r.attendance_date).slice(0, 10);
      const charged = ledger.slice(1).filter((l) => String(l.reason || "").startsWith(day))
        .reduce((sum, l) => sum + (Number(l.new_current) || 0) - (Number(l.old_current) || 0), 0);
      return charged > 0 ? r : { ...r, status: "uncounted" };
    });
  }

  // initial: { count, date } — the lesson count already filled in when this system started (from the
  // lesson ledger's first snapshot), or null.
  function prepare(student, records, initial = null) {
    const rows = records
      .map((r) => ({ date: String(r.attendance_date).slice(0, 10), status: r.status, courses: r.course_names || "", legacy: Boolean(r.is_legacy) }))
      .sort((a, b) => a.date.localeCompare(b.date));
    const counts = { present: 0, makeup: 0, leave: 0 };
    rows.forEach((r) => { if (counts[r.status] !== undefined) counts[r.status] += 1; });
    const months = new Map(); // "YYYY-MM" -> Map(day -> [rows])
    rows.forEach((r) => {
      const key = r.date.slice(0, 7);
      if (!months.has(key)) months.set(key, new Map());
      const day = Number(r.date.slice(8, 10));
      const days = months.get(key);
      if (!days.has(day)) days.set(day, []);
      days.get(day).push(r);
    });
    const done = Number(student?.current_lesson_count) || 0;
    const due = Number(student?.required_lesson_count) || 0;
    return {
      name: student?.username || "学生",
      rows,
      counts,
      months,
      lessons: { done, due, left: Math.max(due - done, 0) },
      range: rows.length ? `${rows[0].date} 至 ${rows[rows.length - 1].date}` : "暂无记录",
      initial: initial && initial.count > 0 ? initial : null,
      // What the dated records and the starting figure do not explain (manual adjustments), if anything.
      adjusted: done - ((initial?.count || 0) + counts.present),
    };
  }

  // One cell's text for a day: "到", or "到×2", or "到/假" when a day has several lessons.
  function dayMark(list) {
    const statuses = list.map((r) => r.status);
    const unique = [...new Set(statuses)];
    if (unique.length === 1) return SHORT[unique[0]] + (list.length > 1 ? `×${list.length}` : "");
    return unique.map((s) => SHORT[s] || "?").join("/");
  }
  const dayStatus = (list) => (list.every((r) => r.status === list[0].status) ? list[0].status : list[0].status);

  function excel(student, records, initial = null) {
    const { STYLE } = window.CourseExport;
    const data = prepare(student, records, initial);
    const statusStyle = { present: STYLE.present, makeup: STYLE.makeup, leave: STYLE.leave };

    // Sheet 1: one row per month, one column per day.
    const grid = [
      [{ v: `${data.name} · 上课打卡月历`, s: STYLE.title }],
      [{ v: `导出于 ${nowText()} · 到=到课  补=补课  假=请假 · 灰底为周末`, s: STYLE.muted }],
      [{ v: "补课和请假不扣次数", s: STYLE.note }],
      [{ v: "月份", s: STYLE.header }, ...Array.from({ length: 31 }, (_, i) => ({ v: i + 1, s: STYLE.header })),
        { v: "到课", s: STYLE.header }, { v: "补课", s: STYLE.header }, { v: "请假", s: STYLE.header }],
    ];
    [...data.months.keys()].sort().forEach((key) => {
      const [y, m] = key.split("-").map(Number);
      const days = data.months.get(key);
      const length = new Date(y, m, 0).getDate();
      const tally = { present: 0, makeup: 0, leave: 0 };
      const cells = Array.from({ length: 31 }, (_, i) => {
        const day = i + 1;
        if (day > length) return { v: "", s: 0 };
        const list = days.get(day);
        if (list) {
          list.forEach((r) => { if (tally[r.status] !== undefined) tally[r.status] += 1; });
          return { v: dayMark(list), s: statusStyle[dayStatus(list)] ?? STYLE.center };
        }
        const weekday = new Date(y, m - 1, day).getDay();
        return { v: "", s: weekday === 0 || weekday === 6 ? STYLE.weekend : STYLE.center };
      });
      grid.push([{ v: `${y}年${m}月`, s: STYLE.center }, ...cells,
        { v: tally.present, s: STYLE.center }, { v: tally.makeup, s: STYLE.center }, { v: tally.leave, s: STYLE.center }]);
    });
    grid.push([], [{ v: "合计", s: STYLE.header }, ...Array.from({ length: 31 }, () => ""),
      { v: data.counts.present, s: STYLE.header }, { v: data.counts.makeup, s: STYLE.header }, { v: data.counts.leave, s: STYLE.header }]);

    // Sheet 2: every record, oldest first.
    const detail = [["日期", "星期", "状态", "课程", "备注"]];
    data.rows.forEach((r) => {
      detail.push([
        { v: r.date, s: STYLE.center },
        { v: `周${WEEKDAY[parse(r.date).getDay()]}`, s: STYLE.center },
        { v: LABEL[r.status] || r.status, s: statusStyle[r.status] ?? STYLE.center },
        r.courses,
        r.legacy ? "旧版按日记录" : "",
      ]);
    });

    // Sheet 3: the numbers.
    const summary = [
      ["项目", "内容"],
      ["学生", data.name],
      ["记录期间", data.range],
      ["打卡记录", `${data.rows.length} 条`],
      ["到课", { v: `${data.counts.present} 次`, s: STYLE.present }],
      ["补课", { v: `${data.counts.makeup} 次`, s: STYLE.makeup }],
      ["请假", { v: `${data.counts.leave} 次`, s: STYLE.leave }],
      ["已上次数", `${data.lessons.done} 次`],
      ...(data.initial ? [["其中：系统启用时填入的初始次数", `${data.initial.count} 次（${data.initial.date} 填入，无逐日记录）`], ["其中：启用后到课记录", `${data.counts.present} 次`]] : []),
      ...(data.adjusted ? [["其中：手动调整", `${data.adjusted > 0 ? "+" : ""}${data.adjusted} 次（见课次明细）`]] : []),
      ["应上次数（含续课）", `${data.lessons.due} 次`],
      ["剩余次数", `${data.lessons.left} 次`],
      ["导出时间", nowText()],
    ];

    window.CourseExport.download([
      { name: "月历总览", rows: grid, freeze: 4, headerRow: -1, widths: [11, ...Array(31).fill(4.6), 7, 7, 7] },
      { name: "打卡明细", rows: detail, widths: [13, 7, 8, 34, 14] },
      { name: "汇总", rows: summary, widths: [20, 30] },
    ], `${safeName(data.name)}_打卡记录_${stamp()}.xlsx`);
  }

  // PDF for parents (user 11-27): built off-screen, drawn with html2canvas-pro and saved with jsPDF, so
  // the button downloads a file straight away (no print dialog, no printer). Kept short on purpose.
  const SHEET_CSS = `
#attendancePdfSheet { position: fixed; left: -12000px; top: 0; width: 760px; padding: 0; background: #fff; color: #2a1d16;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif; font-size: 12px; line-height: 1.4; }
#attendancePdfSheet * { box-sizing: border-box; }
#attendancePdfSheet h1 { margin: 0 0 12px; font: 600 24px/1.2 Georgia, "Songti SC", "SimSun", serif; }
#attendancePdfSheet .ap-stats { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-bottom: 10px; }
#attendancePdfSheet .ap-stat { padding: 7px 9px; border: 1px solid #e2d9cc; border-radius: 6px; }
#attendancePdfSheet .ap-stat b { display: block; font-size: 17px; }
#attendancePdfSheet .ap-stat small { color: #7b6f63; font-size: 11px; }
#attendancePdfSheet .ap-legend { display: flex; flex-wrap: wrap; gap: 14px; margin: 0 0 8px; color: #5b5047; }
#attendancePdfSheet .ap-legend i { display: inline-block; width: 11px; height: 11px; margin-right: 4px; border-radius: 2px; vertical-align: -1px; }
#attendancePdfSheet .ap-legend em { font-style: normal; color: #c0261d; font-weight: 700; margin-right: 3px; }
#attendancePdfSheet .ap-legend em.ap-work { color: #9a6a00; }
#attendancePdfSheet .ap-note { color: #c0261d; font-weight: 700; }
#attendancePdfSheet .ap-months { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
#attendancePdfSheet .ap-month { padding: 7px; border: 1px solid #e2d9cc; border-radius: 6px; }
#attendancePdfSheet .ap-month h2 { display: flex; justify-content: space-between; margin: 0 0 5px; font-size: 13px; }
#attendancePdfSheet .ap-month h2 small { color: #7b6f63; font-weight: 400; font-size: 11px; }
#attendancePdfSheet .ap-cal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
#attendancePdfSheet .ap-cal span { position: relative; min-height: 30px; padding-top: 2px; border-radius: 3px; font-size: 10px; line-height: 1.15; }
#attendancePdfSheet .ap-cal .ap-wd { min-height: 0; color: #9a8f83; }
#attendancePdfSheet .ap-cal .ap-we { background: #f7f4ef; }
#attendancePdfSheet .ap-cal b { display: block; font-size: 10px; }
#attendancePdfSheet .ap-cal .ap-hol { color: #c0261d; }
#attendancePdfSheet .ap-cal .ap-hol:not(.is-present):not(.is-makeup):not(.is-leave) { background: #fdecea; }
#attendancePdfSheet .ap-cal .ap-work:not(.is-present):not(.is-makeup):not(.is-leave) { background: #fbf1d6; }
#attendancePdfSheet .ap-cal i { display: block; font-style: normal; font-size: 8px; line-height: 1.1; white-space: nowrap; overflow: hidden; }
#attendancePdfSheet .ap-cal .ap-hol i { color: #c0261d; }
#attendancePdfSheet .ap-cal .ap-work i { color: #9a6a00; }
#attendancePdfSheet .is-present { background: #cdebd3; }
#attendancePdfSheet .is-makeup { background: #cfe2f7; }
#attendancePdfSheet .is-leave { background: #fad9c2; }
#attendancePdfSheet .is-uncounted { background: #e4e1dc; color: #5b5047; }
#attendancePdfSheet .is-renew { background: #f3e3b5; }
#attendancePdfSheet h3 { margin: 8px 0 6px; font-size: 14px; }
#attendancePdfSheet table { width: 100%; margin-bottom: 12px; border-collapse: collapse; }
#attendancePdfSheet th, #attendancePdfSheet td { padding: 5px 7px; border-bottom: 1px solid #ece5da; text-align: left; }
#attendancePdfSheet th { background: #f1ebe2; }
#attendancePdfSheet td.ap-st { width: 52px; text-align: center; font-weight: 700; }
#attendancePdfSheet th { white-space: nowrap; }
#attendancePdfSheet table.ap-renew td.ap-st { width: 96px; white-space: nowrap; }
#attendancePdfSheet table.ap-renew td:first-child { width: 170px; }`;

  const loaded = new Map();
  function loadScript(src) {
    if (!loaded.has(src)) {
      loaded.set(src, new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = () => { loaded.delete(src); reject(new Error("PDF 工具加载失败，请检查网络后重试")); };
        document.head.append(script);
      }));
    }
    return loaded.get(src);
  }

  function buildSheet(data, renewals) {
    const holiday = (date) => (typeof window.getOfficialDayInfo === "function" ? window.getOfficialDayInfo(date) : null);
    const months = [...data.months.keys()].sort().map((key) => {
      const [y, m] = key.split("-").map(Number);
      const days = data.months.get(key);
      const length = new Date(y, m, 0).getDate();
      const lead = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Monday first
      const tally = { present: 0, makeup: 0, leave: 0 };
      const cells = [];
      for (let i = 0; i < lead; i += 1) cells.push("<span></span>");
      for (let day = 1; day <= length; day += 1) {
        const date = new Date(y, m - 1, day);
        const list = days.get(day);
        const info = holiday(date);
        const classes = [];
        if (list) classes.push(`is-${dayStatus(list)}`);
        else if (date.getDay() === 0 || date.getDay() === 6) classes.push("ap-we");
        if (info?.type === "holiday") classes.push("ap-hol");
        if (info?.type === "workday") classes.push("ap-work");
        const tag = info ? `<i>${esc(info.type === "workday" ? "班" : String(info.name || "休").replace(/节$/, ""))}</i>` : "";
        if (list) list.forEach((r) => { if (tally[r.status] !== undefined) tally[r.status] += 1; });
        cells.push(`<span class="${classes.join(" ")}">${day}${list ? `<b>${esc(dayMark(list))}</b>` : ""}${tag}</span>`);
      }
      return `<section class="ap-month"><h2>${y}年${m}月<small>到${tally.present} 补${tally.makeup} 假${tally.leave}</small></h2>
        <div class="ap-cal">${["一", "二", "三", "四", "五", "六", "日"].map((w) => `<span class="ap-wd">${w}</span>`).join("")}${cells.join("")}</div></section>`;
    }).join("");
    // Parents see the renewals only (续课 button entries): date, how many, their note.
    const bought = renewals.map((r) => {
      const reason = String(r.reason || "");
      if (!reason.startsWith("续课")) return null;
      const n = Number((reason.match(/^续课\s*[+＋]?\s*(\d+)/) || [])[1]);
      const note = (reason.match(/[：:]\s*([^：:]+)$/) || [])[1] || "";
      return Number.isFinite(n) ? { date: r.date, n, note } : null;
    }).filter(Boolean);
    const renewSection = bought.length ? `
      <h3>续费记录</h3>
      <table class="ap-renew"><thead><tr><th>日期</th><th>续费次数</th><th>备注</th></tr></thead><tbody>${bought.map((b) => `<tr><td>${esc(b.date)}</td>
        <td class="ap-st is-renew">+${b.n} 次</td><td>${esc(b.note)}</td></tr>`).join("")}</tbody></table>` : "";
    const detail = data.rows.map((r) => `<tr><td>${esc(r.date)}</td><td>周${WEEKDAY[parse(r.date).getDay()]}</td>
      <td class="ap-st is-${esc(r.status)}">${esc(LABEL[r.status] || r.status)}</td><td>${esc(r.courses)}</td></tr>`).join("");
    const sheet = document.createElement("div");
    sheet.id = "attendancePdfSheet";
    sheet.setAttribute("aria-hidden", "true");
    sheet.innerHTML = `
      <h1>${esc(data.name)} · 上课打卡记录</h1>
      <div class="ap-stats">
        <div class="ap-stat is-present"><b>${data.counts.present} 次</b><small>到课</small></div>
        <div class="ap-stat is-makeup"><b>${data.counts.makeup} 次</b><small>补课</small></div>
        <div class="ap-stat is-leave"><b>${data.counts.leave} 次</b><small>请假</small></div>
        <div class="ap-stat"><b>${data.lessons.done} 次</b><small>已上</small></div>
        <div class="ap-stat"><b>${data.lessons.due} 次</b><small>应上</small></div>
        <div class="ap-stat"><b>${data.lessons.left} 次</b><small>剩余</small></div>
      </div>
      <p class="ap-legend"><span><i class="is-present"></i>到课</span><span><i class="is-makeup"></i>补课</span><span><i class="is-leave"></i>请假</span>${data.rows.some((r) => r.status === "uncounted") ? `<span><i class="is-uncounted"></i>到课但不计次</span>` : ""}<span><em>休</em>法定节假日</span><span><em class="ap-work">班</em>调休上班</span><span class="ap-note">补课和请假不扣次数</span></p>
      <div class="ap-months">${months || "<p>这段时间没有打卡记录</p>"}</div>
      ${renewSection}
      <h3>打卡明细</h3>
      <table><thead><tr><th>日期</th><th>星期</th><th>状态</th><th>课程</th></tr></thead><tbody>${detail}</tbody></table>`;
    return sheet;
  }

  // range: { from, to, label } chosen in the export dialog (records/renewals arrive already filtered).
  async function pdf(student, records, initial = null, renewals = [], range = null) {
    const data = prepare(student, records, initial);
    await Promise.all([loadScript("vendor/jspdf-4.2.1.umd.min.js"), loadScript("vendor/html2canvas-pro-2.6.5.min.js")]);
    if (!document.querySelector("#attendancePdfStyle")) {
      const style = document.createElement("style");
      style.id = "attendancePdfStyle";
      style.textContent = SHEET_CSS;
      document.head.append(style);
    }
    document.querySelector("#attendancePdfSheet")?.remove();
    const sheet = buildSheet(data, renewals);
    document.body.append(sheet);
    try {
      await document.fonts?.ready;
      const scale = 2;
      const render = typeof window.html2canvas === "function" ? window.html2canvas : window.html2canvas.default;
      const canvas = await render(sheet, { scale, backgroundColor: "#ffffff", logging: false });
      // Cut pages between blocks/rows, never through one.
      const top = sheet.getBoundingClientRect().top;
      const breaks = [...sheet.querySelectorAll("h1, .ap-stats, .ap-legend, .ap-month, h3, tr")]
        .map((el) => Math.round((el.getBoundingClientRect().bottom - top) * scale))
        .sort((a, b) => a - b);
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
      const margin = 12;
      const usableW = 210 - margin * 2;
      const usableH = 297 - margin * 2;
      const pxPerMm = canvas.width / usableW;
      const pageH = Math.floor(usableH * pxPerMm);
      // Stop at the last block: the margin under it must not become an empty page.
      const last = Math.min(breaks[breaks.length - 1], canvas.height - 2);
      const end = Math.min(last + scale, canvas.height);
      let start = 0;
      let first = true;
      while (start < last) {
        const limit = start + pageH;
        let cut = limit >= end ? end : Math.max(...breaks.filter((b) => b > start + pageH * 0.3 && b <= limit), 0);
        if (!cut || cut <= start) cut = Math.min(limit, end);
        const slice = document.createElement("canvas");
        slice.width = canvas.width;
        slice.height = cut - start;
        const ctx = slice.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, slice.width, slice.height);
        ctx.drawImage(canvas, 0, start, canvas.width, slice.height, 0, 0, canvas.width, slice.height);
        if (!first) doc.addPage();
        doc.addImage(slice.toDataURL("image/jpeg", 0.92), "JPEG", margin, margin, usableW, slice.height / pxPerMm);
        first = false;
        start = cut;
      }
      doc.save(`${safeName(data.name)}_打卡记录_${stamp()}.pdf`);
    } finally {
      sheet.remove();
    }
  }

  return { excel, pdf, prepare, markUncounted };
})();
