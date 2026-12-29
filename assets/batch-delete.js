// Batch deletion in the week and month views (2026-12-29). Teachers only.
// "批量删除" in the dock turns lessons into tick boxes; the choice survives paging through weeks and months.
// Deleting is one database call (delete_course_occurrences_batch): all of it or nothing, with one undo.
(() => {
  const $ = (selector) => document.querySelector(selector);
  const button = $("#batchDeleteCourses");
  const cardSelector = "#scheduleGrid .course-card[data-course-id], #calendarOverview.is-month-view .calendar-course-chip[data-course-id]";
  const undoMs = 30000;
  const chosen = new Map(); // "courseId|2027-02-08" -> { courseId, date }
  let active = false;
  let busy = false;
  let bar = null;

  const keyOf = (courseId, date) => `${courseId}|${date}`;
  const cardKey = (card) => keyOf(card.dataset.courseId, card.dataset.occurrenceDate);
  const findCourse = (id) => schedule.find((course) => course.id === id);
  const viewAllowed = () => canEdit && (scheduleView === "week" || scheduleView === "month");
  const cards = () => [...document.querySelectorAll(cardSelector)];
  const dayText = (iso) => { const date = parseISODate(iso); return `${date.getFullYear() === getScheduleToday().getFullYear() ? "" : `${date.getFullYear()}年`}${formatMonthDay(date)}`; };
  const weekdayText = (iso) => days[(parseISODate(iso).getDay() + 6) % 7];

  function hasEnded(course, iso) {
    const today = toISODate(getScheduleToday());
    return iso < today || (iso === today && getCourseEnd(course) <= getScheduleTimeMinutes());
  }
  // Already taught, or recorded in advance: the record stays, so the dialog says so.
  function isRecorded(course, iso) {
    return hasEnded(course, iso) || (scheduleAttendanceLoaded.has(iso) && getOccurrenceRoster(course, iso).some((entry) => entry.status));
  }

  // ---------- "This and all following": every part of the same course ----------
  // A course is stored in several rows once a lesson was moved or removed. Rows made that way share holidaySeriesId;
  // older ones do not, and are recognised as the later continuation of the same lesson (name, time, weekday, students).
  function sameCourseParts(course) {
    const family = course.holidaySeriesId || course.id;
    const pattern = (item) => normalizeRepeatWeekdays(item.repeatWeekdays).join() || String(getISOWeekday(parseISODate(item.startDate)));
    const people = (item) => [...item.studentIds].sort().join();
    return schedule.filter((item) => item.id === course.id
      || (item.holidaySeriesId || item.id) === family
      || (course.repeatIntervalDays !== null && item.repeatIntervalDays === course.repeatIntervalDays && item.startDate > course.startDate
        && item.name === course.name && item.startTime === course.startTime && item.duration === course.duration
        && course.studentIds.length > 0 && people(item) === people(course) && pattern(item) === pattern(course)));
  }

  function planFuture(picks = [...chosen.values()]) {
    const parts = new Map(); // course row id -> { course, cutoff }
    picks.forEach(({ courseId, date }) => {
      sameCourseParts(findCourse(courseId)).forEach((course) => {
        const known = parts.get(course.id);
        if (!known || date < known.cutoff) parts.set(course.id, { course, cutoff: date });
      });
    });
    const rows = [];
    parts.forEach(({ course, cutoff }) => {
      const index = countCourseSlotsThrough(course, addDays(parseISODate(cutoff), -1));
      if (course.repeatCount !== null && index >= course.repeatCount) return;
      const count = course.repeatIntervalDays === null ? 1 : course.repeatCount === null ? Infinity : course.repeatCount - index;
      const first = toISODate(getCourseOccurrenceDate(course, index));
      const last = count === Infinity ? null : toISODate(getCourseOccurrenceDate(course, index + count - 1));
      let recorded = 0;
      for (let step = 0; step < Math.min(count, 800); step += 1) {
        const date = toISODate(getCourseOccurrenceDate(course, index + step));
        if (isRecorded(course, date)) recorded += 1;
        else if (date > toISODate(addDays(getScheduleToday(), 366))) break;
      }
      rows.push({ course, count, first, last, recorded });
    });
    return rows;
  }

  function planSingle(picks = [...chosen.values()]) {
    const rows = new Map();
    picks.forEach(({ courseId, date }) => {
      const row = rows.get(courseId) || { course: findCourse(courseId), dates: [], recorded: 0 };
      row.dates.push(date);
      if (isRecorded(row.course, date)) row.recorded += 1;
      rows.set(courseId, row);
    });
    return [...rows.values()].map((row) => ({ ...row, dates: row.dates.sort() }));
  }

  // ---------- Selection mode ----------
  function buildBar() {
    bar = createElement("div", "batch-bar");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "批量删除课程");
    const count = createElement("strong", "batch-count");
    count.setAttribute("aria-live", "polite");
    const make = (className, text, run) => {
      const item = createElement("button", className, text);
      item.type = "button";
      item.addEventListener("click", run);
      return item;
    };
    bar.append(count, make("batch-all", "", toggleAll), make("batch-remove", "删除", openDialog), make("batch-exit", "退出", exit));
    ($(".f-dock") || document.body).append(bar);
  }

  function selectable() {
    return cards().filter((card) => !card.closest(".month-day.is-outside-month"));
  }

  function toggleAll() {
    const all = selectable();
    const upcoming = all.filter((card) => !hasEnded(findCourse(card.dataset.courseId), card.dataset.occurrenceDate));
    const period = scheduleView === "week" ? "本周" : "本月";
    if (all.some((card) => chosen.has(cardKey(card))) && upcoming.every((card) => chosen.has(cardKey(card)))) {
      all.forEach((card) => chosen.delete(cardKey(card)));
    } else {
      upcoming.forEach((card) => chosen.set(cardKey(card), { courseId: card.dataset.courseId, date: card.dataset.occurrenceDate }));
      const skipped = all.length - upcoming.length;
      if (!all.length) showStatus(`${period}没有课`);
      else if (skipped) showStatus(upcoming.length ? `已跳过 ${skipped} 节上过的课，要删请单独点选` : `${period}的课都上过了，要删请单独点选`);
    }
    paint();
  }

  function toggle(card) {
    const key = cardKey(card);
    if (chosen.has(key)) chosen.delete(key);
    else chosen.set(key, { courseId: card.dataset.courseId, date: card.dataset.occurrenceDate });
    paint();
  }

  function paint() {
    cards().forEach((card) => {
      const picked = active && chosen.has(cardKey(card));
      let mark = card.querySelector(".batch-check");
      if (active && !mark) {
        mark = createElement("i", "batch-check");
        mark.setAttribute("aria-hidden", "true");
        card.append(mark);
      } else if (!active) mark?.remove();
      card.classList.toggle("is-batch-picked", picked);
      if (active) card.setAttribute("aria-pressed", String(picked));
      else card.removeAttribute("aria-pressed");
    });
    if (!active) return;
    const all = selectable();
    const upcoming = all.filter((card) => !hasEnded(findCourse(card.dataset.courseId), card.dataset.occurrenceDate));
    const allPicked = all.some((card) => chosen.has(cardKey(card))) && upcoming.every((card) => chosen.has(cardKey(card)));
    bar.querySelector(".batch-count").textContent = chosen.size ? `已选 ${chosen.size} 节` : "点课程来选";
    bar.querySelector(".batch-all").textContent = `${allPicked ? "取消" : "全选"}${scheduleView === "week" ? "本周" : "本月"}`;
    bar.querySelector(".batch-remove").disabled = !chosen.size;
  }

  function enter() {
    if (active || !viewAllowed()) return;
    clearCopyMode();
    setTouchTimelineEditing(false);
    active = true;
    if (!bar) buildBar();
    bar.hidden = false;
    document.body.classList.add("is-batch-deleting");
    button.setAttribute("aria-pressed", "true");
    paint();
  }

  function exit() {
    if (!active) return;
    active = false;
    chosen.clear();
    bar.hidden = true;
    document.body.classList.remove("is-batch-deleting");
    button.setAttribute("aria-pressed", "false");
    if (dialog()?.open) dialog().close();
    paint();
  }

  // Called by app.js after every redraw: other devices may have changed or removed a chosen lesson meanwhile.
  function refresh() {
    button.hidden = !viewAllowed();
    if (!active) return;
    if (!viewAllowed()) { exit(); return; }
    chosen.forEach(({ courseId, date }, key) => {
      const course = findCourse(courseId);
      if (!course || !courseOccursOnDate(course, parseISODate(date))) chosen.delete(key);
    });
    paint();
    if (dialog()?.open && !busy) { if (chosen.size) paintDialog(); else dialog().close(); }
  }

  // ---------- Confirmation ----------
  const dialog = () => $("#batchDeleteDialog");
  const mode = () => dialog().querySelector('input[name="batchDeleteMode"]:checked').value;

  function openDialog() {
    if (!chosen.size || busy) return;
    dialog().querySelector('input[value="single"]').checked = true;
    paintDialog();
    dialog().showModal();
  }

  function paintDialog() {
    const single = planSingle();
    const future = planFuture();
    const futureCount = future.reduce((total, row) => total + row.count, 0);
    $("#batchDeleteSummary").textContent = `已选 ${chosen.size} 节课。`;
    $("#batchSingleHint").textContent = `共 ${chosen.size} 节，同一门课的其他日期不变`;
    $("#batchFutureHint").textContent = futureCount === Infinity ? "从每门课选中的最早一节起，后面全部删除" : `共 ${futureCount} 节，从每门课选中的最早一节算起`;
    const isFuture = mode() === "future";
    const list = $("#batchDeleteList");
    const line = (course, text) => {
      const item = createElement("li");
      item.append(createElement("strong", "", course.name), createElement("span", "", text));
      return item;
    };
    if (isFuture) {
      const groups = new Map(); // parts of one course read as one line
      future.forEach((row) => {
        const id = `${row.course.name}|${[...row.course.studentIds].sort().join()}|${row.course.holidaySeriesId || row.course.startTime}`;
        const group = groups.get(id) || { course: row.course, count: 0, first: row.first, last: row.last };
        group.count += row.count;
        if (row.first < group.first) group.first = row.first;
        group.last = group.last === null || row.last === null ? null : row.last > group.last ? row.last : group.last;
        groups.set(id, group);
      });
      list.replaceChildren(...[...groups.values()].sort((a, b) => a.first.localeCompare(b.first)).map((group) => line(group.course,
        group.count === Infinity ? `${dayText(group.first)}起全部（没有结束日期）` : group.count === 1 ? `${dayText(group.first)}，1 节` : `${dayText(group.first)} 至 ${dayText(group.last)}，${group.count} 节`)));
    } else {
      list.replaceChildren(...single.sort((a, b) => a.dates[0].localeCompare(b.dates[0]) || a.course.startTime - b.course.startTime)
        .map((row) => line(row.course, `${formatTime(row.course.startTime)} · ${row.dates.map((date) => `${dayText(date)} ${weekdayText(date)}`).join("、")}`)));
    }
    const recorded = (isFuture ? future : single).reduce((total, row) => total + row.recorded, 0);
    const warning = $("#batchDeleteWarning");
    warning.hidden = !recorded;
    warning.textContent = `其中 ${recorded} 节已经上过或打过卡：会从课表删掉，打卡记录和已上次数保留。`;
    const confirm = $("#confirmBatchDelete");
    confirm.disabled = busy;
    confirm.textContent = busy ? "正在删除…" : isFuture && futureCount === Infinity ? "删除当天及后续" : `删除 ${isFuture ? futureCount : chosen.size} 节`;
  }

  // The one way to delete dates of a repeating course; also used by the course's own dialog in app.js.
  async function send(rows, isFuture) {
    const items = rows.map((row) => ({ course_id: row.course.id, version: row.course.version, dates: isFuture ? [row.first] : row.dates }));
    let response;
    try { response = await supabaseClient.rpc("delete_course_occurrences_batch", { p_items: items, p_mode: isFuture ? "future" : "single" }); }
    catch (error) { response = { error }; }
    if (!response.error) return { ids: response.data || [] };
    const stale = String(response.error.message || "").toLowerCase().includes("stale course");
    return { problem: stale ? "有课程刚被其他设备修改，一节都没删，请核对后重试"
      : response.error.code ? "删除失败，一节都没删，请稍后重试" // the database answered: nothing was deleted
      : "暂时无法确认删除结果，请核对课表后再操作" };
  }

  // For the dialog of a single course: what "删除当天及后续" would remove from this date on.
  function describeFuture(courseId, date) {
    const rows = planFuture([{ courseId, date }]);
    const count = rows.reduce((total, row) => total + row.count, 0);
    const last = rows.some((row) => row.last === null) ? null : rows.map((row) => row.last).sort().at(-1);
    return { count, text: count === Infinity ? "以后全部删除（没有结束日期），此前的课不变" : `共 ${count} 节，到 ${last ? dayText(last) : ""} 为止，此前的课不变` };
  }

  function removeFrom(courseId, date, isFuture) {
    const picks = [{ courseId, date }];
    return send(isFuture ? planFuture(picks) : planSingle(picks), isFuture);
  }

  async function removeChosen() {
    if (busy || !chosen.size || !canEdit) return;
    const isFuture = mode() === "future";
    const rows = isFuture ? planFuture() : planSingle();
    if (rows.length > 200 || (!isFuture && chosen.size > 400)) { showStatus("一次选得太多，请分几次删除"); return; }
    const removed = isFuture ? rows.reduce((total, row) => total + row.count, 0) : chosen.size;
    busy = true;
    paintDialog();
    const { ids, problem } = await send(rows, isFuture);
    busy = false;
    if (problem) {
      dialog().close();
      await loadSchedule({ quiet: true });
      showStatus(problem);
      return;
    }
    exit();
    await loadSchedule({ quiet: true });
    showStatus(removed === Infinity ? "当天及后续课程已删除" : `已删除 ${removed} 节课`, { label: "撤销", run: () => undo(ids) }, undoMs);
  }

  async function undo(ids) {
    const restore = (allow) => supabaseClient.rpc("restore_deleted_courses_batch", { p_ids: ids, p_allow_conflict: allow });
    let { error } = await restore(false);
    if (error?.code === "23P01") {
      if (!window.confirm("要恢复的课程和现有课程时间重叠，仍要全部恢复吗？")) return;
      ({ error } = await restore(true));
    }
    await loadSchedule({ quiet: true });
    showStatus(error ? (String(error.message).includes("already restored") ? "这批课程已经恢复过了" : "撤销失败，请刷新后重试") : "已撤销，这批课程全部恢复");
  }

  // ---------- Events ----------
  button.addEventListener("click", () => (active ? exit() : enter()));
  // While choosing, a press on the timetable only ticks lessons: no dragging, no new course, no course dialog.
  const onTimetable = (target) => target instanceof Element && target.closest("#scheduleGrid, #calendarOverview");
  window.addEventListener("pointerdown", (event) => { if (active && onTimetable(event.target)) event.stopPropagation(); }, true);
  window.addEventListener("click", (event) => {
    if (!active || !onTimetable(event.target) || event.target.closest(".month-day-number")) return;
    event.preventDefault();
    event.stopPropagation();
    const card = event.target.closest(cardSelector);
    if (card) toggle(card);
  }, true);
  window.addEventListener("keydown", (event) => {
    if (!active) return;
    if (event.key === "Escape" && !document.querySelector("dialog[open]")) { exit(); return; }
    if (onTimetable(event.target) && !["Tab", "Enter", " "].includes(event.key)) event.stopPropagation();
  }, true);
  dialog().addEventListener("change", paintDialog);
  dialog().addEventListener("cancel", (event) => { if (busy) event.preventDefault(); });
  $("#cancelBatchDelete").addEventListener("click", () => { if (!busy) dialog().close(); });
  $("#confirmBatchDelete").addEventListener("click", removeChosen);

  window.CourseBatchDelete = { refresh, describeFuture, removeFrom, undo, undoMs };
  refresh();
})();
