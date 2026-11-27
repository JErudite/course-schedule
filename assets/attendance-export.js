/* Export one student's attendance record (user 11-27): an Excel workbook (month grid, detail, summary)
   and a printable page for "Save as PDF" (month calendars + detail). Read-only; uses records already
   returned by get_student_attendance_records. */
window.AttendanceExport = (() => {
  const LABEL = { present: "到课", makeup: "补课", leave: "请假" };
  const SHORT = { present: "到", makeup: "补", leave: "假" };
  const WEEKDAY = ["日", "一", "二", "三", "四", "五", "六"];
  const parse = (iso) => { const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = () => { const d = new Date(); return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`; };
  const nowText = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const esc = (t) => String(t ?? "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]);
  const safeName = (t) => String(t || "学生").replace(/[\\/:*?"<>|]/g, "_");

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

  // PDF: a print-only sheet added to the page; the browser's print dialog saves it as PDF.
  const PRINT_CSS = `
@media screen { #attendancePrintSheet { display: none; } }
@media print {
  @page { size: A4 portrait; margin: 12mm 11mm; }
  body.is-printing-attendance > *:not(#attendancePrintSheet) { display: none !important; }
  body.is-printing-attendance { background: #fff !important; }
  #attendancePrintSheet { display: block; color: #2a1d16; font-family: "Microsoft YaHei", "PingFang SC", sans-serif; font-size: 11px;
    -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  #attendancePrintSheet h1 { margin: 0 0 2px; font: 600 22px/1.2 Georgia, "Songti SC", "SimSun", serif; }
  #attendancePrintSheet .ap-sub { margin: 0 0 10px; color: #7b6f63; }
  #attendancePrintSheet .ap-stats { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-bottom: 10px; }
  #attendancePrintSheet .ap-stat { padding: 6px 8px; border: 1px solid #e2d9cc; border-radius: 6px; }
  #attendancePrintSheet .ap-stat b { display: block; font-size: 16px; }
  #attendancePrintSheet .ap-stat small { color: #7b6f63; }
  #attendancePrintSheet .ap-legend { display: flex; gap: 14px; margin: 0 0 8px; color: #5b5047; }
  #attendancePrintSheet .is-renew { background: #f3e3b5; }
  #attendancePrintSheet table.ap-renew { margin-bottom: 12px; }
  #attendancePrintSheet .ap-sum { margin: -4px 0 8px; color: #5b5047; }
  #attendancePrintSheet .ap-note { color: #c0261d; font-weight: 700; }
  #attendancePrintSheet .ap-legend i { display: inline-block; width: 10px; height: 10px; margin-right: 4px; border-radius: 2px; vertical-align: -1px; }
  #attendancePrintSheet .ap-months { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
  #attendancePrintSheet .ap-month { break-inside: avoid; padding: 6px; border: 1px solid #e2d9cc; border-radius: 6px; }
  #attendancePrintSheet .ap-month h2 { display: flex; justify-content: space-between; margin: 0 0 4px; font-size: 12px; }
  #attendancePrintSheet .ap-month h2 small { color: #7b6f63; font-weight: 400; }
  #attendancePrintSheet .ap-cal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
  #attendancePrintSheet .ap-cal span { min-height: 22px; padding-top: 2px; border-radius: 3px; font-size: 9px; line-height: 1.15; }
  #attendancePrintSheet .ap-cal .ap-wd { min-height: 0; color: #9a8f83; }
  #attendancePrintSheet .ap-cal .ap-we { background: #f7f4ef; }
  #attendancePrintSheet .ap-cal b { display: block; font-size: 9px; }
  #attendancePrintSheet .is-present { background: #cdebd3; }
  #attendancePrintSheet .is-makeup { background: #cfe2f7; }
  #attendancePrintSheet .is-leave { background: #fad9c2; }
  #attendancePrintSheet table { width: 100%; border-collapse: collapse; }
  #attendancePrintSheet th, #attendancePrintSheet td { padding: 3px 6px; border-bottom: 1px solid #ece5da; text-align: left; }
  #attendancePrintSheet th { background: #f1ebe2; }
  #attendancePrintSheet tr { break-inside: avoid; }
  #attendancePrintSheet td.ap-st { width: 44px; text-align: center; font-weight: 700; }
  #attendancePrintSheet h3 { margin: 6px 0; font-size: 13px; }
}`;

  // renewals: lesson-ledger rows that changed 应上次数 (续课 or a manual change), oldest first:
  //   { date, oldRequired, newRequired, reason }
  // range: { from, to, label } chosen in the export dialog (records/renewals arrive already filtered).
  function pdf(student, records, initial = null, renewals = [], range = null) {
    const data = prepare(student, records, initial);
    const changes = renewals.map((r) => {
      const reason = String(r.reason || "");
      const isRenewal = reason.startsWith("续课");
      const bought = isRenewal ? Number((reason.match(/^续课\s*[+＋]?\s*(\d+)/) || [])[1]) : NaN;
      const delta = Number.isFinite(bought) ? bought : r.newRequired - r.oldRequired;
      const note = isRenewal ? reason.replace(/^续课\s*[+＋]?\s*\d+\s*次\s*/, "").replace(/^[：:]\s*/, "").replace(/^（/, "").replace(/）[：:]?\s*/, "；").replace(/；$/, "") : "";
      return { ...r, delta, isRenewal, note };
    });
    const renewedTotal = changes.filter((c) => c.isRenewal).reduce((sum, c) => sum + c.delta, 0);
    const manualCount = changes.filter((c) => !c.isRenewal).length;
    const move = (a, b) => (a === b ? `${a} 次（未变）` : `${a} → ${b} 次`);
    const changeRows = changes.map((c) => `<tr><td>${esc(c.date)}</td>
      <td class="ap-st ${c.isRenewal ? "is-renew" : ""}">${c.isRenewal ? "续费" : "调整"}</td>
      <td><b>${c.isRenewal ? `+${c.delta} 次` : "—"}</b></td>
      <td>${move(c.oldCurrent ?? 0, c.newCurrent ?? 0)}</td>
      <td>${move(c.oldRequired, c.newRequired)}</td>
      <td>${esc(c.isRenewal ? c.note : "手动修改已上/应上次数")}</td></tr>`).join("");
    const renewSection = changes.length ? `
      <h3>续费与调整记录（续费 ${changes.filter((c) => c.isRenewal).length} 次，共 +${renewedTotal} 次${manualCount ? `；手动调整 ${manualCount} 次` : ""}）</h3>
      <table class="ap-renew"><thead><tr><th>日期</th><th>类型</th><th>续费</th><th>已上</th><th>应上</th><th>备注</th></tr></thead><tbody>${changeRows}</tbody></table>` : `
      <h3>续费与调整记录</h3><p class="ap-sum">这段时间没有续费或手动调整。</p>`;
    if (!document.querySelector("#attendancePrintStyle")) {
      const style = document.createElement("style");
      style.id = "attendancePrintStyle";
      style.textContent = PRINT_CSS;
      document.head.append(style);
    }
    document.querySelector("#attendancePrintSheet")?.remove();
    const months = [...data.months.keys()].sort().map((key) => {
      const [y, m] = key.split("-").map(Number);
      const days = data.months.get(key);
      const length = new Date(y, m, 0).getDate();
      const lead = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Monday first
      const tally = { present: 0, makeup: 0, leave: 0 };
      const cells = [];
      for (let i = 0; i < lead; i += 1) cells.push("<span></span>");
      for (let day = 1; day <= length; day += 1) {
        const list = days.get(day);
        const weekday = new Date(y, m - 1, day).getDay();
        if (list) {
          list.forEach((r) => { if (tally[r.status] !== undefined) tally[r.status] += 1; });
          cells.push(`<span class="is-${esc(dayStatus(list))}">${day}<b>${esc(dayMark(list))}</b></span>`);
        } else cells.push(`<span class="${weekday === 0 || weekday === 6 ? "ap-we" : ""}">${day}</span>`);
      }
      return `<section class="ap-month"><h2>${y}年${m}月<small>到${tally.present} 补${tally.makeup} 假${tally.leave}</small></h2>
        <div class="ap-cal">${["一", "二", "三", "四", "五", "六", "日"].map((w) => `<span class="ap-wd">${w}</span>`).join("")}${cells.join("")}</div></section>`;
    }).join("");
    const detail = data.rows.map((r) => `<tr><td>${esc(r.date)}</td><td>周${WEEKDAY[parse(r.date).getDay()]}</td>
      <td class="ap-st is-${esc(r.status)}">${esc(LABEL[r.status] || r.status)}</td><td>${esc(r.courses)}${r.legacy ? "（旧版按日记录）" : ""}</td></tr>`).join("");
    const sheet = document.createElement("div");
    sheet.id = "attendancePrintSheet";
    sheet.innerHTML = `
      <h1>${esc(data.name)} · 上课打卡记录</h1>
      <p class="ap-sub">导出范围：${esc(range?.label || "全部记录")} · 导出于 ${esc(nowText())}</p>
      <div class="ap-stats">
        <div class="ap-stat is-present"><b>${data.counts.present} 次</b><small>到课</small></div>
        <div class="ap-stat is-makeup"><b>${data.counts.makeup} 次</b><small>补课</small></div>
        <div class="ap-stat is-leave"><b>${data.counts.leave} 次</b><small>请假</small></div>
        <div class="ap-stat"><b>${data.lessons.done} 次</b><small>当前已上</small></div>
        <div class="ap-stat"><b>${data.lessons.due} 次</b><small>当前应上</small></div>
        <div class="ap-stat"><b>${data.lessons.left} 次</b><small>当前剩余</small></div>
      </div>
      ${data.initial ? `<p class="ap-sum">说明：系统启用时（${esc(data.initial.date)}）填入了初始已上 ${data.initial.count} 次，这部分没有逐日记录，月历和明细里只有启用后的打卡。</p>` : ""}
      <p class="ap-legend"><span><i class="is-present"></i>到课</span><span><i class="is-makeup"></i>补课</span><span><i class="is-leave"></i>请假</span><span>灰底为周末</span><span class="ap-note">补课和请假不扣次数</span></p>
      <div class="ap-months">${months || "<p>暂无打卡记录</p>"}</div>
      ${renewSection}
      <h3>打卡明细（${data.rows.length} 条）</h3>
      <table><thead><tr><th>日期</th><th>星期</th><th>状态</th><th>课程</th></tr></thead><tbody>${detail}</tbody></table>`;
    document.body.append(sheet);
    const title = document.title;
    document.title = `${safeName(data.name)}_打卡记录_${stamp()}`; // default file name in "Save as PDF"
    document.body.classList.add("is-printing-attendance");
    const done = () => {
      document.body.classList.remove("is-printing-attendance");
      document.title = title;
      sheet.remove();
      window.removeEventListener("afterprint", done);
    };
    window.addEventListener("afterprint", done);
    window.print();
  }

  return { excel, pdf, prepare };
})();
