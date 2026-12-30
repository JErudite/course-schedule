const SUPABASE_URL = "https://dpjyjzszqmgakwtdhmwq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PyH98bSXQ2rSCzIfmLNN5w_4rTJ6P-x";

const days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
const defaultCourseColor = "#ffffff";
// Courses without a colour are drawn in this sage green so they stand out on the white grid.
const defaultCourseAccent = "#6f8a64";
const colorPalette = [
  { value: "", label: "自动 / 白色", color: "#ffffff" },
  { value: "#f44336", label: "红色", color: "#f44336" },
  { value: "#e91e63", label: "玫红", color: "#e91e63" },
  { value: "#9c27b0", label: "紫色", color: "#9c27b0" },
  { value: "#673ab7", label: "深紫", color: "#673ab7" },
  { value: "#3f51b5", label: "靛蓝", color: "#3f51b5" },
  { value: "#2196f3", label: "蓝色", color: "#2196f3" },
  { value: "#00a6a6", label: "青色", color: "#00a6a6" },
  { value: "#4caf50", label: "绿色", color: "#4caf50" },
  { value: "#8bc34a", label: "浅绿", color: "#8bc34a" },
  { value: "#ffc107", label: "黄色", color: "#ffc107" },
  { value: "#ff9800", label: "橙色", color: "#ff9800" },
  { value: "#795548", label: "棕色", color: "#795548" },
  { value: "#607d8b", label: "灰蓝", color: "#607d8b" },
];
const petCatalog = [
  { id: "cat", name: "猫咪", mood: "开心", image: "assets/pets/cat.gif" },
  { id: "dog", name: "小狗", mood: "兴奋", image: "assets/pets/dog.gif" },
  { id: "rabbit", name: "兔子", mood: "活泼", image: "assets/pets/rabbit.gif" },
  { id: "hamster", name: "小鼠", mood: "满足", image: "assets/pets/hamster.gif" },
  { id: "fox", name: "花栗鼠", mood: "害羞", image: "assets/pets/fox.gif" },
  { id: "panda", name: "企鹅", mood: "元气", image: "assets/pets/panda.gif" },
  { id: "bear", name: "小熊", mood: "友好", image: "assets/pets/bear.gif" },
  { id: "frog", name: "小龟", mood: "惊喜", image: "assets/pets/frog.gif" },
  { id: "lion", name: "狮子", mood: "勇敢", image: "assets/pets/lion.gif" },
  { id: "tiger", name: "老虎", mood: "威风", image: "assets/pets/tiger.gif" },
  { id: "leopard", name: "花豹", mood: "敏捷", image: "assets/pets/leopard.gif" },
  { id: "elephant", name: "大象", mood: "温柔", image: "assets/pets/elephant.gif" },
  { id: "giraffe", name: "长颈鹿", mood: "优雅", image: "assets/pets/giraffe.gif" },
  { id: "zebra", name: "斑马", mood: "清爽", image: "assets/pets/zebra.gif" },
  { id: "monkey", name: "小猴", mood: "机灵", image: "assets/pets/monkey.gif" },
  { id: "gorilla", name: "大猩猩", mood: "可靠", image: "assets/pets/gorilla.gif" },
  { id: "giant-panda", name: "大熊猫", mood: "憨萌", image: "assets/pets/giant-panda.gif" },
  { id: "red-panda", name: "小熊猫", mood: "俏皮", image: "assets/pets/red-panda.gif" },
  { id: "koala", name: "考拉", mood: "慵懒", image: "assets/pets/koala.gif" },
  { id: "kangaroo", name: "袋鼠", mood: "活力", image: "assets/pets/kangaroo.gif" },
  { id: "alpaca", name: "羊驼", mood: "软绵", image: "assets/pets/alpaca.gif" },
  { id: "deer", name: "小鹿", mood: "灵动", image: "assets/pets/deer.gif" },
  { id: "hippo", name: "河马", mood: "敦厚", image: "assets/pets/hippo.gif" },
  { id: "rhino", name: "犀牛", mood: "稳重", image: "assets/pets/rhino.gif" },
  { id: "crocodile", name: "鳄鱼", mood: "淘气", image: "assets/pets/crocodile.gif" },
  { id: "polar-bear", name: "北极熊", mood: "清凉", image: "assets/pets/polar-bear.gif" },
  { id: "seal", name: "海豹", mood: "圆润", image: "assets/pets/seal.gif" },
  { id: "dolphin", name: "海豚", mood: "聪明", image: "assets/pets/dolphin.gif" },
  { id: "flamingo", name: "火烈鸟", mood: "优美", image: "assets/pets/flamingo.gif" },
  { id: "peacock", name: "孔雀", mood: "闪耀", image: "assets/pets/peacock.gif" },
  { id: "parrot", name: "鹦鹉", mood: "健谈", image: "assets/pets/parrot.gif" },
  { id: "owl", name: "猫头鹰", mood: "睿智", image: "assets/pets/owl.gif" },
  { id: "raccoon", name: "浣熊", mood: "好奇", image: "assets/pets/raccoon.gif" },
  { id: "camel", name: "骆驼", mood: "坚韧", image: "assets/pets/camel.gif" },
  { id: "wolf", name: "小狼", mood: "坚定", image: "assets/pets/wolf.gif" },
  { id: "snake", name: "小蛇", mood: "神秘", image: "assets/pets/snake.gif" },
  { id: "milk_dragon", name: "奶龙", mood: "软萌", image: "assets/pets/milk-dragon.gif", adminOnly: true },
];
const timelineStart = 6 * 60;
const timelineEnd = 24 * 60;
const snapMinutes = 5;
const slotCount = (timelineEnd - timelineStart) / snapMinutes;
const repeatPresets = new Set([1, 7]);
const studentSortModes = new Set(["manual", "surname", "remaining-asc", "remaining-desc", "class"]);
const scheduleTimeZone = "Asia/Shanghai";
const officialHolidaySchedules = {
  2025: {
    source: "国务院办公厅关于2025年部分节假日安排的通知",
    sourceUrl: "https://www.gov.cn/zhengce/content/202411/content_6986382.htm",
    holidays: [
      { name: "元旦", start: "2025-01-01", end: "2025-01-01" },
      { name: "春节", start: "2025-01-28", end: "2025-02-04" },
      { name: "清明节", start: "2025-04-04", end: "2025-04-06" },
      { name: "劳动节", start: "2025-05-01", end: "2025-05-05" },
      { name: "端午节", start: "2025-05-31", end: "2025-06-02" },
      { name: "国庆节、中秋节", start: "2025-10-01", end: "2025-10-08" },
    ],
    workdays: ["2025-01-26", "2025-02-08", "2025-04-27", "2025-09-28", "2025-10-11"],
  },
  2026: {
    source: "国务院办公厅关于2026年部分节假日安排的通知",
    sourceUrl: "https://www.gov.cn/zhengce/content/202511/content_7047090.htm",
    holidays: [
      { name: "元旦", start: "2026-01-01", end: "2026-01-03" },
      { name: "春节", start: "2026-02-15", end: "2026-02-23" },
      { name: "清明节", start: "2026-04-04", end: "2026-04-06" },
      { name: "劳动节", start: "2026-05-01", end: "2026-05-05" },
      { name: "端午节", start: "2026-06-19", end: "2026-06-21" },
      { name: "中秋节", start: "2026-09-25", end: "2026-09-27" },
      { name: "国庆节", start: "2026-10-01", end: "2026-10-07" },
    ],
    workdays: ["2026-01-04", "2026-02-14", "2026-02-28", "2026-05-09", "2026-09-20", "2026-10-10"],
  },
  2027: {
    source: "国务院办公厅关于2027年部分节假日安排的通知",
    sourceUrl: "https://www.gov.cn/zhengce/content/202611/content_7085101.htm",
    holidays: [
      { name: "元旦", start: "2027-01-01", end: "2027-01-03" },
      { name: "春节", start: "2027-02-05", end: "2027-02-13" },
      { name: "清明节", start: "2027-04-03", end: "2027-04-05" },
      { name: "劳动节", start: "2027-05-01", end: "2027-05-05" },
      { name: "端午节", start: "2027-06-09", end: "2027-06-09" },
      { name: "中秋节", start: "2027-09-15", end: "2027-09-15" },
      { name: "国庆节", start: "2027-10-01", end: "2027-10-07" },
    ],
    workdays: ["2027-01-31", "2027-02-14", "2027-05-08", "2027-09-26", "2027-10-09"],
  },
};
// Years the State Council has not announced yet (each November it publishes the next year). Only the days fixed by
// 《全国年节及纪念日放假办法》(国务院令第795号) are listed; bridge days and make-up workdays are unknown until then.
// When a notice comes out, add the year to officialHolidaySchedules above: it takes precedence over this table.
const statutoryHolidaySchedules = {
  2028: [
    { name: "元旦", start: "2028-01-01", end: "2028-01-01" },
    { name: "春节", start: "2028-01-25", end: "2028-01-28" },
    { name: "清明节", start: "2028-04-04", end: "2028-04-04" },
    { name: "劳动节", start: "2028-05-01", end: "2028-05-02" },
    { name: "端午节", start: "2028-05-28", end: "2028-05-28" },
    { name: "国庆节", start: "2028-10-01", end: "2028-10-02" },
    { name: "国庆节、中秋节", start: "2028-10-03", end: "2028-10-03" },
  ],
  2029: [
    { name: "元旦", start: "2029-01-01", end: "2029-01-01" },
    { name: "春节", start: "2029-02-12", end: "2029-02-15" },
    { name: "清明节", start: "2029-04-04", end: "2029-04-04" },
    { name: "劳动节", start: "2029-05-01", end: "2029-05-02" },
    { name: "端午节", start: "2029-06-16", end: "2029-06-16" },
    { name: "中秋节", start: "2029-09-22", end: "2029-09-22" },
    { name: "国庆节", start: "2029-10-01", end: "2029-10-03" },
  ],
  2030: [
    { name: "元旦", start: "2030-01-01", end: "2030-01-01" },
    { name: "春节", start: "2030-02-02", end: "2030-02-05" },
    { name: "清明节", start: "2030-04-05", end: "2030-04-05" },
    { name: "劳动节", start: "2030-05-01", end: "2030-05-02" },
    { name: "端午节", start: "2030-06-05", end: "2030-06-05" },
    { name: "中秋节", start: "2030-09-12", end: "2030-09-12" },
    { name: "国庆节", start: "2030-10-01", end: "2030-10-03" },
  ],
};
// Shenzhen school breaks, shown next to the public holidays (labels only: lessons are never moved or cancelled).
// 《深圳市2026-2027学年普通中小学校校历》 https://szeb.sz.gov.cn/home/xxgk/zdlyxxgkzl/ywjy/content/post_12783898.html
// It gives the first day for each stage and the day school reopens; add the next school year when it is published (May).
const schoolBreaks = [
  { name: "寒假", primaryStart: "2027-01-23", seniorStart: "2027-01-30", reopen: "2027-02-22" },
];
const scheduleViews = new Set(["week", "month", "year"]);
const pageFontSizeMinimum = 80;
const pageFontSizeMaximum = 130;
const pageFontSizeStep = 5;
const defaultPageFontSize = 100;
const pageFontSizeStorageKey = "page-font-size";

let scheduleToday = getScheduleToday();
let currentWeekStart = startOfWeek(scheduleToday);
let selectedWeekStart = new Date(currentWeekStart);
let selectedCalendarDate = new Date(scheduleToday);
let scheduleView = "week";
let weekOverviewYear = getISOWeekYear(selectedWeekStart);
let yearPickerStart = selectedCalendarDate.getFullYear() - 5;
let selectedCourseId = null;
let selectedOccurrenceDate = null;
let formMode = "view";
let schedule = [];
let students = [];
let currentUser = null;
let canEdit = false;
let touchTimelineEditing = false;

function isPhoneTimelineDevice() {
  // Phones and tablets browse the timeline by swiping, so dragging courses there needs the
  // explicit edit switch (iPad included since 2026-10-09). Computers, even with a touch
  // screen, keep direct dragging. iPadOS can identify as a Mac with touch points.
  const ua = navigator.userAgent || "";
  if (/iPhone|iPod|iPad|Android|Windows Phone|Tablet|PlayBook|Silk/i.test(ua)) return true;
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return true;
  return navigator.userAgentData?.mobile === true;
}

function allowsTimelineGesture(event) {
  return canEdit && (!isPhoneTimelineDevice() || touchTimelineEditing);
}

function setTouchTimelineEditing(enabled) {
  touchTimelineEditing = Boolean(enabled && canEdit && isPhoneTimelineDevice());
  document.body.classList.toggle("phone-timeline", isPhoneTimelineDevice());
  document.body.classList.toggle("touch-timeline-editing", touchTimelineEditing);
  const button = document.querySelector("#toggleTouchTimelineEditing");
  if (button) {
    button.setAttribute("aria-pressed", String(touchTimelineEditing));
    button.textContent = touchTimelineEditing ? "结束排课编辑，恢复滑动" : "开启排课编辑";
  }
}
let realtimeChannel = null;
let realtimeAssignmentChannel = null;
let realtimeStudentChannel = null;
let realtimeBattleChannel = null;
let realtimeAttendanceChannel = null;
let realtimeCoinShopChannel = null;
let selectedStudentId = null;
let statusTimer = null;
let copiedCourse = null;
let isPastingCourse = false;
let petFoods = [];
let petDetailReturnView = "schedule";
let petLeaderboardReturnView = "schedule";
let petLeaderboard = [];
let adminPetComparison = null;
let petBattleHistory = [];
let selectedBattleHistoryStudentId = null;
let dailyPetBattleCount = 0;
let challengeRecords = [];
let questionBank = [];
let questionBanks = [];
let availableChallengeBanks = [];
let holidayPreview = null;
let holidayBusy = false;
let importedQuestions = [];
let questionImportFileName = "";
let challengeState = {
  reviewMode: false,
  mode: "level",
  modeChosen: false,
  summary: null,
  questionType: "choice",
  sessionLimit: 10,
  type: "choice",
  bankId: "",
  bankName: "",
  sessionId: null,
  attemptId: null,
  sessionAnswered: 0,
  sessionRemaining: 10,
  dailyAttempts: 0,
  dailyRemaining: 50,
  choiceStreak: 0,
  answered: false,
};
let studentSortMode = "manual";
let petSortMode = "manual";
let pageFontSize = defaultPageFontSize;
let draggedStudentId = null;
let attendanceRecords = [];
const attendanceCache = new Map();
// Attendance drawn on the schedule itself: ISO date -> Map("courseId|studentId" -> status).
const scheduleAttendance = new Map();
const scheduleAttendanceLoaded = new Set();
// Bumped whenever records may have changed; responses fetched under an older value are dropped.
let scheduleAttendanceGeneration = 0;
// Attendance saves in flight, one key per course/student/date. Only that row waits; the rest of the
// dialog stays usable (the old single lock greyed every button for a whole round trip).
const attendancePending = new Set();
let attendanceAllRunning = false;
const attendanceKey = (courseId, studentId, isoDate) => `${courseId}|${studentId}|${isoDate}`;
let attendanceHistoryRows = null;
let todayAttendanceSummary = null;
let todayAttendanceRequest = 0;
let attendanceHistory = [];
let expandedAttendanceDate = null;
// A past date expanded in the history list keeps its own records; the section above stays on its date.
let historyDetailRecords = [];
let historyDetailLoading = false;
let historyDetailRequest = 0;
let historyDetailDate = null;
let attendanceLoading = false;
let attendanceLoadRequest = 0;
let selectedAttendanceDate = "";
let attendanceBusy = false;
let courseConflictResolver = null;
let coinShopProducts = [];
let selectedCoinShopProductId = null;
let selectedCoinShopPurchaseId = null;
let coinShopPreviewUrl = null;
let autoFocusedScheduleDate = "";
let yearViewAutoScrollPending = false;

const grid = document.querySelector("#scheduleGrid");
const scheduleScroll = document.querySelector("#scheduleScroll");
const weekLabel = document.querySelector("#weekLabel");
const weekRange = document.querySelector("#weekRange");
const weekOverviewDialog = document.querySelector("#weekOverviewDialog");
const weekThumbnailGrid = document.querySelector("#weekThumbnailGrid");
const periodOverviewEyebrow = document.querySelector("#periodOverviewEyebrow");
const periodOverviewTitle = document.querySelector("#weekOverviewTitle");
const periodOverviewYear = document.querySelector("#weekOverviewYear");
const periodYearJumpForm = document.querySelector("#periodYearJumpForm");
const periodYearInput = document.querySelector("#periodYearInput");
const periodYearJumpText = document.querySelector("#periodYearJumpText");
const periodYearJumpHint = document.querySelector("#periodYearJumpHint");
const scheduleViewSwitcher = document.querySelector("#scheduleViewSwitcher");
const pageFontSizeInput = document.querySelector("#pageFontSizeInput");
const pageFontSizeValue = document.querySelector("#pageFontSizeValue");
const resetPageFontSize = document.querySelector("#resetPageFontSize");
const calendarOverview = document.querySelector("#calendarOverview");
const occurrencePeriodLabel = document.querySelector("#occurrencePeriodLabel");
const dialog = document.querySelector("#courseDialog");
const courseForm = document.querySelector("#courseForm");
const dialogDetails = document.querySelector("#dialogDetails");
const dialogCourseActions = document.querySelector("#dialogCourseActions");
const dayStartInput = document.querySelector("#courseStartDateInput");
const startTimeInput = document.querySelector("#courseStartTimeInput");
const durationInput = document.querySelector("#courseDurationInput");
const repeatInput = document.querySelector("#courseRepeatInput");
const repeatDaysInput = document.querySelector("#courseRepeatDaysInput");
const customRepeatField = document.querySelector("#customRepeatField");
const customWeekdayField = document.querySelector("#customWeekdayField");
const repeatStopInput = document.querySelector("#courseRepeatStopInput");
const repeatStopField = document.querySelector("#repeatStopField");
const repeatCountInput = document.querySelector("#courseRepeatCountInput");
const repeatCountField = document.querySelector("#repeatCountField");
const repeatEndDateInput = document.querySelector("#courseRepeatEndDateInput");
const repeatEndDateField = document.querySelector("#repeatEndDateField");
const courseColorInput = document.querySelector("#courseColorInput");
const saveCourseButton = document.querySelector("#saveCourse");
const statusMessage = document.querySelector("#statusMessage");
const authButton = document.querySelector("#authButton");
const appShell = document.querySelector("#appShell");
const loginScreen = document.querySelector("#loginScreen");
const loginForm = document.querySelector("#loginForm");
const loginSubmit = document.querySelector("#loginSubmit");
const loginError = document.querySelector("#loginError");
const deleteDialog = document.querySelector("#deleteDialog");
const confirmDeleteButton = document.querySelector("#confirmDelete");
const courseConflictDialog = document.querySelector("#courseConflictDialog");
const studentForm = document.querySelector("#studentForm");
const addStudentButton = document.querySelector("#addStudentButton");
const deleteStudentDialog = document.querySelector("#deleteStudentDialog");
const confirmDeleteStudentButton = document.querySelector("#confirmDeleteStudent");
const lessonSummary = document.querySelector("#lessonSummary");
const scheduleSection = document.querySelector("#scheduleSection");
const adminHub = document.querySelector("#adminHub");
const studentManagementPage = document.querySelector("#studentManagementPage");
const attendanceManagementPage = document.querySelector("#attendanceManagementPage");
const petManagementPage = document.querySelector("#petManagementPage");
const petBattleHistoryPage = document.querySelector("#petBattleHistoryPage");
const petDetailPage = document.querySelector("#petDetailPage");
const petLeaderboardPage = document.querySelector("#petLeaderboardPage");
const coinShopPage = document.querySelector("#coinShopPage");
const studentChallengePage = document.querySelector("#studentChallengePage");
const challengeRecordsPage = document.querySelector("#challengeRecordsPage");
const questionBankPage = document.querySelector("#questionBankPage");
const questionReviewPage = document.querySelector("#questionReviewPage");
const pageFooter = document.querySelector("#pageFooter");
const copyModeBar = document.querySelector("#copyModeBar");
const visitorPet = document.querySelector("#visitorPet");

if (!window.supabase) {
  setSyncState("offline", "连接组件加载失败");
  showStatus("连接组件加载失败，请刷新页面重试");
  throw new Error("Supabase client library failed to load");
}

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    detectSessionInUrl: false,
    autoRefreshToken: true,
  },
});

function startOfWeek(date) {
  const result = new Date(date);
  const day = result.getDay() || 7;
  result.setDate(result.getDate() - day + 1);
  result.setHours(0, 0, 0, 0);
  return result;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function sameDay(first, second) {
  return first.getFullYear() === second.getFullYear()
    && first.getMonth() === second.getMonth()
    && first.getDate() === second.getDate();
}

function sameMonth(first, second) {
  return first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth();
}

function sameYear(first, second) {
  return first.getFullYear() === second.getFullYear();
}

function parseISODate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toISODate(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function getOfficialDayInfo(date) {
  const isoDate = toISODate(date);
  const scheduleForYear = officialHolidaySchedules[date.getFullYear()];
  if (!scheduleForYear) {
    const statutory = statutoryHolidaySchedules[date.getFullYear()]?.find((item) => isoDate >= item.start && isoDate <= item.end);
    return statutory ? { type: "holiday", name: statutory.name, label: "休", provisional: true } : null;
  }
  if (scheduleForYear.workdays.includes(isoDate)) {
    return { type: "workday", name: "调休上班", label: "班" };
  }
  const holiday = scheduleForYear.holidays.find((item) => isoDate >= item.start && isoDate <= item.end);
  return holiday ? { type: "holiday", name: holiday.name, label: "休" } : null;
}

function getSchoolBreakInfo(date) {
  const isoDate = toISODate(date);
  const item = schoolBreaks.find((entry) => isoDate >= entry.primaryStart && isoDate <= entry.reopen);
  if (!item) return null;
  if (isoDate === item.reopen) return { type: "reopen", label: "开学", title: "深圳中小学开学" };
  const everyone = isoDate >= item.seniorStart;
  const title = everyone ? `深圳中小学${item.name}` : `深圳小学、初中${item.name}（高中未放）`;
  if (isoDate === item.primaryStart) return { type: "break", label: `小初${item.name}开始`, title };
  if (isoDate === item.seniorStart) return { type: "break", label: `高中${item.name}开始`, title };
  if (toISODate(addDays(date, 1)) === item.reopen) return { type: "break", label: `${item.name}最后一天`, title };
  return { type: "break", label: everyone ? item.name : `小初${item.name}`, title };
}

function createSchoolBreakTag(info) {
  const tag = createElement("span", `school-break-tag is-${info.type}`, info.label);
  tag.title = info.title;
  return tag;
}

function getMonthCalendarStart(date) {
  return startOfWeek(new Date(date.getFullYear(), date.getMonth(), 1));
}

function getMonthCalendarEnd(date) {
  return addDays(getMonthCalendarStart(date), 41);
}

function daysBetween(first, second) {
  return Math.round((startOfDay(second) - startOfDay(first)) / (24 * 60 * 60 * 1000));
}

function startOfDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function getScheduleToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: scheduleTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return new Date(Number(values.year), Number(values.month) - 1, Number(values.day));
}

function getAcademicPeriod(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  let academicStartYear;
  let semesterName;

  if (month === 0) {
    academicStartYear = year - 1;
    semesterName = "秋季学期";
  } else if (month >= 7) {
    academicStartYear = year;
    semesterName = "秋季学期";
  } else {
    academicStartYear = year - 1;
    semesterName = "春季学期";
  }

  return `${academicStartYear} - ${academicStartYear + 1} 学年 · ${semesterName}`;
}

function updateAcademicPeriod() {
  document.querySelector("#termLabel").textContent = getAcademicPeriod(scheduleToday);
}

function refreshCurrentDate() {
  const nextToday = getScheduleToday();
  if (sameDay(nextToday, scheduleToday)) return;

  const wasShowingCurrentPeriod = scheduleView === "week"
    ? sameDay(selectedWeekStart, currentWeekStart)
    : scheduleView === "month"
      ? sameMonth(selectedCalendarDate, scheduleToday)
      : sameYear(selectedCalendarDate, scheduleToday);
  scheduleToday = nextToday;
  currentWeekStart = startOfWeek(scheduleToday);
  if (wasShowingCurrentPeriod) {
    selectedCalendarDate = new Date(scheduleToday);
    selectedWeekStart = new Date(currentWeekStart);
  }
  updateAcademicPeriod();
  dailyPetBattleCount = 0;
  renderSchedule();
  if (!canEdit && !petDetailPage.hidden) loadDailyPetBattleCount().then(renderPetDetail);
  if (weekOverviewDialog.open) renderSchedulePeriodOverview();
}

function startDateAutoRefresh() {
  updateAcademicPeriod();
  window.setInterval(refreshCurrentDate, 60 * 1000);
  window.setInterval(() => {
    if (!currentUser) return;
    if (scheduleView === "week") renderNowLine();
    refreshCourseTimeStates();
  }, 60 * 1000);
  window.addEventListener("focus", refreshCurrentDate);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshCurrentDate();
  });
}

function formatMonthDay(date) {
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatFullDate(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatTime(minutes) {
  const normalizedMinutes = ((minutes % (24 * 60)) + (24 * 60)) % (24 * 60);
  const hour = Math.floor(normalizedMinutes / 60);
  const minute = normalizedMinutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function parseTime(value) {
  const [hour, minute] = value.split(":").map(Number);
  return hour * 60 + minute;
}

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} 分钟`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours} 小时 ${remainder} 分钟` : `${hours} 小时`;
}

function getRepeatDescription(interval, count = null, endDate = null, repeatWeekdays = []) {
  if (interval === null) return "不重复";
  let description;
  if (repeatWeekdays.length) description = `每${repeatWeekdays.map((weekday) => days[weekday - 1]).join("、")}重复`;
  else if (interval === 1) description = "每天重复";
  else if (interval === 7) description = "每周重复";
  else description = `每 ${interval} 天重复`;
  if (endDate) return `${description} · 至 ${formatFullDate(parseISODate(endDate))}`;
  return count === null ? `${description} · 持续` : `${description} · 共 ${count} 次`;
}

function getWeekNumber(date) {
  const isoDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = isoDate.getUTCDay() || 7;
  isoDate.setUTCDate(isoDate.getUTCDate() + 4 - weekday);
  const isoYearStart = new Date(Date.UTC(isoDate.getUTCFullYear(), 0, 1));
  return Math.ceil(((isoDate - isoYearStart) / (24 * 60 * 60 * 1000) + 1) / 7);
}

function getISOWeekYear(date) {
  const isoDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = isoDate.getUTCDay() || 7;
  isoDate.setUTCDate(isoDate.getUTCDate() + 4 - weekday);
  return isoDate.getUTCFullYear();
}

function getISOWeeksInYear(year) {
  return getWeekNumber(new Date(year, 11, 28));
}

function getISOWeekStart(year, weekNumber) {
  const firstWeekStart = startOfWeek(new Date(year, 0, 4));
  return addDays(firstWeekStart, (weekNumber - 1) * 7);
}

function renderWeekOverview() {
  const totalWeeks = getISOWeeksInYear(weekOverviewYear);
  periodOverviewEyebrow.textContent = "全年周次";
  periodOverviewTitle.textContent = `${weekOverviewYear} 年周次总览`;
  periodOverviewYear.textContent = `${weekOverviewYear} 年`;
  periodYearInput.value = String(weekOverviewYear);
  periodYearJumpText.textContent = "定位年份";
  periodYearJumpHint.textContent = "输入年份后选择对应周次";
  weekThumbnailGrid.className = "week-thumbnail-grid is-week-picker";
  weekThumbnailGrid.setAttribute("aria-label", `${weekOverviewYear}年全年周次列表`);
  weekThumbnailGrid.replaceChildren();

  for (let number = 1; number <= totalWeeks; number += 1) {
    const start = getISOWeekStart(weekOverviewYear, number);
    const end = addDays(start, 6);
    const button = createElement("button", "week-thumbnail");
    button.type = "button";
    button.dataset.week = String(number);
    button.classList.toggle("is-current", sameDay(start, currentWeekStart));
    button.classList.toggle("is-selected", sameDay(start, selectedWeekStart));
    button.setAttribute("aria-label", `选择第 ${number} 周，${formatMonthDay(start)}至${formatMonthDay(end)}`);

    const miniature = createElement("span", "week-miniature");
    miniature.setAttribute("aria-hidden", "true");
    for (let day = 0; day < 7; day += 1) miniature.append(createElement("i"));
    button.append(
      createElement("strong", "", `第 ${number} 周`),
      createElement("small", "", `${start.getMonth() + 1}/${start.getDate()} - ${end.getMonth() + 1}/${end.getDate()}`),
      miniature,
    );
    button.addEventListener("click", () => {
      selectedWeekStart = start;
      selectedCalendarDate = new Date(start);
      renderSchedule();
      weekOverviewDialog.close();
    });
    weekThumbnailGrid.append(button);
  }
}

function renderMonthOverview() {
  periodOverviewEyebrow.textContent = "全年月份";
  periodOverviewTitle.textContent = `${weekOverviewYear} 年月份总览`;
  periodOverviewYear.textContent = `${weekOverviewYear} 年`;
  periodYearInput.value = String(weekOverviewYear);
  periodYearJumpText.textContent = "定位年份";
  periodYearJumpHint.textContent = "输入年份后选择要查看的月份";
  weekThumbnailGrid.className = "week-thumbnail-grid period-thumbnail-grid is-month-picker";
  weekThumbnailGrid.setAttribute("aria-label", `${weekOverviewYear}年月份列表`);
  weekThumbnailGrid.replaceChildren();

  for (let month = 0; month < 12; month += 1) {
    const monthDate = new Date(weekOverviewYear, month, 1);
    const monthEnd = new Date(weekOverviewYear, month + 1, 0);
    const courseCount = getOccurrencesBetween(monthDate, monthEnd).length;
    const button = createElement("button", "week-thumbnail period-thumbnail");
    button.type = "button";
    button.classList.toggle("is-current", sameMonth(monthDate, scheduleToday));
    button.classList.toggle("is-selected", sameMonth(monthDate, selectedCalendarDate));
    button.setAttribute("aria-label", `选择${weekOverviewYear}年${month + 1}月${courseCount ? `，共${courseCount}节课` : ""}`);
    button.append(
      createElement("strong", "", `${month + 1} 月`),
      createElement("small", "", courseCount ? `${courseCount} 节课` : "暂无课程"),
      createElement("span", "period-thumbnail-line"),
    );
    button.addEventListener("click", () => {
      selectedCalendarDate = new Date(monthDate);
      selectedWeekStart = startOfWeek(selectedCalendarDate);
      renderSchedule();
      weekOverviewDialog.close();
    });
    weekThumbnailGrid.append(button);
  }
}

function renderYearOverview() {
  const rangeEnd = yearPickerStart + 11;
  periodOverviewEyebrow.textContent = "年份选择";
  periodOverviewTitle.textContent = "选择要查看的年份";
  periodOverviewYear.textContent = `${yearPickerStart} - ${rangeEnd}`;
  periodYearInput.value = String(selectedCalendarDate.getFullYear());
  periodYearJumpText.textContent = "直接跳转";
  periodYearJumpHint.textContent = "可直接输入年份，或从下方年份中选择";
  weekThumbnailGrid.className = "week-thumbnail-grid period-thumbnail-grid is-year-picker";
  weekThumbnailGrid.setAttribute("aria-label", `${yearPickerStart}年至${rangeEnd}年列表`);
  weekThumbnailGrid.replaceChildren();

  for (let offset = 0; offset < 12; offset += 1) {
    const year = yearPickerStart + offset;
    const yearStart = new Date(year, 0, 1);
    const yearEnd = new Date(year, 11, 31);
    const courseCount = getOccurrencesBetween(yearStart, yearEnd).length;
    const isCurrentYear = year === scheduleToday.getFullYear();
    const button = createElement("button", "week-thumbnail period-thumbnail year-thumbnail");
    button.type = "button";
    button.classList.toggle("is-current", isCurrentYear);
    button.classList.toggle("is-selected", year === selectedCalendarDate.getFullYear());
    button.setAttribute("aria-label", `选择${year}年${courseCount ? `，共${courseCount}节课` : "，暂无课程"}`);
    button.append(
      createElement("strong", "", `${year} 年`),
      createElement("small", "", courseCount
        ? `${isCurrentYear ? "今年 · " : ""}${courseCount} 节课`
        : (isCurrentYear ? "今年 · 暂无课程" : "暂无课程")),
      createElement("span", "period-thumbnail-line"),
    );
    button.addEventListener("click", () => {
      selectedCalendarDate = new Date(year, 0, 1);
      selectedWeekStart = startOfWeek(selectedCalendarDate);
      renderSchedule();
      weekOverviewDialog.close();
    });
    weekThumbnailGrid.append(button);
  }
}

function renderSchedulePeriodOverview() {
  if (scheduleView === "month") {
    renderMonthOverview();
    return;
  }
  if (scheduleView === "year") {
    renderYearOverview();
    return;
  }
  renderWeekOverview();
}

function openSchedulePeriodOverview() {
  if (scheduleView === "week") {
    weekOverviewYear = getISOWeekYear(selectedWeekStart);
  } else if (scheduleView === "month") {
    weekOverviewYear = selectedCalendarDate.getFullYear();
  } else {
    yearPickerStart = selectedCalendarDate.getFullYear() - 5;
  }
  renderSchedulePeriodOverview();
  weekOverviewDialog.showModal();
  window.requestAnimationFrame(() => {
    weekThumbnailGrid.querySelector(".week-thumbnail.is-selected")?.scrollIntoView({ block: "center" });
  });
}

function setScheduleView(nextView) {
  if (!scheduleViews.has(nextView) || nextView === scheduleView) return;
  if (nextView === "year") yearViewAutoScrollPending = true;
  scheduleView = nextView;
  if (scheduleView === "week") selectedWeekStart = startOfWeek(selectedCalendarDate);
  renderSchedule();
}

function shiftSelectedSchedulePeriod(amount) {
  if (scheduleView === "week") {
    selectedWeekStart = addDays(selectedWeekStart, amount * 7);
    selectedCalendarDate = new Date(selectedWeekStart);
  } else if (scheduleView === "month") {
    selectedCalendarDate = new Date(selectedCalendarDate.getFullYear(), selectedCalendarDate.getMonth() + amount, 1);
    selectedWeekStart = startOfWeek(selectedCalendarDate);
  } else {
    selectedCalendarDate = new Date(selectedCalendarDate.getFullYear() + amount, selectedCalendarDate.getMonth(), 1);
    selectedWeekStart = startOfWeek(selectedCalendarDate);
  }
  renderSchedule();
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function normalizePageFontSize(value) {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return defaultPageFontSize;
  const clampedValue = clamp(numericValue, pageFontSizeMinimum, pageFontSizeMaximum);
  return Math.round(clampedValue / pageFontSizeStep) * pageFontSizeStep;
}

function setPageFontSize(value, { persist = true } = {}) {
  pageFontSize = normalizePageFontSize(value);
  document.documentElement.style.setProperty("--page-font-scale", String(pageFontSize / 100));
  document.documentElement.dataset.pageFontSize = String(pageFontSize);
  pageFontSizeInput.value = String(pageFontSize);
  pageFontSizeInput.setAttribute("aria-valuetext", `${pageFontSize}%`);
  pageFontSizeValue.value = `${pageFontSize}%`;
  resetPageFontSize.hidden = pageFontSize === defaultPageFontSize;

  if (!persist) return;
  if (pageFontSize === defaultPageFontSize) {
    window.localStorage.removeItem(pageFontSizeStorageKey);
  } else {
    window.localStorage.setItem(pageFontSizeStorageKey, String(pageFontSize));
  }
}

function getCourseEnd(course) {
  return course.startTime + course.duration;
}

function gcd(first, second) {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b) [a, b] = [b, a % b];
  return a;
}

function lcm(first, second) {
  return Math.abs(first * second) / gcd(first, second);
}

function getISOWeekday(date) {
  return date.getDay() || 7;
}

function normalizeRepeatWeekdays(values = []) {
  return [...new Set(values.map(Number).filter((value) => Number.isInteger(value) && value >= 1 && value <= 7))]
    .sort((first, second) => first - second);
}

function countWeekdayOccurrences(startDate, endDate, repeatWeekdays) {
  const weekdays = normalizeRepeatWeekdays(repeatWeekdays);
  const difference = daysBetween(startDate, endDate);
  if (difference < 0 || weekdays.length === 0) return 0;
  const totalDays = difference + 1;
  const fullWeeks = Math.floor(totalDays / 7);
  const remainder = totalDays % 7;
  const startWeekday = getISOWeekday(startDate);
  return fullWeeks * weekdays.length
    + weekdays.filter((weekday) => ((weekday - startWeekday + 7) % 7) < remainder).length;
}

function getCourseOccurrenceDate(course, index) {
  if (!Number.isInteger(index) || index < 0) return null;
  const startDate = parseISODate(course.startDate);
  if (course.repeatIntervalDays === null) return index === 0 ? startDate : null;
  const weekdays = normalizeRepeatWeekdays(course.repeatWeekdays);
  if (!weekdays.length) return addDays(startDate, index * course.repeatIntervalDays);
  const startWeekday = getISOWeekday(startDate);
  const offsets = weekdays
    .map((weekday) => (weekday - startWeekday + 7) % 7)
    .sort((first, second) => first - second);
  return addDays(startDate, Math.floor(index / offsets.length) * 7 + offsets[index % offsets.length]);
}

function getCourseExpectedEndDate(course) {
  if (!course.startDate || !Number.isInteger(course.repeatCount) || course.repeatCount < 1) return null;
  return getCourseOccurrenceDate(course, course.repeatCount - 1);
}

function getCourseSeriesEndDate(course) {
  const parts = course.holidaySeriesId ? schedule.filter((item) => item.holidaySeriesId === course.holidaySeriesId) : [course];
  const dates = parts.map(getCourseExpectedEndDate);
  if (dates.some((date) => !date)) return null;
  return dates.reduce((latest, date) => date > latest ? date : latest, dates[0]);
}

function countCourseSlotsThrough(course, date) {
  const start = parseISODate(course.startDate);
  if (date < start) return 0;
  if (course.repeatIntervalDays === null) return 1;
  return normalizeRepeatWeekdays(course.repeatWeekdays).length
    ? countWeekdayOccurrences(start, date, course.repeatWeekdays)
    : Math.floor(daysBetween(start, date) / course.repeatIntervalDays) + 1;
}

function planCourseHoliday(course, startDate, endDate, mode) {
  const limit = course.repeatCount ?? Infinity;
  const beforeCount = Math.min(limit, countCourseSlotsThrough(course, addDays(parseISODate(startDate), -1)));
  const afterIndex = countCourseSlotsThrough(course, parseISODate(endDate));
  const pausedCount = Math.min(limit, afterIndex) - beforeCount;
  if (pausedCount <= 0) return null;
  const parts = [];
  if (beforeCount > 0) {
    parts.push({ ...course, repeatCount: beforeCount,
      repeatEndDate: course.repeatEndDate ? toISODate(getCourseOccurrenceDate(course, beforeCount - 1)) : null });
  }
  const remaining = limit === Infinity ? null : limit - (mode === "postpone" ? beforeCount : afterIndex);
  if (remaining === null || remaining > 0) {
    const nextDate = course.repeatIntervalDays === null
      ? addDays(parseISODate(endDate), 1) : getCourseOccurrenceDate(course, afterIndex);
    const following = { ...course, startDate: toISODate(nextDate), repeatCount: remaining, repeatEndDate: null };
    if (course.repeatEndDate) following.repeatEndDate = toISODate(getCourseExpectedEndDate(following));
    parts.push(following);
  }
  return { course, pausedCount, parts, expectedEnd: parts.length ? getCourseExpectedEndDate(parts[parts.length - 1]) : null };
}

function occurrenceIndexForDate(course, date) {
  const difference = daysBetween(parseISODate(course.startDate), date);
  if (difference < 0) return -1;
  if (course.repeatIntervalDays === null) return difference === 0 ? 0 : -1;
  const weekdays = normalizeRepeatWeekdays(course.repeatWeekdays);
  let index;
  if (weekdays.length) {
    if (!weekdays.includes(getISOWeekday(date))) return -1;
    index = countWeekdayOccurrences(parseISODate(course.startDate), date, weekdays) - 1;
  } else {
    if (difference % course.repeatIntervalDays !== 0) return -1;
    index = difference / course.repeatIntervalDays;
  }
  return course.repeatCount === null || index < course.repeatCount ? index : -1;
}

function seriesShareADate(first, second) {
  if (first.repeatIntervalDays === null) {
    return occurrenceIndexForDate(second, parseISODate(first.startDate)) >= 0;
  }
  if (second.repeatIntervalDays === null) {
    return occurrenceIndexForDate(first, parseISODate(second.startDate)) >= 0;
  }
  if (first.repeatCount !== null || second.repeatCount !== null) {
    const finite = first.repeatCount !== null
      && (second.repeatCount === null || first.repeatCount <= second.repeatCount) ? first : second;
    const other = finite === first ? second : first;
    for (let index = 0; index < finite.repeatCount; index += 1) {
      const date = getCourseOccurrenceDate(finite, index);
      if (date && occurrenceIndexForDate(other, date) >= 0) return true;
    }
    return false;
  }

  const firstWeekdays = normalizeRepeatWeekdays(first.repeatWeekdays);
  const secondWeekdays = normalizeRepeatWeekdays(second.repeatWeekdays);
  if (!firstWeekdays.length && !secondWeekdays.length) {
    const difference = daysBetween(parseISODate(second.startDate), parseISODate(first.startDate));
    return difference % gcd(first.repeatIntervalDays, second.repeatIntervalDays) === 0;
  }

  const firstPeriod = firstWeekdays.length ? 7 : first.repeatIntervalDays;
  const secondPeriod = secondWeekdays.length ? 7 : second.repeatIntervalDays;
  const scanStart = parseISODate(first.startDate > second.startDate ? first.startDate : second.startDate);
  const scanDays = lcm(firstPeriod, secondPeriod);
  for (let offset = 0; offset < scanDays; offset += 1) {
    const date = addDays(scanStart, offset);
    if (occurrenceIndexForDate(first, date) >= 0 && occurrenceIndexForDate(second, date) >= 0) return true;
  }
  return false;
}

function getSeriesConflicts(candidate, ignoredId) {
  return schedule.filter((course) => course.id !== ignoredId
    && candidate.studentIds.some((studentId) => course.studentIds.includes(studentId))
    && candidate.startTime < getCourseEnd(course)
    && getCourseEnd(candidate) > course.startTime
    && seriesShareADate(candidate, course));
}

function shiftRepeatEndDate(course, nextStartDate) {
  if (!course.repeatEndDate) return null;
  const dayShift = daysBetween(parseISODate(course.startDate), parseISODate(nextStartDate));
  return toISODate(addDays(parseISODate(course.repeatEndDate), dayShift));
}

function shiftRepeatWeekdays(repeatWeekdays, dayShift) {
  return normalizeRepeatWeekdays(repeatWeekdays).map((weekday) => ((weekday - 1 + dayShift) % 7 + 7) % 7 + 1).sort((a, b) => a - b);
}

function courseOccursOnDate(course, date) {
  return occurrenceIndexForDate(course, date) >= 0;
}

function getVisibleOccurrences() {
  const occurrences = [];
  schedule.forEach((course) => {
    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const date = addDays(selectedWeekStart, dayIndex);
      if (courseOccursOnDate(course, date)) occurrences.push({ course, date, dayIndex });
    }
  });
  return occurrences.sort((first, second) => first.dayIndex - second.dayIndex || first.course.startTime - second.course.startTime);
}

function getOccurrencesBetween(startDate, endDate) {
  const occurrences = [];
  const totalDays = daysBetween(startDate, endDate);
  for (let dayIndex = 0; dayIndex <= totalDays; dayIndex += 1) {
    const date = addDays(startDate, dayIndex);
    schedule.forEach((course) => {
      if (courseOccursOnDate(course, date)) occurrences.push({ course, date, dayIndex });
    });
  }
  return occurrences.sort((first, second) => first.date - second.date || first.course.startTime - second.course.startTime);
}

function getOccurrencesForDate(date) {
  return schedule
    .filter((course) => courseOccursOnDate(course, date))
    .sort((first, second) => first.startTime - second.startTime);
}

function getTodayAttendanceStudentIds() {
  const today = getScheduleToday();
  const ids = new Set();
  schedule.forEach((course) => {
    if (!courseOccursOnDate(course, today)) return;
    course.studentIds.forEach((studentId) => ids.add(studentId));
  });
  return [...ids];
}

function mapCourse(row) {
  const repeatIntervalDays = row.repeat_interval_days === null ? null : Number(row.repeat_interval_days);
  return {
    id: row.id,
    holidaySeriesId: row.holiday_series_id || null,
    startDate: row.start_date,
    repeatIntervalDays,
    repeatCount: repeatIntervalDays === null ? 1 : row.repeat_count == null ? null : Number(row.repeat_count),
    repeatEndDate: repeatIntervalDays === null ? null : (row.repeat_end_date || null),
    repeatWeekdays: repeatIntervalDays === null ? [] : normalizeRepeatWeekdays(row.repeat_weekdays || []),
    startTime: Number(row.start_time),
    duration: Number(row.duration),
    name: row.name,
    notes: row.notes || "",
    color: row.color || "",
    studentIds: (row.course_students || []).map((assignment) => assignment.student_id),
    // Members added to an existing course only owe lessons from the day they joined.
    studentJoinedOn: Object.fromEntries((row.course_students || [])
      .filter((assignment) => assignment.joined_on)
      .map((assignment) => [assignment.student_id, assignment.joined_on])),
    version: Number(row.version),
    updatedAt: row.updated_at,
  };
}

function getEffectiveCourseColor(course) {
  if (course.color) return course.color;
  const assignedStudent = students.find((student) => course.studentIds.includes(student.id) && student.color);
  if (assignedStudent?.color) return assignedStudent.color;
  if (!canEdit && currentUser?.color) return currentUser.color;
  return defaultCourseColor;
}

function colorWithAlpha(color, alpha) {
  const value = color.replace("#", "");
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function applyCourseColor(element, color) {
  const effective = color || defaultCourseColor;
  const isWhite = effective.toLowerCase() === defaultCourseColor;
  element.style.setProperty("--course-color", isWhite ? defaultCourseAccent : effective);
  element.style.setProperty("--course-background", isWhite ? "#ffffff" : colorWithAlpha(effective, 0.14));
  element.style.setProperty("--course-border", isWhite ? "#e6e6e3" : colorWithAlpha(effective, 0.42));
}

function showStatus(message, action = null, duration = action ? 10000 : 3200) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("has-action", Boolean(action));
  if (action) {
    const button = createElement("button", "status-message-action", action.label);
    button.type = "button";
    button.addEventListener("click", async () => {
      button.disabled = true;
      statusMessage.classList.remove("is-visible", "has-action");
      try { await action.run(); } catch { showStatus("操作未完成，请刷新后重试"); }
    }, { once: true });
    statusMessage.append(button);
  }
  statusMessage.classList.add("is-visible");
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => statusMessage.classList.remove("is-visible", "has-action"), duration);
}

function settleCourseConflict(confirmed) {
  if (!courseConflictResolver) return;
  const resolve = courseConflictResolver;
  courseConflictResolver = null;
  if (courseConflictDialog.open) courseConflictDialog.close();
  resolve(confirmed);
}

function requestCourseConflictConfirmation(candidate, conflicts) {
  const courseNames = [...new Set(conflicts.map((course) => course.name))];
  const affectedStudents = students
    .filter((student) => candidate.studentIds.includes(student.id)
      && conflicts.some((course) => course.studentIds.includes(student.id)))
    .map((student) => student.username);
  const conflictLabel = courseNames.slice(0, 3).join("、") || "现有课程";
  const extraCount = Math.max(courseNames.length - 3, 0);
  const studentLabel = affectedStudents.join("、") || "所选学生";
  document.querySelector("#courseConflictText").textContent = `“${candidate.name}”会与“${conflictLabel}${extraCount ? `”等 ${courseNames.length} 门课程` : "”"}在部分日期和时间重叠，涉及${studentLabel}。确认仍然保存吗？`;
  if (!courseConflictDialog.open) courseConflictDialog.showModal();
  document.querySelector("#cancelCourseConflict").focus();
  return new Promise((resolve) => { courseConflictResolver = resolve; });
}

function setSyncState(state, text) {
  const syncState = document.querySelector("#syncState");
  syncState.className = `sync-state is-${state}`;
  document.querySelector("#syncStateText").textContent = text;
  const sidebarSync = document.querySelector(".sidebar-sync");
  if (sidebarSync) {
    sidebarSync.className = `sidebar-sync is-${state}`;
    sidebarSync.textContent = text;
  }
}

function updateLessonSummary() {
  lessonSummary.hidden = canEdit || !currentUser;
  const current = Number(currentUser?.current_lesson_count) || 0;
  const required = Number(currentUser?.required_lesson_count) || 0;
  document.querySelector("#currentLessonCount").textContent = String(current);
  document.querySelector("#requiredLessonCount").textContent = String(required);
  document.querySelector("#remainingLessonCount").textContent = String(Math.max(required - current, 0));
}

function normalizePetFields(profile) {
  return {
    ...profile,
    pet: profile.pet || "",
    pet_name: profile.pet_name || "",
    pet_experience: Math.max(Number(profile.pet_experience) || 0, 0),
    pet_coins: Math.max(Number(profile.pet_coins) || 0, 0),
    pet_checkin_date: profile.pet_checkin_date || "",
    pet_checkin_streak: Math.max(Number(profile.pet_checkin_streak) || 0, 0),
  };
}

function getPetLevelRequirement(levelValue) {
  return Math.max(1, Math.floor(Number(levelValue) || 1)) * 10;
}

function getPetLevelThreshold(levelValue) {
  const level = Math.max(0, Math.floor(Number(levelValue) || 0));
  return 5 * level * (level + 1);
}

function getPetLevel(experienceValue) {
  const experience = Math.max(Number(experienceValue) || 0, 0);
  let completedLevels = Math.floor((-1 + Math.sqrt(1 + (0.8 * experience))) / 2);
  const threshold = getPetLevelThreshold;
  while (threshold(completedLevels + 1) <= experience) completedLevels += 1;
  while (completedLevels > 0 && threshold(completedLevels) > experience) completedLevels -= 1;
  const level = completedLevels + 1;
  const levelStart = threshold(completedLevels);
  const levelEnd = threshold(completedLevels + 1);
  return {
    level,
    levelStart,
    levelEnd,
    progress: experience - levelStart,
    required: getPetLevelRequirement(level),
  };
}

function getPetDisplayName(owner, pet) {
  return owner?.pet_name || pet?.name || "我的宠物";
}

function getMaskedStudentName(username) {
  const name = String(username || "").normalize("NFKC").trim();
  return name ? `${Array.from(name)[0]}同学` : "其他同学";
}

function isPetCheckedInToday(owner) {
  return owner?.pet_checkin_date === toISODate(getScheduleToday());
}

function getNextCheckinExperience(owner) {
  const today = getScheduleToday();
  const yesterday = toISODate(addDays(today, -1));
  const nextStreak = owner?.pet_checkin_date === yesterday
    ? (Number(owner.pet_checkin_streak) || 0) + 1
    : 1;
  return nextStreak + 1;
}

function getOwnerById(ownerId) {
  if (currentUser?.id === ownerId) return currentUser;
  return students.find((student) => student.id === ownerId) || null;
}

function getOwnerByUsername(username) {
  if (currentUser?.username === username) return currentUser;
  return students.find((student) => student.username === username) || null;
}

function formatPetCheckinDate(value) {
  if (!value) return "暂无";
  const [year, month, day] = value.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

function updateVisitorPet() {
  const pet = petCatalog.find((item) => item.id === currentUser?.pet);
  visitorPet.hidden = !currentUser;
  visitorPet.disabled = !pet;
  visitorPet.classList.toggle("is-unassigned", !pet);
  visitorPet.setAttribute("aria-label", pet ? "查看我的宠物中心" : "宠物等待曾老师分配");
  if (!pet) {
    const image = document.querySelector("#visitorPetImage");
    image.removeAttribute("src");
    image.alt = "";
    image.className = "pet-image";
    document.querySelector("#visitorPetMood").textContent = "宠物中心";
    document.querySelector("#visitorPetName").textContent = "等待曾老师分配";
    return;
  }
  const level = getPetLevel(currentUser.pet_experience).level;
  const image = document.querySelector("#visitorPetImage");
  image.src = pet.image;
  image.alt = `${pet.name}全身画像`;
  image.className = "pet-image";
  document.querySelector("#visitorPetMood").textContent = `宠物中心 · Lv.${level} · ${currentUser.pet_coins} 金币`;
  document.querySelector("#visitorPetName").textContent = getPetDisplayName(currentUser, pet);
}

function getFoodIcon(foodName) {
  if (/鱼|虾/.test(foodName)) return "fish";
  if (/骨|磨牙/.test(foodName)) return "bone";
  if (/胡萝卜|生菜|海藻|草/.test(foodName)) return "carrot";
  if (/奶|奶酪/.test(foodName)) return "milk";
  if (/糖|饼干/.test(foodName)) return "cookie";
  if (/蛋糕|甜点/.test(foodName)) return "cake-slice";
  return "apple";
}

function renderPetDetail() {
  const pet = petCatalog.find((item) => item.id === currentUser?.pet);
  if (!pet || !currentUser) return;
  const levelInfo = getPetLevel(currentUser.pet_experience);
  const displayName = getPetDisplayName(currentUser, pet);
  const progressPercent = Math.min((levelInfo.progress / levelInfo.required) * 100, 100);
  const detailImage = document.querySelector("#petDetailImage");
  detailImage.src = pet.image;
  detailImage.alt = `${pet.name}全身画像`;
  detailImage.className = "pet-detail-image";
  document.querySelector("#petSpeciesName").textContent = `${pet.name} · ${pet.mood}`;
  document.querySelector("#petProfileName").textContent = displayName;
  document.querySelector("#petNameInput").value = displayName;
  document.querySelector("#petLevelBadge").textContent = `Lv.${levelInfo.level}`;
  document.querySelector("#petLevelText").textContent = `Lv.${levelInfo.level}`;
  document.querySelector("#petExperienceText").textContent = `${levelInfo.progress.toLocaleString("zh-CN")} / ${levelInfo.required.toLocaleString("zh-CN")} 经验`;
  document.querySelector("#petTotalExperience").textContent = currentUser.pet_experience.toLocaleString("zh-CN");
  document.querySelector("#petCoinBalance").textContent = currentUser.pet_coins.toLocaleString("zh-CN");
  document.querySelector("#petCheckinStreak").textContent = currentUser.pet_checkin_streak.toLocaleString("zh-CN");
  const progressTrack = document.querySelector(".pet-progress-track");
  progressTrack.setAttribute("aria-valuemax", String(levelInfo.required));
  progressTrack.setAttribute("aria-valuenow", String(levelInfo.progress));
  document.querySelector("#petProgressFill").style.width = `${progressPercent}%`;

  const checkedIn = isPetCheckedInToday(currentUser);
  const checkinButton = document.querySelector("#petCheckinButton");
  checkinButton.disabled = checkedIn;
  document.querySelector("#petCheckinButtonText").textContent = checkedIn
    ? "今日已签到"
    : `签到领取 ${getNextCheckinExperience(currentUser)} 经验`;

  const foodGrid = document.querySelector("#petFoodGrid");
  const foods = petFoods.filter((food) => food.pet_type === pet.id);
  foodGrid.replaceChildren();
  foods.forEach((food) => {
    const card = createElement("article", "pet-food-card");
    const icon = createElement("span", "pet-food-icon");
    icon.innerHTML = `<i data-lucide="${getFoodIcon(food.name)}"></i>`;
    const copy = createElement("div", "pet-food-copy");
    copy.append(
      createElement("strong", "", food.name),
      createElement("small", "", `+${food.experience} 经验`),
    );
    const cost = createElement("span", "pet-food-cost");
    cost.innerHTML = `<i data-lucide="coins"></i><strong>${food.coin_cost}</strong>`;
    const feedButton = createElement("button", "secondary-button pet-feed-button");
    feedButton.type = "button";
    feedButton.disabled = currentUser.pet_coins < food.coin_cost;
    feedButton.innerHTML = '<i data-lucide="utensils"></i><span>喂食</span>';
    feedButton.addEventListener("click", () => feedCurrentPet(food, feedButton));
    card.append(icon, copy, cost, feedButton);
    foodGrid.append(card);
  });
  document.querySelector("#petFoodEmpty").hidden = foods.length > 0;
  document.querySelector("#petBattlePanel").hidden = canEdit;
  const battleButton = document.querySelector("#matchPetBattle");
  const reachedBattleLimit = dailyPetBattleCount >= 3;
  battleButton.disabled = reachedBattleLimit;
  document.querySelector("#matchPetBattleText").textContent = reachedBattleLimit ? "今日已完成" : "匹配对手";
  document.querySelector("#petBattleDailyStatus").textContent = `今日 ${Math.min(dailyPetBattleCount, 3)} / 3 场`;
  document.querySelector("#adminPetComparePanel").hidden = canEdit || !adminPetComparison;
  if (!canEdit && adminPetComparison) renderAdminPetComparison();
  updateVisitorPet();
  if (window.lucide) window.lucide.createIcons();
}

function renderAdminPetComparison() {
  const comparison = adminPetComparison;
  const pet = petCatalog.find((item) => item.id === comparison?.pet_type);
  if (!comparison || !pet) return;
  const image = document.querySelector("#adminComparePetImage");
  image.src = pet.image;
  image.alt = `${pet.name}正面全身画像`;
  document.querySelector("#adminComparePetSpecies").textContent = `${pet.name} · ${pet.mood}`;
  document.querySelector("#adminComparePetName").textContent = comparison.pet_name || pet.name;
  document.querySelector("#adminComparePetLevel").textContent = `Lv.${comparison.pet_level}`;
  document.querySelector("#adminComparePetExperience").textContent = Number(comparison.pet_experience).toLocaleString("zh-CN");
  document.querySelector("#adminComparePetProgress").textContent = `${Number(comparison.level_progress).toLocaleString("zh-CN")} / ${Number(comparison.level_required).toLocaleString("zh-CN")}`;
  document.querySelector("#adminComparePetCoins").textContent = Number(comparison.pet_coins).toLocaleString("zh-CN");
  document.querySelector("#adminComparePetStreak").textContent = `${Number(comparison.pet_checkin_streak) || 0} 天`;
  document.querySelector("#adminComparePetCheckin").textContent = formatPetCheckinDate(comparison.pet_checkin_date);
}

async function loadAdminPetComparison() {
  if (canEdit) {
    adminPetComparison = null;
    return true;
  }
  const { data, error } = await supabaseClient.rpc("get_admin_pet_comparison");
  adminPetComparison = error ? null : (Array.isArray(data) ? data[0] : data);
  return !error;
}

async function loadDailyPetBattleCount() {
  if (canEdit || !currentUser?.pet) {
    dailyPetBattleCount = 0;
    return true;
  }
  const { data, error } = await supabaseClient.rpc("get_my_pet_battle_summary");
  const summary = Array.isArray(data) ? data[0] : data;
  dailyPetBattleCount = error ? 0 : Math.max(Number(summary?.battles_used_today) || 0, 0);
  return !error;
}

async function saveCurrentPetName(event) {
  event.preventDefault();
  const input = document.querySelector("#petNameInput");
  const name = input.value.trim();
  if (!name || name.length > 20) {
    showStatus("宠物名字需为 1 - 20 个字符");
    return;
  }
  const button = document.querySelector("#savePetName");
  button.disabled = true;
  const { error } = await supabaseClient.rpc("rename_my_pet", { p_name: name });
  button.disabled = false;
  if (error) {
    showStatus("宠物名字保存失败，请稍后重试");
    return;
  }
  currentUser.pet_name = name;
  renderPetDetail();
  showStatus(`宠物名字已改为“${name}”`);
}

async function checkInCurrentPet() {
  const button = document.querySelector("#petCheckinButton");
  button.disabled = true;
  const { data, error } = await supabaseClient.rpc("check_in_pet");
  if (error) {
    showStatus(error.message?.includes("already checked") ? "今天已经签到过了" : "签到失败，请稍后重试");
    await refreshCurrentUserPet();
    return;
  }
  const result = Array.isArray(data) ? data[0] : data;
  currentUser.pet_experience = Number(result.experience) || currentUser.pet_experience;
  currentUser.pet_checkin_streak = Number(result.streak) || 0;
  currentUser.pet_checkin_date = result.checkin_date || toISODate(getScheduleToday());
  renderPetDetail();
  showStatus(`签到成功，获得 ${result.gained_experience} 经验`);
}

async function feedCurrentPet(food, button) {
  button.disabled = true;
  const { data, error } = await supabaseClient.rpc("feed_my_pet", { p_food_id: food.id });
  if (error) {
    showStatus(error.message?.includes("not enough coins") ? "金币不足" : "喂食失败，请稍后重试");
    await refreshCurrentUserPet();
    return;
  }
  const result = Array.isArray(data) ? data[0] : data;
  currentUser.pet_experience = Number(result.experience) || currentUser.pet_experience;
  currentUser.pet_coins = Number(result.coins) || 0;
  renderPetDetail();
  showStatus(`${getPetDisplayName(currentUser)}吃下${food.name}，获得 ${result.gained_experience} 经验`);
}

function getBattleMoveLabel(move) {
  return { rock: "石头", paper: "布", scissors: "剪刀" }[move] || "";
}

function renderPetBattleResult(result) {
  const opponentPet = petCatalog.find((pet) => pet.id === result.opponent_pet);
  if (!opponentPet) return;
  const challengerWon = result.winner === "challenger";
  const myPet = petCatalog.find((pet) => pet.id === currentUser.pet);
  const myImage = document.querySelector("#battleMyPetImage");
  const opponentImage = document.querySelector("#battleOpponentPetImage");
  myImage.src = myPet.image;
  myImage.alt = `${getPetDisplayName(currentUser, myPet)}的正面全身画像`;
  opponentImage.src = opponentPet.image;
  opponentImage.alt = `${result.opponent_pet_name || opponentPet.name}的正面全身画像`;
  document.querySelector("#battleMyPetName").textContent = getPetDisplayName(currentUser, myPet);
  document.querySelector("#battleMyPetLevel").textContent = `Lv.${result.challenger_level} · ${currentUser.username}`;
  document.querySelector("#battleOpponentPetName").textContent = result.opponent_pet_name || opponentPet.name;
  document.querySelector("#battleOpponentPetLevel").textContent = `Lv.${result.opponent_level} · ${result.opponent_display_name || getMaskedStudentName(result.opponent_username)}`;
  document.querySelector("#petBattleOutcome").className = `pet-battle-outcome ${challengerWon ? "is-win" : "is-loss"}`;
  document.querySelector("#petBattleOutcomeTitle").textContent = challengerWon ? "匹配获胜" : "匹配惜败";
  document.querySelector("#petBattleOutcomeText").textContent = result.battle_method === "level"
    ? `双方等级对比：Lv.${result.challenger_level} 对 Lv.${result.opponent_level}`
    : `同等级石头剪刀布：你出${getBattleMoveLabel(result.challenger_move)}，对方出${getBattleMoveLabel(result.opponent_move)}`;
  document.querySelector("#petBattleReward").textContent = `你的宠物获得 ${result.challenger_reward} 经验，对方获得 ${result.opponent_reward} 经验`;
  document.querySelector("#petBattleResult").hidden = false;
}

async function matchCurrentPetBattle() {
  if (!currentUser?.pet || canEdit) return;
  const button = document.querySelector("#matchPetBattle");
  const label = document.querySelector("#matchPetBattleText");
  button.disabled = true;
  label.textContent = "正在匹配";
  const { data, error } = await supabaseClient.rpc("match_pet_battle");
  button.disabled = false;
  label.textContent = "再次匹配";
  if (error) {
    const noOpponent = error.message?.includes("no battle opponent");
    const dailyLimit = error.message?.includes("daily battle limit reached");
    if (dailyLimit) {
      dailyPetBattleCount = 3;
      renderPetDetail();
    }
    showStatus(dailyLimit ? "今日 3 次对战机会已用完" : (noOpponent ? "暂时没有其他已分配宠物的学生" : "匹配失败，请稍后重试"));
    return;
  }
  const result = Array.isArray(data) ? data[0] : data;
  if (!result) return;
  currentUser.pet_experience = Number(result.challenger_experience) || currentUser.pet_experience;
  dailyPetBattleCount = Number(result.battles_used_today) || Math.min(dailyPetBattleCount + 1, 3);
  renderPetDetail();
  renderPetBattleResult(result);
  showStatus(`匹配完成，获得 ${result.challenger_reward} 经验`);
}

function getLeaderboardRewardText(entry) {
  const position = Number(entry.rank_position);
  if (position === 1) return "直升一级";
  const percent = Number(entry.next_reward_percent) || 0;
  return percent > 0 ? `本级经验 ${percent}%` : "无奖励";
}

function renderPetLeaderboard() {
  const list = document.querySelector("#petLeaderboardList");
  list.replaceChildren();
  petLeaderboard.forEach((entry) => {
    const pet = petCatalog.find((item) => item.id === entry.pet_type);
    if (!pet) return;
    const leaderboardPetName = entry.pet_name && entry.pet_name !== "未命名宠物" ? entry.pet_name : pet.name;
    const rankPosition = Number(entry.rank_position);
    const row = createElement("article", `pet-leaderboard-row rank-${Math.min(rankPosition, 4)}${entry.is_self ? " is-self" : ""}`);
    const rank = createElement("span", "pet-leaderboard-rank", `第${rankPosition}名`);
    if (rankPosition <= 3) rank.innerHTML = `<i data-lucide="${["crown", "medal", "award"][rankPosition - 1]}"></i><strong>第${rankPosition}名</strong>`;

    const identity = createElement("div", "pet-leaderboard-identity");
    const image = createElement("img");
    image.src = pet.image;
    image.alt = `${pet.name}正面全身画像`;
    image.loading = "lazy";
    const identityCopy = createElement("div");
    identityCopy.append(
      createElement("strong", "", leaderboardPetName),
      createElement("small", "", canEdit
        ? `${entry.owner_username} · ${pet.name}`
        : (entry.is_self ? `我的宠物 · ${pet.name}` : `${entry.owner_display_name || getMaskedStudentName(entry.owner_username)} · ${pet.name}`)),
    );
    identity.append(image, identityCopy);

    const level = createElement("div", "pet-leaderboard-level");
    const levelHead = createElement("div");
    levelHead.append(
      createElement("strong", "", `Lv.${entry.pet_level}`),
      createElement("span", "", `${Number(entry.level_progress).toLocaleString("zh-CN")} / ${Number(entry.level_required).toLocaleString("zh-CN")}`),
    );
    const progress = createElement("div", "pet-leaderboard-progress");
    const progressFill = createElement("span");
    progressFill.style.width = `${Math.min((Number(entry.level_progress) / Number(entry.level_required)) * 100, 100)}%`;
    progress.append(progressFill);
    level.append(levelHead, progress, createElement("small", "", `累计 ${Number(entry.pet_experience).toLocaleString("zh-CN")} 经验`));

    const reward = createElement("div", "pet-leaderboard-reward");
    reward.append(
      createElement("strong", "", getLeaderboardRewardText(entry)),
      createElement("small", "", Number(entry.last_reward_experience) > 0 ? `上次结算 +${Number(entry.last_reward_experience)} 经验` : "等待本周结算"),
    );
    row.append(rank, identity, level, reward);
    list.append(row);
  });
  document.querySelector("#petLeaderboardEmpty").hidden = petLeaderboard.length > 0;
  document.querySelector("#adminRankingCount").textContent = `${petLeaderboard.length} 只宠物`;
  if (window.lucide) window.lucide.createIcons();
}

async function loadPetLeaderboard() {
  const { data, error } = await supabaseClient.rpc("get_pet_leaderboard");
  if (error) {
    petLeaderboard = [];
    renderPetLeaderboard();
    showStatus("排行榜读取失败，请稍后重试");
    return false;
  }
  petLeaderboard = (data || []).map((entry) => ({
    ...entry,
    rank_position: Number(entry.rank_position),
    pet_experience: Number(entry.pet_experience) || 0,
    pet_level: Number(entry.pet_level) || 1,
    level_progress: Number(entry.level_progress) || 0,
    level_required: Number(entry.level_required) || 10,
    next_reward_percent: Number(entry.next_reward_percent) || 0,
    last_reward_experience: Number(entry.last_reward_experience) || 0,
  }));
  renderPetLeaderboard();
  return true;
}

function getCoinShopImageUrl(imagePath) {
  if (!imagePath) return "";
  const { data } = supabaseClient.storage.from("coin-shop-products").getPublicUrl(imagePath);
  return data?.publicUrl || "";
}

function normalizeCoinShopProduct(product) {
  return {
    ...product,
    coin_cost: Number(product.coin_cost) || 0,
    image_url: getCoinShopImageUrl(product.image_path),
  };
}

function openCoinShopDeleteDialog(product) {
  if (!canEdit || !product) return;
  selectedCoinShopProductId = product.id;
  document.querySelector("#coinShopDeleteProductName").textContent = product.name;
  document.querySelector("#coinShopDeleteDialog").showModal();
}

function openCoinShopPurchaseDialog(product) {
  if (canEdit || !currentUser || !product) return;
  selectedCoinShopPurchaseId = product.id;
  document.querySelector("#coinShopPurchaseProductName").textContent = product.name;
  document.querySelector("#coinShopPurchaseProductCost").textContent = product.coin_cost.toLocaleString("zh-CN");
  document.querySelector("#coinShopPurchaseDialog").showModal();
}

function renderCoinShopProducts() {
  const gridElement = document.querySelector("#coinShopProductGrid");
  gridElement.replaceChildren();
  coinShopProducts.forEach((product) => {
    const card = createElement("article", "coin-shop-product-card");
    const imageWrap = createElement("div", "coin-shop-product-image");
    const image = createElement("img");
    image.src = product.image_url;
    image.alt = product.name;
    image.loading = "lazy";
    image.decoding = "async";
    imageWrap.append(image);

    const copy = createElement("div", "coin-shop-product-copy");
    const price = createElement("span", "coin-shop-product-price");
    price.innerHTML = `<i data-lucide="coins"></i><strong>${product.coin_cost.toLocaleString("zh-CN")}</strong><small>金币</small>`;
    copy.append(createElement("strong", "", product.name), price);

    card.append(imageWrap, copy);
    if (canEdit) {
      const deleteButton = createElement("button", "icon-button coin-shop-delete-button");
      deleteButton.type = "button";
      deleteButton.title = `删除${product.name}`;
      deleteButton.setAttribute("aria-label", `删除${product.name}`);
      deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';
      deleteButton.addEventListener("click", () => openCoinShopDeleteDialog(product));
      card.append(deleteButton);
    } else {
      const purchaseButton = createElement("button", "primary-button coin-shop-purchase-button");
      purchaseButton.type = "button";
      purchaseButton.disabled = !currentUser || currentUser.pet_coins < product.coin_cost || product.stock === 0;
      purchaseButton.innerHTML = product.stock === 0 ? '<span>已售罄</span>' : purchaseButton.disabled
        ? '<i data-lucide="lock-keyhole"></i><span>金币不足</span>'
        : '<i data-lucide="shopping-cart"></i><span>立即购买</span>';
      purchaseButton.addEventListener("click", () => openCoinShopPurchaseDialog(product));
      card.append(purchaseButton);
    }
    window.CourseOperations?.productStock(card, product);
    gridElement.append(card);
  });
  document.querySelector("#coinShopProductEmpty").hidden = coinShopProducts.length > 0;
  document.querySelector("#coinShopProductCount").textContent = `${coinShopProducts.length} 件`;
  document.querySelector("#adminCoinShopCount").textContent = `${coinShopProducts.length} 件商品`;
  document.querySelector("#coinShopStudentBalance").textContent = `${Number(currentUser?.pet_coins || 0).toLocaleString("zh-CN")} 金币`;
  if (window.lucide) window.lucide.createIcons();
}

async function loadCoinShopProducts({ quiet = false } = {}) {
  if (!currentUser) return false;
  const { data, error } = await supabaseClient
    .from("coin_shop_products")
    .select("id, name, image_path, coin_cost, created_at, stock")
    .order("created_at", { ascending: false });
  if (error) {
    coinShopProducts = [];
    renderCoinShopProducts();
    if (!quiet) showStatus("金币商城读取失败，请稍后重试");
    return false;
  }
  coinShopProducts = (data || []).map(normalizeCoinShopProduct);
  renderCoinShopProducts();
  return true;
}

function clearCoinShopImagePreview() {
  if (coinShopPreviewUrl) URL.revokeObjectURL(coinShopPreviewUrl);
  coinShopPreviewUrl = null;
  const preview = document.querySelector("#coinShopImagePreview");
  preview.hidden = true;
  preview.removeAttribute("src");
  document.querySelector("#coinShopImagePlaceholder").hidden = false;
  document.querySelector("#coinShopUploadStatus").textContent = "等待选择商品图片";
}

function resetCoinShopForm() {
  document.querySelector("#coinShopForm").reset();
  clearCoinShopImagePreview();
}

function validateCoinShopImage(file) {
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
  if (!file || !allowedTypes.has(file.type)) return "请选择 PNG、JPG、WebP 或 GIF 图片";
  if (file.size > 5 * 1024 * 1024) return "商品图片不能超过 5MB";
  return "";
}

function updateCoinShopImagePreview(file) {
  const input = document.querySelector("#coinShopImageInput");
  const validationError = validateCoinShopImage(file);
  if (validationError) {
    input.value = "";
    clearCoinShopImagePreview();
    showStatus(validationError);
    return;
  }
  if (coinShopPreviewUrl) URL.revokeObjectURL(coinShopPreviewUrl);
  coinShopPreviewUrl = URL.createObjectURL(file);
  const preview = document.querySelector("#coinShopImagePreview");
  preview.src = coinShopPreviewUrl;
  preview.hidden = false;
  document.querySelector("#coinShopImagePlaceholder").hidden = true;
  document.querySelector("#coinShopUploadStatus").textContent = `${file.name} · ${(file.size / 1024).toFixed(0)} KB`;
}

async function addCoinShopProduct(event) {
  event.preventDefault();
  if (!canEdit) return;
  const name = document.querySelector("#coinShopNameInput").value.trim();
  const coinCost = Number(document.querySelector("#coinShopCostInput").value);
  const file = document.querySelector("#coinShopImageInput").files?.[0];
  const validationError = validateCoinShopImage(file);
  if (!name || name.length > 40) {
    showStatus("商品名称需为 1 - 40 个字符");
    return;
  }
  if (!Number.isSafeInteger(coinCost) || coinCost < 1 || coinCost > 999999) {
    showStatus("商品金币需为 1 - 999999 的整数");
    return;
  }
  if (validationError) {
    showStatus(validationError);
    return;
  }

  const button = document.querySelector("#addCoinShopProduct");
  const buttonLabel = button.querySelector("span");
  const extensionByType = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
  };
  const imagePath = `products/${crypto.randomUUID()}.${extensionByType[file.type]}`;
  button.disabled = true;
  buttonLabel.textContent = "正在上传";
  const { error: uploadError } = await supabaseClient.storage
    .from("coin-shop-products")
    .upload(imagePath, file, { cacheControl: "3600", contentType: file.type, upsert: false });
  if (uploadError) {
    button.disabled = false;
    buttonLabel.textContent = "添加商品";
    showStatus("商品图片上传失败，请稍后重试");
    return;
  }

  const { error: insertError } = await supabaseClient
    .from("coin_shop_products")
    .insert({ name, image_path: imagePath, coin_cost: coinCost });
  if (insertError) {
    await supabaseClient.storage.from("coin-shop-products").remove([imagePath]);
    button.disabled = false;
    buttonLabel.textContent = "添加商品";
    showStatus("商品保存失败，请稍后重试");
    return;
  }

  button.disabled = false;
  buttonLabel.textContent = "添加商品";
  resetCoinShopForm();
  await loadCoinShopProducts({ quiet: true });
  showStatus(`商品“${name}”已加入金币商城`);
}

async function deleteSelectedCoinShopProduct() {
  if (!canEdit || !selectedCoinShopProductId) return;
  const product = coinShopProducts.find((item) => item.id === selectedCoinShopProductId);
  if (!product) return;
  const button = document.querySelector("#confirmCoinShopDelete");
  button.disabled = true;
  const { data, error } = await supabaseClient
    .from("coin_shop_products")
    .delete()
    .eq("id", product.id)
    .select("id")
    .maybeSingle();
  button.disabled = false;
  if (error || !data) {
    showStatus("删除商品失败，请稍后重试");
    return;
  }
  const { error: imageDeleteError } = await supabaseClient.storage.from("coin-shop-products").remove([product.image_path]);
  document.querySelector("#coinShopDeleteDialog").close();
  selectedCoinShopProductId = null;
  await loadCoinShopProducts({ quiet: true });
  showStatus(imageDeleteError ? `商品“${product.name}”已删除，图片清理失败` : `商品“${product.name}”已删除`);
}

async function purchaseSelectedCoinShopProduct() {
  if (canEdit || !currentUser || !selectedCoinShopPurchaseId) return;
  const product = coinShopProducts.find((item) => item.id === selectedCoinShopPurchaseId);
  if (!product) return;
  const button = document.querySelector("#confirmCoinShopPurchase");
  button.disabled = true;
  const { data, error } = await supabaseClient.rpc("purchase_coin_shop_product_v2", {
    p_product_id: product.id,
    p_request_id: window.CourseOperations.shopRequestId(product.id),
  });
  button.disabled = false;
  if (error) {
    const isInsufficient = error.message?.includes("insufficient coins");
    showStatus(isInsufficient ? "金币不足，暂时无法购买该商品" : /[\u3400-\u9fff]/.test(error.message || "") ? error.message : "购买未确认，请重试同一订单或先查看兑换记录");
    return;
  }
  const result = Array.isArray(data) ? data[0] : data;
  window.CourseOperations.finishShopRequest(product.id);
  currentUser.pet_coins = Number(result?.remaining_coins) || 0;
  document.querySelector("#coinShopPurchaseDialog").close();
  selectedCoinShopPurchaseId = null;
  updateVisitorPet();
  await loadCoinShopProducts();
  showStatus(`已购买“${result?.product_name || product.name}”，剩余 ${currentUser.pet_coins} 金币`);
}

function normalizeQuestionText(value) {
  return String(value || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeQuestionExplanation(value) {
  return normalizeQuestionText(value).replace(/^(?:答案)?解析\s*[:：]?\s*/i, "").slice(0, 2000);
}

function stripQuestionNumber(value) {
  return normalizeQuestionText(value).replace(/^(?:第\s*)?\d+\s*[.、)）]\s*/, "");
}

function stripChoiceLabel(value) {
  return normalizeQuestionText(value).replace(/^[（(]?\s*[A-Da-d]\s*[）).、:：]\s*/, "");
}

function resolveChoiceAnswer(value, options) {
  const { answer } = splitAnswerAndExplanation(value);
  const cleaned = normalizeQuestionText(answer)
    .replace(/^(?:参考)?(?:正确)?答案\s*[:：]?\s*/i, "")
    .replace(/^[（(]\s*([A-Da-d])\s*[）)]$/, "$1")
    .replace(/[。；;，,\s]+$/g, "");
  if (/^[A-Da-d]$/.test(cleaned)) return options[cleaned.toUpperCase().charCodeAt(0) - 65] || "";
  return options.find((option) => option.toLocaleLowerCase("zh-CN") === cleaned.toLocaleLowerCase("zh-CN")) || "";
}

function splitAnswerAndExplanation(value) {
  const text = normalizeQuestionText(value);
  const marker = text.match(/(?:[【[]\s*(?:答案)?解析\s*[】\]]\s*[:：]?|(?:答案解析|解析|解答|理由|说明)\s*[:：])\s*/i);
  if (!marker || marker.index === undefined) return { answer: text, explanation: "" };
  return {
    answer: normalizeQuestionText(text.slice(0, marker.index)).replace(/[（(【[]+$/g, ""),
    explanation: normalizeQuestionExplanation(text.slice(marker.index + marker[0].length)).replace(/[）)】\]]+$/g, ""),
  };
}

function setChoiceAnswerKeyEntry(answerKey, number, answer, explanation = "") {
  const key = String(Number(number));
  if (!key || key === "NaN" || !/^[A-Da-d]$/.test(normalizeQuestionText(answer))) return;
  const previous = answerKey.get(key) || {};
  answerKey.set(key, {
    answer: normalizeQuestionText(answer).toUpperCase(),
    explanation: normalizeQuestionExplanation(explanation || previous.explanation),
  });
}

function extractChoiceAnswerKey(rawText) {
  const lines = String(rawText || "").replace(/\r/g, "\n").split(/\n+/).map(normalizeQuestionText).filter(Boolean);
  const answerKey = new Map();
  let answerSectionIndex = -1;
  let inAnswerSection = false;
  let lastNumber = "";

  lines.forEach((line, lineIndex) => {
    const pureHeading = /^(?:(?:参考|正确)?答案(?:及解析)?|答案解析|answer\s*key|answers?)\s*[:：]?$/i.test(line);
    const numberedHeading = /^(?:(?:参考|正确)?答案(?:及解析)?|答案解析|answer\s*key|answers?)\s*[:：]\s*(?=(?:第\s*)?\d+)/i.test(line);
    if (pureHeading || numberedHeading) {
      inAnswerSection = true;
      if (answerSectionIndex < 0) answerSectionIndex = lineIndex;
    }

    if (!inAnswerSection) {
      const inline = line.match(/^(?:第\s*)?(\d+)\s*(?:题)?\s*[.．、)）:：-]?\s*(?:参考)?(?:正确)?答案\s*[:：]?\s*[（(]?([A-Da-d])[）)]?(.*)$/i);
      if (inline) {
        const details = splitAnswerAndExplanation(`${inline[2]} ${inline[3] || ""}`);
        setChoiceAnswerKeyEntry(answerKey, inline[1], details.answer, details.explanation);
      }
      return;
    }

    const content = line.replace(/^(?:(?:参考|正确)?答案(?:及解析)?|答案解析|answer\s*key|answers?)\s*[:：]?\s*/i, "");
    const matches = [...content.matchAll(/(?:^|\s|[，,;；])(?:第\s*)?(\d+)\s*(?:题)?\s*[.．、)）:：-]?\s*(?:答案\s*[:：]?\s*)?[（(]?([A-Da-d])[）)]?(?=\s|[，,;；。]|[【[]|(?:答案)?解析|$)/gi)];
    matches.forEach((match) => {
      lastNumber = match[1];
      setChoiceAnswerKeyEntry(answerKey, match[1], match[2]);
    });
    if (matches.length === 1) {
      const match = matches[0];
      const trailing = content.slice((match.index || 0) + match[0].length);
      const details = splitAnswerAndExplanation(`${match[2]} ${trailing}`);
      setChoiceAnswerKeyEntry(answerKey, match[1], details.answer, details.explanation);
    } else if (matches.length === 0 && lastNumber) {
      const explanationMatch = content.match(/^(?:[【[]\s*)?(?:答案)?解析(?:\s*[】\]])?\s*[:：]?\s*(.+)$/i);
      if (explanationMatch) {
        const previous = answerKey.get(String(Number(lastNumber))) || {};
        setChoiceAnswerKeyEntry(answerKey, lastNumber, previous.answer, explanationMatch[1]);
      }
    }
  });

  return {
    answerKey,
    questionText: answerSectionIndex >= 0 ? lines.slice(0, answerSectionIndex).join("\n") : String(rawText || ""),
  };
}

function isValidImportedQuestion(question, { requireAnswer = true } = {}) {
  if (!question || !["choice", "word"].includes(question.challenge_type)) return false;
  if (!question.prompt || question.prompt.length > 300) return false;
  if (requireAnswer && (!question.correct_answer || question.correct_answer.length > 120)) return false;
  if (question.correct_answer?.length > 120) return false;
  if ((question.explanation || "").length > 2000) return false;
  if (question.challenge_type === "word") return question.options === null && (!requireAnswer || Boolean(question.correct_answer));
  return Array.isArray(question.options)
    && question.options.length === 4
    && question.options.every((option) => option && option.length <= 120)
    && (!requireAnswer || question.options.some((option) => option.toLocaleLowerCase("zh-CN") === question.correct_answer.toLocaleLowerCase("zh-CN")));
}

function dedupeImportedQuestions(questions) {
  const unique = new Map();
  questions.forEach((question) => {
    if (!isValidImportedQuestion(question, { requireAnswer: false })) return;
    const key = JSON.stringify([
      question.challenge_type,
      question.prompt.toLocaleLowerCase("zh-CN"),
      question.options,
    ]);
    const existing = unique.get(key);
    if (!existing) unique.set(key, question);
    else {
      if (!existing.correct_answer && question.correct_answer) existing.correct_answer = question.correct_answer;
      if (!existing.explanation && question.explanation) existing.explanation = question.explanation;
      if (!existing.answer_source && question.answer_source) existing.answer_source = question.answer_source;
      if (!existing.review_warning && question.review_warning) existing.review_warning = question.review_warning;
    }
  });
  return [...unique.values()].slice(0, 500);
}

function prepareQuestionLines(rawText) {
  return String(rawText || "")
    .replace(/\r/g, "\n")
    .replace(/(?=[A-Da-d]\s*[.、)）:：]\s*)/g, "\n")
    .replace(/\s+(?=(?:参考)?(?:正确)?答案\s*[:：])/g, "\n")
    .split(/\n+/)
    .map(normalizeQuestionText)
    .filter(Boolean);
}

function parseChoiceTableRows(tableRows, answerKey = new Map()) {
  const questions = [];
  tableRows.forEach((rawCells, rowIndex) => {
    const cells = rawCells.map(normalizeQuestionText).filter(Boolean);
    const promptIndex = /^\d+$/.test(cells[0] || "") ? 1 : 0;
    if (cells.length < promptIndex + 6) return;
    const sourceNumber = promptIndex ? cells[0] : String(rowIndex + 1);
    const prompt = stripQuestionNumber(cells[promptIndex]);
    const options = cells.slice(promptIndex + 1, promptIndex + 5).map(stripChoiceLabel);
    const supplied = splitAnswerAndExplanation(cells.slice(promptIndex + 5).join(" "));
    const keyEntry = answerKey.get(String(Number(sourceNumber))) || {};
    const correctAnswer = resolveChoiceAnswer(supplied.answer || keyEntry.answer, options);
    const question = {
      challenge_type: "choice",
      prompt,
      options,
      correct_answer: correctAnswer,
      explanation: normalizeQuestionExplanation(supplied.explanation || keyEntry.explanation),
      answer_source: correctAnswer ? "文档自动匹配" : "",
    };
    if (isValidImportedQuestion(question, { requireAnswer: false })) questions.push(question);
  });
  return questions;
}

function parseChoiceQuestions(rawText, tableRows = []) {
  const { answerKey, questionText } = extractChoiceAnswerKey(rawText);
  const questions = parseChoiceTableRows(tableRows, answerKey);
  let current = null;
  let pendingPrompt = "";

  const finishCurrent = () => {
    if (!current) return;
    const options = ["A", "B", "C", "D"].map((letter) => normalizeQuestionText(current.options[letter]));
    const keyEntry = answerKey.get(String(Number(current.source_number))) || {};
    const supplied = splitAnswerAndExplanation(current.answer || keyEntry.answer);
    const correctAnswer = resolveChoiceAnswer(supplied.answer, options);
    const question = {
      challenge_type: "choice",
      prompt: normalizeQuestionText(current.prompt),
      options,
      correct_answer: correctAnswer,
      explanation: normalizeQuestionExplanation(current.explanation || supplied.explanation || keyEntry.explanation),
      answer_source: correctAnswer ? "文档自动匹配" : "",
    };
    if (isValidImportedQuestion(question, { requireAnswer: false })) {
      const blankCount = (question.prompt.match(/_{2,}/g) || []).length;
      const optionPartCounts = question.options.map((option) => option.split(/\s+/).filter(Boolean).length);
      question.review_warning = blankCount > 1 && optionPartCounts.some((count) => count < blankCount)
        ? `题干含 ${blankCount} 处空格，请核对选项是否完整`
        : "";
      questions.push(question);
    }
    current = null;
  };

  prepareQuestionLines(questionText).forEach((line) => {
    const numberedAnswerMatch = line.match(/^(?:第\s*)?(\d+)\s*(?:题)?\s*[.．、)）:：-]?\s*(?:参考)?(?:正确)?答案\s*[:：]?\s*[（(]?([A-Da-d])[）)]?(.*)$/i);
    if (numberedAnswerMatch) {
      if (current && String(Number(current.source_number)) === String(Number(numberedAnswerMatch[1]))) {
        const supplied = splitAnswerAndExplanation(`${numberedAnswerMatch[2]} ${numberedAnswerMatch[3] || ""}`);
        current.answer = supplied.answer;
        current.explanation = supplied.explanation || current.explanation;
      }
      return;
    }
    const answerMatch = line.match(/^(?:参考)?(?:正确)?答案\s*[:：]?\s*(.+)$/i);
    if (answerMatch) {
      if (current) {
        const supplied = splitAnswerAndExplanation(answerMatch[1]);
        current.answer = supplied.answer;
        current.explanation = supplied.explanation || current.explanation;
      }
      pendingPrompt = "";
      return;
    }

    const explanationMatch = line.match(/^(?:[【[]\s*)?(?:答案)?解析(?:\s*[】\]])?\s*[:：]?\s*(.+)$/i);
    if (explanationMatch && current) {
      current.explanation = normalizeQuestionExplanation(`${current.explanation || ""} ${explanationMatch[1]}`);
      return;
    }

    const optionMatch = line.match(/^[（(]?\s*([A-Da-d])\s*[）).、:：]\s*(.+)$/);
    if (optionMatch) {
      if (!current) current = { prompt: pendingPrompt, options: {} };
      current.options[optionMatch[1].toUpperCase()] = normalizeQuestionText(optionMatch[2]);
      return;
    }

    const questionMatch = line.match(/^(?:第\s*)?(\d+)\s*[.．、)）]\s*(.+)$/);
    if (questionMatch) {
      if (current) finishCurrent();
      current = { source_number: questionMatch[1], prompt: normalizeQuestionText(questionMatch[2]), options: {}, answer: "", explanation: "" };
      pendingPrompt = "";
      return;
    }

    if (current && current.options.D) {
      finishCurrent();
      current = { source_number: questions.length + 1, prompt: line, options: {}, answer: "", explanation: "" };
      pendingPrompt = "";
    } else if (current) {
      const lastOption = ["D", "C", "B", "A"].find((letter) => current.options[letter]);
      if (lastOption) current.options[lastOption] = normalizeQuestionText(`${current.options[lastOption]} ${line}`);
      else current.prompt = normalizeQuestionText(`${current.prompt} ${line}`);
    } else pendingPrompt = normalizeQuestionText(line.replace(/^(?:题目|问题)\s*[:：]\s*/, ""));
  });
  if (current) finishCurrent();
  return questions;
}

function containsChinese(value) {
  return /[\u3400-\u9fff]/.test(value);
}

function containsLatin(value) {
  return /[A-Za-z]/.test(value);
}

function createWordPairQuestions(firstValue, secondValue) {
  const first = normalizeQuestionText(firstValue);
  const second = normalizeQuestionText(secondValue);
  if (!first || !second || first.length > 120 || second.length > 120) return [];
  if (containsChinese(first) && containsLatin(second) && !containsChinese(second)) {
    return [
      { challenge_type: "word", prompt: `“${first}”的英文是？`, options: null, correct_answer: second },
      { challenge_type: "word", prompt: `“${second}”的中文是？`, options: null, correct_answer: first },
    ];
  }
  if (containsLatin(first) && !containsChinese(first) && containsChinese(second)) {
    return [
      { challenge_type: "word", prompt: `“${first}”的中文是？`, options: null, correct_answer: second },
      { challenge_type: "word", prompt: `“${second}”的英文是？`, options: null, correct_answer: first },
    ];
  }
  return [];
}

function parseWordQuestions(rawText, tableRows = []) {
  const questions = [];
  const addPair = (first, second) => questions.push(...createWordPairQuestions(first, second));

  tableRows.forEach((cells) => {
    const values = cells.map(normalizeQuestionText).filter(Boolean);
    const start = /^\d+$/.test(values[0] || "") ? 1 : 0;
    if (values.length === start + 2) addPair(values[start], values[start + 1]);
  });

  prepareQuestionLines(rawText).forEach((rawLine) => {
    const line = stripQuestionNumber(rawLine);
    if (/^[（(]?\s*[A-Da-d]\s*[）).、:：]/.test(line) || /^(?:参考)?(?:正确)?答案\s*[:：]/.test(line)) return;

    const directQuestion = line.match(/^(?:题目|问题|Q)\s*[:：]\s*(.+?)\s+(?:答案|A)\s*[:：]\s*(.+)$/i);
    if (directQuestion) {
      const supplied = splitAnswerAndExplanation(directQuestion[2]);
      const question = {
        challenge_type: "word",
        prompt: normalizeQuestionText(directQuestion[1]),
        options: null,
        correct_answer: normalizeQuestionText(supplied.answer),
        explanation: supplied.explanation,
        answer_source: supplied.answer ? "文档自动匹配" : "",
      };
      if (isValidImportedQuestion(question)) questions.push(question);
      return;
    }

    const pair = line.match(/^(.+?)\s*(?:\t|[-–—=＝→|｜])\s*(.+)$/);
    if (pair) {
      addPair(pair[1], pair[2]);
      return;
    }

    const spacedPair = line.match(/^([A-Za-z][A-Za-z '\-]{0,80})\s+([\u3400-\u9fff][\u3400-\u9fff\s]{0,80})$/)
      || line.match(/^([\u3400-\u9fff][\u3400-\u9fff\s]{0,80})\s+([A-Za-z][A-Za-z '\-]{0,80})$/);
    if (spacedPair) addPair(spacedPair[1], spacedPair[2]);
  });
  return questions;
}

function getQuestionDocumentRows(html) {
  const parsed = new DOMParser().parseFromString(String(html || ""), "text/html");
  return [...parsed.querySelectorAll("tr")].map((row) => [...row.querySelectorAll(":scope > th, :scope > td")].map((cell) => cell.textContent));
}

function getBankName(bankId) {
  return questionBanks.find((bank) => bank.bank_id === bankId)?.bank_name || "未分类";
}

function createQuestionBankSelect(questionType, selectedValue = "", includeEmpty = true) {
  const select = document.createElement("select");
  select.className = "question-bank-select";
  if (includeEmpty) select.append(new Option("未分类", ""));
  questionBanks.forEach((bank) => {
    const typeCount = questionBank.filter((question) => question.bank_id === bank.bank_id && question.challenge_type === questionType && question.is_active).length;
    select.append(new Option(`${bank.bank_name} · ${typeCount} 道${questionType === "choice" ? "选择题" : "单词题"}`, bank.bank_id));
  });
  select.value = selectedValue || "";
  return select;
}

function updateImportedQuestionValidity() {
  importedQuestions.forEach((question) => {
    question.is_review_ready = isValidImportedQuestion(question)
      && Boolean(question.bank_id)
      && !question.review_warning;
  });
  const ready = importedQuestions.length > 0 && importedQuestions.every((question) => question.is_review_ready);
  document.querySelector("#saveImportedQuestions").disabled = !ready;
  document.querySelector("#questionReviewAlert").textContent = ready
    ? "所有题目已完成核对，可以确认导入。"
    : "请为每道题填写正确答案、选择子题库，并处理红色提示后再导入。";
}

function renderQuestionRow(question, { preview = false, index = 0 } = {}) {
  const row = createElement("article", `question-bank-row${preview && !question.is_review_ready ? " is-review-warning" : ""}`);
  const type = createElement("span", `question-type-badge${question.challenge_type === "word" ? " is-word" : ""}`, question.challenge_type === "choice" ? "选择题" : "单词题");
  const indexLabel = createElement("span", "question-preview-index", `#${index + 1}`);

  if (preview) {
    const editor = createElement("div", "question-review-editor");
    const prompt = document.createElement("textarea");
    prompt.className = "question-review-prompt";
    prompt.rows = 2;
    prompt.value = question.prompt || "";
    prompt.setAttribute("aria-label", `第${index + 1}题题干`);
    prompt.addEventListener("input", () => { question.prompt = normalizeQuestionText(prompt.value); updateImportedQuestionValidity(); });
    editor.append(prompt);
    if (question.challenge_type === "choice") {
      const options = createElement("div", "question-review-options");
      (question.options || ["", "", "", ""]).forEach((option, optionIndex) => {
        const input = document.createElement("input");
        input.type = "text";
        input.value = option;
        input.placeholder = `${String.fromCharCode(65 + optionIndex)} 选项`;
        input.addEventListener("input", () => { question.options[optionIndex] = normalizeQuestionText(input.value); updateImportedQuestionValidity(); });
        options.append(input);
      });
      editor.append(options);
    }
    const controls = createElement("div", "question-review-controls");
    const answerLabel = createElement("label", "form-field");
    answerLabel.append(createElement("span", "", question.challenge_type === "choice" ? "正确答案" : "标准答案"));
    if (question.challenge_type === "choice") {
      const select = document.createElement("select");
      select.append(new Option("请选择正确答案", ""));
      (question.options || []).forEach((option, optionIndex) => select.append(new Option(`${String.fromCharCode(65 + optionIndex)}. ${option || "（待填写）"}`, option)));
      select.value = question.correct_answer || "";
      select.addEventListener("change", () => {
        question.correct_answer = select.value;
        question.answer_source = question.correct_answer ? "人工确认" : "";
        answerStatus.className = question.correct_answer ? "question-answer-match" : "question-review-warning";
        answerStatus.textContent = question.correct_answer ? "答案已人工确认" : "文件未提供可匹配答案，请确认";
        updateImportedQuestionValidity();
      });
      answerLabel.append(select);
    } else {
      const input = document.createElement("input");
      input.type = "text"; input.maxLength = 120; input.value = question.correct_answer || "";
      input.addEventListener("input", () => {
        question.correct_answer = normalizeQuestionText(input.value);
        question.answer_source = question.correct_answer ? "人工确认" : "";
        answerStatus.className = question.correct_answer ? "question-answer-match" : "question-review-warning";
        answerStatus.textContent = question.correct_answer ? "答案已人工确认" : "文件未提供可匹配答案，请确认";
        updateImportedQuestionValidity();
      });
      answerLabel.append(input);
    }
    const bankLabel = createElement("label", "form-field");
    bankLabel.append(createElement("span", "", "所属子题库"));
    const bankSelect = createQuestionBankSelect(question.challenge_type, question.bank_id, false);
    bankSelect.addEventListener("change", () => { question.bank_id = bankSelect.value; updateImportedQuestionValidity(); });
    bankLabel.append(bankSelect);
    controls.append(answerLabel, bankLabel);
    editor.append(controls);
    const explanationLabel = createElement("label", "form-field question-explanation-field");
    explanationLabel.append(createElement("span", "", "答案解析（可选，学生提交后显示）"));
    const explanation = document.createElement("textarea");
    explanation.rows = 2;
    explanation.maxLength = 2000;
    explanation.placeholder = "若文档附带解析会自动填入，也可以在此修改";
    explanation.value = question.explanation || "";
    explanation.addEventListener("input", () => { question.explanation = normalizeQuestionExplanation(explanation.value); updateImportedQuestionValidity(); });
    explanationLabel.append(explanation);
    editor.append(explanationLabel);
    const answerStatus = createElement(
      "small",
      question.correct_answer ? "question-answer-match" : "question-review-warning",
      question.correct_answer ? `${question.answer_source || "答案已确认"}，请核对` : "文件未提供可匹配答案，请确认",
    );
    editor.append(answerStatus);
    const warning = createElement("small", "question-review-warning", question.review_warning || "");
    warning.hidden = !warning.textContent;
    editor.append(warning);
    if (question.review_warning) {
      const originalWarning = question.review_warning;
      const confirmation = createElement("label", "question-review-confirmation");
      const checkbox = document.createElement("input"); checkbox.type = "checkbox";
      confirmation.append(checkbox, createElement("span", "", "我已核对题干与选项，确认可以导入"));
      checkbox.addEventListener("change", () => {
        question.review_warning = checkbox.checked ? "" : originalWarning;
        warning.hidden = checkbox.checked;
        updateImportedQuestionValidity();
      });
      editor.append(confirmation);
    }
    row.append(type, editor, indexLabel);
    return row;
  }

  const copy = createElement("div", "question-bank-copy");
  const optionText = question.challenge_type === "choice"
    ? (question.options || []).map((option, optionIndex) => `${String.fromCharCode(65 + optionIndex)}. ${option}`).join(" · ")
    : "中英文互问";
  copy.append(createElement("strong", "", question.prompt), createElement("small", "", optionText));
  const meta = createElement("div", "question-bank-meta");
  meta.append(
    createElement("strong", "", `答案：${question.correct_answer}`),
    createElement("small", "question-bank-explanation", `解析：${question.explanation || "暂无解析"}`),
    createElement("small", "", `${getBankName(question.bank_id)} · ${question.source_name || ""}`),
  );
  const actions = createElement("div", "question-bank-actions");
  const bankSelect = createQuestionBankSelect(question.challenge_type, question.bank_id);
  bankSelect.title = "设置所属子题库";
  bankSelect.addEventListener("change", async () => {
    bankSelect.disabled = true;
    const { data, error } = await supabaseClient.rpc("set_pet_challenge_question_bank", { p_question_id: question.question_id, p_bank_id: bankSelect.value || null });
    bankSelect.disabled = false;
    if (error || data !== true) { bankSelect.value = question.bank_id || ""; showStatus("子题库保存失败，请重试"); return; }
    question.bank_id = bankSelect.value || null; renderQuestionBankSummary(); showStatus("题目分类已保存");
  });
  const toggle = createElement("label", "question-active-toggle");
  const checkbox = document.createElement("input"); checkbox.type = "checkbox"; checkbox.checked = question.is_active === true;
  const label = createElement("span", "", checkbox.checked ? "已启用" : "已停用");
  checkbox.addEventListener("change", async () => {
    checkbox.disabled = true;
    const { data, error } = await supabaseClient.rpc("set_pet_challenge_question_active", { p_question_id: question.question_id, p_is_active: checkbox.checked });
    checkbox.disabled = false;
    if (error || data !== true) { checkbox.checked = !checkbox.checked; showStatus("题目状态保存失败，请重试"); return; }
    question.is_active = checkbox.checked; label.textContent = checkbox.checked ? "已启用" : "已停用"; renderQuestionBankSummary();
  });
  toggle.append(checkbox, label);
  const deleteButton = createElement("button", "icon-button"); deleteButton.type = "button"; deleteButton.title = "删除题目"; deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';
  deleteButton.addEventListener("click", async () => {
    if (!window.confirm("确认删除这道题吗？已完成的答题记录会保留。")) return;
    deleteButton.disabled = true;
    const { data, error } = await supabaseClient.rpc("delete_pet_challenge_question", { p_question_id: question.question_id });
    if (!error && data === true) { questionBank = questionBank.filter((item) => item.question_id !== question.question_id); renderQuestionBank(); showStatus("题目已删除"); }
    else { deleteButton.disabled = false; showStatus("题目删除失败，请重试"); }
  });
  const editButton = createElement("button", "icon-button"); editButton.type = "button"; editButton.title = "编辑题目"; editButton.innerHTML = '<i data-lucide="pencil"></i>';
  editButton.addEventListener("click", async () => {
    const promptValue = window.prompt("修改题干", question.prompt);
    if (promptValue === null) return;
    let optionsValue = question.options;
    if (question.challenge_type === "choice") {
      const updated = [];
      for (let index = 0; index < 4; index += 1) {
        const value = window.prompt(`修改 ${String.fromCharCode(65 + index)} 选项`, question.options[index]);
        if (value === null) return;
        updated.push(normalizeQuestionText(value));
      }
      optionsValue = updated;
    }
    const answerValue = window.prompt("修改正确答案（选择题请填写与选项完全一致的内容）", question.correct_answer);
    if (answerValue === null) return;
    const explanationValue = window.prompt("修改答案解析（可留空，学生提交答案后显示）", question.explanation || "");
    if (explanationValue === null) return;
    editButton.disabled = true;
    const { data, error } = await supabaseClient.rpc("update_pet_challenge_question_v2", {
      p_question_id: question.question_id,
      p_prompt: normalizeQuestionText(promptValue),
      p_options: optionsValue,
      p_correct_answer: normalizeQuestionText(answerValue),
      p_explanation: normalizeQuestionExplanation(explanationValue),
    });
    editButton.disabled = false;
    if (error || data !== true) { showStatus("题目保存失败，请检查选项和答案"); return; }
    question.prompt = normalizeQuestionText(promptValue); question.options = optionsValue; question.correct_answer = normalizeQuestionText(answerValue); question.explanation = normalizeQuestionExplanation(explanationValue);
    renderQuestionBank(); showStatus("题目已更新");
  });
  actions.append(bankSelect, toggle, editButton, deleteButton);
  row.append(type, copy, meta, actions);
  return row;
}

function renderQuestionBankSummary() {
  const activeQuestions = questionBank.filter((question) => question.is_active);
  const choiceCount = activeQuestions.filter((question) => question.challenge_type === "choice").length;
  const wordCount = activeQuestions.filter((question) => question.challenge_type === "word").length;
  document.querySelector("#questionBankSummary").textContent = `${activeQuestions.length} 道启用 · 选择题 ${choiceCount} · 单词题 ${wordCount}`;
  document.querySelector("#adminQuestionCount").textContent = `${activeQuestions.length} 道启用`;
  document.querySelector("#questionDashboardTotal").textContent = String(questionBank.length);
  document.querySelector("#questionDashboardActive").textContent = String(activeQuestions.length);
  document.querySelector("#questionDashboardBanks").textContent = String(questionBanks.length);
}

function renderQuestionBank() {
  const typeFilter = document.querySelector("#questionTypeFilter")?.value || "";
  const bankFilter = document.querySelector("#questionBankFilter")?.value || "";
  const search = (document.querySelector("#questionSearchInput")?.value || "").trim().toLocaleLowerCase("zh-CN");
  const filtered = questionBank.filter((question) => {
    if (typeFilter && question.challenge_type !== typeFilter) return false;
    if (bankFilter === "unassigned" && question.bank_id) return false;
    if (bankFilter && bankFilter !== "unassigned" && question.bank_id !== bankFilter) return false;
    if (search && ![question.prompt, question.correct_answer, question.explanation, question.source_name, getBankName(question.bank_id)].join(" ").toLocaleLowerCase("zh-CN").includes(search)) return false;
    return true;
  });
  const list = document.querySelector("#questionBankList");
  list.replaceChildren(...filtered.map((question) => renderQuestionRow(question)));
  document.querySelector("#questionBankEmpty").hidden = filtered.length > 0;
  renderQuestionBankSummary();
  if (window.lucide) window.lucide.createIcons();
}

function renderImportedQuestionPreview() {
  const previewList = document.querySelector("#questionPreviewList");
  previewList.replaceChildren(...importedQuestions.map((question, index) => renderQuestionRow(question, { preview: true, index })));
  const choiceCount = importedQuestions.filter((question) => question.challenge_type === "choice").length;
  const wordCount = importedQuestions.filter((question) => question.challenge_type === "word").length;
  const matchedCount = importedQuestions.filter((question) => question.correct_answer).length;
  document.querySelector("#questionPreviewSummary").textContent = `${importedQuestions.length} 道 · 已匹配答案 ${matchedCount} · 选择题 ${choiceCount} · 单词题 ${wordCount}`;
  updateImportedQuestionValidity();
  if (window.lucide) window.lucide.createIcons();
}

function renderQuestionBanks() {
  const list = document.querySelector("#questionSubBankList");
  list.replaceChildren(...questionBanks.map((bank) => {
    const row = createElement("article", "question-sub-bank-row");
    const copy = createElement("div", "question-sub-bank-copy");
    const bankQuestions = questionBank.filter((question) => question.bank_id === bank.bank_id);
    const choiceQuestions = bankQuestions.filter((question) => question.challenge_type === "choice");
    const wordQuestions = bankQuestions.filter((question) => question.challenge_type === "word");
    const stats = createElement("div", "question-sub-bank-stats");
    stats.append(
      createElement("span", "question-sub-bank-stat is-choice", `选择题 ${choiceQuestions.filter((question) => question.is_active).length} / ${choiceQuestions.length}`),
      createElement("span", "question-sub-bank-stat is-word", `单词题 ${wordQuestions.filter((question) => question.is_active).length} / ${wordQuestions.length}`),
      createElement("span", "question-sub-bank-stat", `合计 ${bank.active_question_count || 0} / ${bank.question_count || 0} 道启用`),
    );
    copy.append(createElement("strong", "", bank.bank_name), stats);
    const nameInput = document.createElement("input"); nameInput.type = "text"; nameInput.value = bank.bank_name; nameInput.maxLength = 40;
    const save = createElement("button", "secondary-button", "保存"); save.type = "button";
    save.addEventListener("click", async () => {
      const { error } = await supabaseClient.rpc("update_pet_challenge_bank", { p_bank_id: bank.bank_id, p_name: nameInput.value.trim(), p_is_active: bank.is_active });
      if (error) { showStatus("子题库保存失败，请重试"); return; }
      bank.bank_name = nameInput.value.trim(); renderQuestionBanks(); renderQuestionBank(); showStatus("子题库已更新");
    });
    const toggle = document.createElement("input"); toggle.type = "checkbox"; toggle.checked = bank.is_active; toggle.title = "启用子题库";
    toggle.addEventListener("change", async () => {
      const { error } = await supabaseClient.rpc("update_pet_challenge_bank", { p_bank_id: bank.bank_id, p_name: bank.bank_name, p_is_active: toggle.checked });
      if (error) { toggle.checked = !toggle.checked; showStatus("子题库状态保存失败"); return; }
      bank.is_active = toggle.checked; renderQuestionBanks();
    });
    const del = createElement("button", "icon-button", ""); del.type = "button"; del.title = "删除子题库"; del.innerHTML = '<i data-lucide="trash-2"></i>';
    del.addEventListener("click", async () => {
      if (!window.confirm(`确认删除子题库“${bank.bank_name}”吗？题目会变为未分类。`)) return;
      const { error } = await supabaseClient.rpc("delete_pet_challenge_bank", { p_bank_id: bank.bank_id });
      if (error) { showStatus("子题库删除失败，请重试"); return; }
      questionBanks = questionBanks.filter((item) => item.bank_id !== bank.bank_id); questionBank.forEach((item) => { if (item.bank_id === bank.bank_id) item.bank_id = null; });
      renderQuestionBanks(); renderQuestionBank(); showStatus("子题库已删除");
    });
    const controls = createElement("div", "question-sub-bank-actions"); controls.append(nameInput, save, toggle, del);
    row.append(copy, controls); return row;
  }));
  document.querySelector("#questionSubBankEmpty").hidden = questionBanks.length > 0;
  document.querySelector("#questionBankFilter").replaceChildren(new Option("全部子题库", ""), new Option("未分类", "unassigned"), ...questionBanks.map((bank) => new Option(bank.bank_name, bank.bank_id)));
  const reviewSelect = document.querySelector("#questionReviewBank");
  reviewSelect.replaceChildren(new Option("选择所属子题库", ""), ...questionBanks.map((bank) => new Option(bank.bank_name, bank.bank_id)));
  if (window.lucide) window.lucide.createIcons();
}

async function loadQuestionBank({ quiet = false } = {}) {
  if (!canEdit) return false;
  const [{ data: banks, error: bankError }, { data, error }] = await Promise.all([
    supabaseClient.rpc("get_admin_pet_challenge_banks"),
    loadAllAdminQuestionBankRows(),
  ]);
  if (bankError || error) {
    questionBank = []; questionBanks = []; renderQuestionBanks(); renderQuestionBank();
    if (!quiet) showStatus("题库读取失败，请先确认数据库迁移已应用");
    return false;
  }
  questionBanks = (banks || []).map((bank) => ({ ...bank, question_count: Number(bank.question_count) || 0, active_question_count: Number(bank.active_question_count) || 0 }));
  questionBank = (data || []).map((question) => ({ ...question, options: Array.isArray(question.options) ? question.options : null, is_active: question.is_active === true }));
  renderQuestionBanks(); renderQuestionBank(); return true;
}

async function loadAllAdminQuestionBankRows() {
  const pageSize = 1000;
  const rows = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabaseClient
      .rpc("get_admin_pet_challenge_question_bank_v3")
      .range(from, from + pageSize - 1);
    if (error) return { data: null, error };
    rows.push(...(data || []));
    if (!data || data.length < pageSize) return { data: rows, error: null };
  }
}

function getQuestionFileKind(file) {
  const name = file?.name?.toLocaleLowerCase("zh-CN") || "";
  if (name.endsWith(".docx")) return "docx";
  if (name.endsWith(".pdf") || file?.type === "application/pdf") return "pdf";
  if (["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"].includes(file?.type) || /\.(?:png|jpe?g|webp|gif|bmp)$/.test(name)) return "image";
  return "";
}

function validateQuestionFile(file, kind) {
  const limits = { docx: 10, pdf: 20, image: 12 };
  if (!kind) return "请选择 DOCX、PDF、PNG、JPG、WebP、GIF 或 BMP 文件";
  if (file.size > limits[kind] * 1024 * 1024) return `${kind === "image" ? "图片" : kind.toUpperCase()} 文件不能超过 ${limits[kind]} MB`;
  return "";
}

function updateQuestionImportProgress(message) {
  document.querySelector("#questionImportStatus").textContent = message;
}

const lazyVendorScripts = {
  mammoth: { src: "vendor/mammoth-1.8.0.min.js", global: "mammoth" },
  pdfjs: { src: "vendor/pdfjs/pdf.min.js", global: "pdfjsLib" },
  tesseract: { src: "vendor/tesseract/tesseract.min.js", global: "Tesseract" },
  pinyin: { src: "vendor/pinyin-pro-3.26.0.min.js", global: "pinyinPro" },
};
const lazyVendorLoads = new Map();

function loadVendorScript(name) {
  const entry = lazyVendorScripts[name];
  if (!entry) return Promise.reject(new Error(`未知组件：${name}`));
  if (window[entry.global]) return Promise.resolve(window[entry.global]);
  if (lazyVendorLoads.has(name)) return lazyVendorLoads.get(name);
  const request = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = entry.src;
    script.async = true;
    script.onload = () => (window[entry.global] ? resolve(window[entry.global]) : reject(new Error("组件加载失败")));
    script.onerror = () => reject(new Error("组件加载失败"));
    document.head.append(script);
  }).catch((error) => {
    lazyVendorLoads.delete(name);
    throw error;
  });
  lazyVendorLoads.set(name, request);
  return request;
}

async function extractDocxQuestionContent(file) {
  await loadVendorScript("mammoth").catch(() => null);
  if (!window.mammoth) throw new Error("Word 识别组件加载失败");
  const arrayBuffer = await file.arrayBuffer();
  const [rawResult, htmlResult] = await Promise.all([
    window.mammoth.extractRawText({ arrayBuffer }),
    window.mammoth.convertToHtml({ arrayBuffer }),
  ]);
  return { text: rawResult.value, tableRows: getQuestionDocumentRows(htmlResult.value), method: "Word 文本识别" };
}

function extractPdfTextItems(textContent) {
  let text = "";
  let previousY = null;
  textContent.items.forEach((item) => {
    const value = String(item.str || "").trim();
    if (!value) return;
    const y = Number(item.transform?.[5]);
    const newLine = previousY !== null && Number.isFinite(y) && Math.abs(y - previousY) > 3;
    text += `${text && (newLine || item.hasEOL) ? "\n" : (text ? " " : "")}${value}`;
    previousY = item.hasEOL ? null : y;
  });
  return text;
}

async function createQuestionOcrWorker(fileName) {
  await loadVendorScript("tesseract").catch(() => null);
  if (!window.Tesseract) throw new Error("图片识别组件加载失败");
  return window.Tesseract.createWorker("chi_sim+eng", 1, {
    workerPath: "vendor/tesseract/worker.min.js",
    langPath: "vendor/tessdata",
    corePath: "vendor/tesseract/core",
    logger: (message) => {
      if (message.status === "recognizing text") {
        updateQuestionImportProgress(`${fileName} · 正在识别文字 ${Math.round((message.progress || 0) * 100)}%`);
      }
    },
  });
}

function createScaledCanvas(width, height, maxSide = 3200) {
  const shortSide = Math.max(1, Math.min(width, height));
  const upscale = Math.max(1, Math.min(2, 1500 / shortSide));
  const scale = Math.min(upscale, maxSide / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  return { canvas, scale };
}

function enhanceCanvasForQuestionOcr(canvas) {
  const context = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let index = 0; index < image.data.length; index += 4) {
    const luminance = (image.data[index] * 0.299) + (image.data[index + 1] * 0.587) + (image.data[index + 2] * 0.114);
    const contrasted = Math.max(0, Math.min(255, ((luminance - 128) * 1.25) + 128));
    image.data[index] = contrasted;
    image.data[index + 1] = contrasted;
    image.data[index + 2] = contrasted;
    image.data[index + 3] = 255;
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

async function extractImageQuestionContent(file) {
  const bitmap = await createImageBitmap(file);
  const { canvas } = createScaledCanvas(bitmap.width, bitmap.height);
  canvas.getContext("2d", { alpha: false }).drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  enhanceCanvasForQuestionOcr(canvas);
  const worker = await createQuestionOcrWorker(file.name);
  try {
    const result = await worker.recognize(canvas);
    return { text: result.data.text, tableRows: [], method: "图片文字识别" };
  } finally {
    await worker.terminate();
  }
}

async function renderPdfPageForOcr(page) {
  const viewport = page.getViewport({ scale: 2 });
  const { canvas, scale } = createScaledCanvas(viewport.width, viewport.height);
  const renderViewport = page.getViewport({ scale: 2 * scale });
  await page.render({ canvasContext: canvas.getContext("2d", { alpha: false }), viewport: renderViewport }).promise;
  return enhanceCanvasForQuestionOcr(canvas);
}

async function extractPdfQuestionContent(file) {
  await loadVendorScript("pdfjs").catch(() => null);
  if (!window.pdfjsLib) throw new Error("PDF 识别组件加载失败");
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdfjs/pdf.worker.min.js";
  const pdf = await window.pdfjsLib.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    isEvalSupported: false,
  }).promise;
  if (pdf.numPages > 30) {
    await pdf.destroy();
    throw new Error("PDF 最多支持 30 页，请拆分后再导入");
  }

  const pages = [];
  const ocrPages = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    updateQuestionImportProgress(`${file.name} · 正在读取第 ${pageNumber} / ${pdf.numPages} 页`);
    const page = await pdf.getPage(pageNumber);
    const pageText = extractPdfTextItems(await page.getTextContent());
    pages[pageNumber - 1] = pageText;
    if (normalizeQuestionText(pageText).length < 30) ocrPages.push({ pageNumber, page });
  }

  if (ocrPages.length) {
    const worker = await createQuestionOcrWorker(file.name);
    try {
      for (let index = 0; index < ocrPages.length; index += 1) {
        const { pageNumber, page } = ocrPages[index];
        updateQuestionImportProgress(`${file.name} · 扫描页 OCR ${index + 1} / ${ocrPages.length}`);
        const result = await worker.recognize(await renderPdfPageForOcr(page));
        pages[pageNumber - 1] = result.data.text;
      }
    } finally {
      await worker.terminate();
    }
  }
  await pdf.destroy();
  return { text: pages.join("\n\n"), tableRows: [], method: ocrPages.length ? "PDF 文本提取 + 扫描页识别" : "PDF 文本提取" };
}

async function previewQuestionDocument() {
  const fileInput = document.querySelector("#questionBankFile");
  const file = fileInput.files?.[0];
  if (!file) return;
  const kind = getQuestionFileKind(file);
  const validationError = validateQuestionFile(file, kind);
  if (validationError) return showStatus(validationError);

  const button = document.querySelector("#importQuestionPreview");
  button.disabled = true;
  updateQuestionImportProgress(`正在识别 ${file.name}`);
  try {
    const content = kind === "docx"
      ? await extractDocxQuestionContent(file)
      : (kind === "pdf" ? await extractPdfQuestionContent(file) : await extractImageQuestionContent(file));
    importedQuestions = dedupeImportedQuestions([
      ...parseChoiceQuestions(content.text, content.tableRows),
      ...parseWordQuestions(content.text, content.tableRows),
    ]).map((question) => ({
      ...question,
      explanation: question.explanation || "",
      answer_source: question.answer_source || (question.correct_answer ? "文档自动匹配" : ""),
      bank_id: "",
      is_review_ready: false,
    }));
    questionImportFileName = file.name;
    document.querySelector("#questionReviewFile").textContent = `${file.name} · ${content.method}`;
    renderImportedQuestionPreview();
    updateQuestionImportProgress(importedQuestions.length
      ? `${file.name} · ${content.method} · 已识别 ${importedQuestions.length} 道题，等待审核`
      : `${file.name} · 未识别到结构完整题目`);
    if (importedQuestions.length) {
      scheduleSection.hidden = true;
      pageFooter.hidden = true;
      hideAdminPages();
      questionReviewPage.hidden = false;
      document.body.classList.add("is-admin-view");
      document.querySelector("#closeQuestionReview").focus();
      const matchedCount = importedQuestions.filter((question) => question.correct_answer).length;
      showStatus(`已识别 ${importedQuestions.length} 道题，自动匹配 ${matchedCount} 道答案，请核对后导入`);
    } else showStatus("未识别到结构完整题目，请检查文件内容");
  } catch (error) {
    importedQuestions = [];
    renderImportedQuestionPreview();
    updateQuestionImportProgress(`${file.name} · 识别失败`);
    showStatus(error?.message || "文件识别失败，请确认文件可以正常打开");
  } finally {
    button.disabled = false;
  }
}

async function saveImportedQuestions() {
  if (!canEdit || importedQuestions.length === 0) return;
  const file = document.querySelector("#questionBankFile").files?.[0];
  const button = document.querySelector("#saveImportedQuestions");
  button.disabled = true;
  if (!importedQuestions.every((question) => question.is_review_ready)) {
    showStatus("请先完成所有题目的答案和子题库确认");
    button.disabled = false;
    return;
  }
  const { data, error } = await supabaseClient.rpc("import_pet_challenge_questions_v3", {
    p_questions: importedQuestions,
    p_source_name: file?.name || "文件导入",
  });
  button.disabled = false;
  if (error) {
    showStatus("题目保存失败，请检查题目内容后重试");
    return;
  }
  const result = Array.isArray(data) ? data[0] : data;
  const inserted = Number(result?.inserted) || 0;
  const skipped = Number(result?.skipped) || 0;
  importedQuestions = [];
  document.querySelector("#questionBankFile").value = "";
  document.querySelector("#importQuestionPreview").disabled = true;
  updateQuestionImportProgress("支持 Word、PDF 和图片 OCR，答案与解析会自动匹配并进入审核页");
  importedQuestions = [];
  renderImportedQuestionPreview();
  await loadQuestionBank({ quiet: true });
  showQuestionBank();
  showStatus(`已加入 ${inserted} 道题${skipped ? `，跳过 ${skipped} 道重复题` : ""}`);
}

function getStudentInitialPassword(username) {
  const name = String(username || "").normalize("NFKC").trim();
  if (!name || !window.pinyinPro?.pinyin) return "";
  const syllables = window.pinyinPro.pinyin(name, { toneType: "none", type: "array" });
  return syllables
    .map((syllable) => String(syllable).replace(/[^A-Za-z]/g, "").charAt(0))
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 12);
}

// Initials alone are easy to guess from a classmate's name; four random digits are added
// (kept for the whole form so the preview does not change on every keystroke).
let studentPasswordSuffix = "";

function updateStudentPasswordPreview() {
  const username = document.querySelector("#studentUsernameInput").value;
  if (!window.pinyinPro && username.trim()) {
    loadVendorScript("pinyin").then(updateStudentPasswordPreview).catch(() => {});
  }
  const initials = getStudentInitialPassword(username);
  if (initials && !studentPasswordSuffix) {
    studentPasswordSuffix = String(crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, "0");
  }
  document.querySelector("#studentPasswordInput").value = initials ? `${initials}${studentPasswordSuffix}` : "";
}

function formatChallengeDuration(seconds) {
  if (seconds === null || seconds === undefined) return "未提交";
  const value = Number(seconds) || 0;
  if (value < 60) return `${value} 秒`;
  return `${Math.floor(value / 60)} 分 ${value % 60} 秒`;
}

function formatChallengeDate(value) {
  if (!value) return "暂无时间";
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: scheduleTimeZone,
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function renderChallengeSummary(summary) {
  const choiceAttempts = Number(summary.choice_attempts) || 0;
  const wordAttempts = Number(summary.word_attempts) || 0;
  const listenAttempts = Number(summary.listen_attempts) || 0;
  const totalAttempts = Number(summary.total_attempts ?? choiceAttempts + wordAttempts + listenAttempts);
  document.querySelector("#totalChallengeCount").textContent = `${totalAttempts} / 50`;
  document.querySelector("#choiceChallengeCount").textContent = `选择题 ${choiceAttempts}`;
  document.querySelector("#wordChallengeCount").textContent = listenAttempts ? `单词 ${wordAttempts} · 听音 ${listenAttempts}` : `单词题 ${wordAttempts}`;
  document.querySelector("#challengeSessionCount").textContent = `${Number(summary.sessions_used) || 0} / 5`;
  document.querySelector("#challengeCoinCount").textContent = `${Number(summary.earned_coins) || 0} 金币`;
  document.querySelector("#challengeBonusState").textContent = summary.completion_bonus_claimed
    ? "今日满题奖励已领取 · 点击进入商城"
    : "满 50 题奖励 10 金币 · 点击进入商城";
  if (challengeState.sessionId) document.querySelector("#challengeQuestionProgress").textContent = `本轮第 ${Math.min(challengeState.sessionLimit, challengeState.sessionAnswered + (challengeState.answered ? 0 : 1))} / ${challengeState.sessionLimit} 题 · 今日剩余 ${Math.max(0, 50 - totalAttempts)} 题`;
}

// 连续闯关：今天答满 10 题算一天，连续 7、14、21… 天的那天答完第 10 题奖励 30 金币。
function renderChallengeStreak(summary) {
  const streak = Number(summary.day_streak) || 0;
  const qualified = summary.today_qualified === true;
  const answered = Number(summary.today_answered) || 0;
  const left = Number(summary.days_to_reward) || 7;
  document.querySelector("#challengeStreakTitle").textContent = `连续闯关 ${streak} 天`;
  let detail;
  if (qualified && summary.streak_reward_claimed && streak > 0 && streak % 7 === 0) detail = `今天领到连续 ${streak} 天奖励 30 金币！再坚持 7 天再领一次`;
  else if (qualified) detail = `今天已计入，再坚持 ${left} 天领 30 金币`;
  else if (left === 1) detail = `今天再答 ${Math.max(0, 10 - answered)} 题就能领 30 金币`;
  else detail = `今天再答 ${Math.max(0, 10 - answered)} 题计入 · 离 30 金币奖励还差 ${left} 天`;
  document.querySelector("#challengeStreakDetail").textContent = detail;
  const done = qualified ? (streak % 7 || 7) : streak % 7;
  const dots = document.querySelector("#challengeStreakDots");
  dots.replaceChildren(...Array.from({ length: 7 }, (_, index) => {
    const dot = createElement("span", index < done ? "is-done" : (!qualified && index === done ? "is-today" : ""));
    if (index === 6) dot.textContent = "🎁";
    return dot;
  }));
  document.querySelector("#challengeStreakBand").classList.toggle("is-lit", streak > 0);
}

async function loadChallengeSummary() {
  const { data, error } = await supabaseClient.rpc("get_my_challenge_summary_v3");
  if (error) {
    showStatus("挑战进度读取失败，请稍后重试");
    return null;
  }
  const summary = Array.isArray(data) ? data[0] : data;
  challengeState.summary = summary || {};
  renderChallengeSummary(summary || {});
  renderChallengeStreak(summary || {});
  renderChallengeLessonMode();
  return summary || {};
}

// ---------- 发音：有道美音，失败时退回浏览器朗读 ----------
let challengeAudio = null;
function speakWithBrowser(word) {
  if (!("speechSynthesis" in window)) return false;
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.9;
  const voice = window.speechSynthesis.getVoices().find((item) => /^en(-|_)US/i.test(item.lang));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return true;
}

function playChallengeWord(word, { auto = false } = {}) {
  const text = String(word || "").trim();
  if (!text) return Promise.resolve(false);
  if (challengeAudio) { challengeAudio.pause(); challengeAudio.onerror = null; }
  const audio = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`);
  challengeAudio = audio;
  let fellBack = false;
  const fallback = () => {
    if (fellBack || challengeAudio !== audio) return false;
    fellBack = true;
    return speakWithBrowser(text);
  };
  audio.onerror = fallback;
  return audio.play().then(() => true).catch((error) => {
    // 自动播放被浏览器拦下时不退回朗读（同样会被拦），提示孩子点喇叭。
    if (error?.name === "NotAllowedError") {
      if (auto) document.querySelector("#challengeListenButton").classList.add("needs-tap");
      return false;
    }
    return fallback();
  });
}

function setSpeakButton(button, word) {
  button.hidden = !word;
  button.dataset.word = word || "";
}

function setChallengeType(type) {
  if (challengeState.starting) return;
  challengeState.type = type;
  challengeState.attemptId = null;
  challengeState.sessionId = null;
  challengeState.bankId = "";
  challengeState.answered = false;
  [["#showChoiceChallenge", "choice"], ["#showWordChallenge", "word"], ["#showListenChallenge", "listen"]].forEach(([id, value]) => {
    document.querySelector(id).classList.toggle("is-active", type === value);
    document.querySelector(id).setAttribute("aria-selected", String(type === value));
  });
  document.querySelector("#choiceChallengeOptions").hidden = type === "word";
  document.querySelector("#wordChallengeForm").hidden = type !== "word";
  document.querySelector("#challengeResult").hidden = true;
  document.querySelector("#nextChallengeQuestion").hidden = true;
  document.querySelector("#finishChallengeSession").hidden = true;
  document.querySelector("#wordChallengeAnswer").value = "";
  renderAvailableChallengeBanks();
}

function challengeModeIs(mode) {
  return (challengeState.mode || (challengeState.reviewMode ? "review" : "level")) === mode;
}

async function setChallengeMode(mode) {
  if (challengeState.starting) return;
  if (mode === true) mode = "review";
  if (mode === false || !mode) mode = "level";
  if (mode === "lesson" && !challengeState.summary?.progress_bank_id) mode = "level";
  challengeState.mode = mode;
  challengeState.reviewMode = mode === "review";
  if (challengeState.reviewMode && challengeState.type === "listen") challengeState.type = "word";
  // 本课闯关主要出单词：从选择题切过来时顺手换到单词题（选择题仍可手动选，按整级出）。
  if (mode === "lesson" && challengeState.type === "choice") challengeState.type = "word";
  setChallengeType(challengeState.type);
  [["#showLessonChallenge", "lesson"], ["#showRegularChallenge", "level"], ["#showMistakeReview", "review"]].forEach(([id, value]) => {
    document.querySelector(id).classList.toggle("is-active", mode === value);
    document.querySelector(id).setAttribute("aria-pressed", String(mode === value));
  });
  document.querySelector("#showListenChallenge").hidden = mode === "review";
  document.querySelector("#challengeRoundSize").textContent = mode === "review" ? "错题每轮最多 10 题" : "每轮 10 题";
  document.querySelector("#startChallengeSession span").textContent = mode === "review" ? "开始本轮复习" : (mode === "lesson" ? "开始本课闯关" : "开始本轮挑战");
  availableChallengeBanks = [];
  renderAvailableChallengeBanks();
  await loadAvailableChallengeBanks();
}

function renderChallengeLessonMode() {
  const summary = challengeState.summary || {};
  const hasProgress = Boolean(summary.progress_bank_id);
  document.querySelector("#showLessonChallenge").hidden = !hasProgress;
  if (challengeState.summary && !hasProgress && challengeModeIs("lesson")) void setChallengeMode("level");
  const note = document.querySelector("#challengeLessonNote");
  const lessonMode = challengeModeIs("lesson");
  note.hidden = !lessonMode;
  if (lessonMode) {
    const lesson = Number(summary.current_lesson) || 1;
    note.textContent = challengeState.type === "choice"
      ? `${summary.progress_bank_name} · 现在第 ${lesson} 课。选择题按整级出题。`
      : `${summary.progress_bank_name} · 现在第 ${lesson} 课。题目来自第 ${Math.max(1, lesson - 1)}–${lesson} 课的单词，不够 10 题时往前补。`;
  }
  document.querySelector(".challenge-bank-field").hidden = lessonMode;
}

function renderChallengeStreakChip(type, choiceStreak, wordStreak, listenStreak) {
  const chip = document.querySelector("#challengeStreakChip");
  const streak = type === "choice" ? choiceStreak : (type === "word" ? wordStreak : listenStreak);
  chip.hidden = streak <= 0;
  if (type === "choice") chip.textContent = `连对 ${streak}`;
  else chip.textContent = streak >= 5 ? `连对 ${streak} · 经验 ×2` : `连对 ${streak} · 连对 5 题经验翻倍`;
  chip.classList.toggle("is-hot", type !== "choice" && streak >= 5);
}

function renderChallengeQuestion(question) {
  challengeState.attemptId = Number(question.attempt_id);
  challengeState.sessionAnswered = Math.max(0, Number(question.session_question_number) - 1);
  challengeState.sessionRemaining = Number(question.session_remaining) || 0;
  challengeState.dailyAttempts = Number(question.daily_attempts) || 0;
  challengeState.dailyRemaining = Number(question.daily_remaining) || 0;
  challengeState.choiceStreak = Number(question.choice_streak) || 0;
  challengeState.answered = false;
  const type = question.challenge_type;
  challengeState.questionType = type;
  const typeLabel = { choice: "选择题挑战", word: "单词挑战", listen: "听音选词" }[type] || "挑战";
  const lessonLabel = question.scope === "lesson" && question.lesson_from
    ? ` · 第 ${question.lesson_from === question.lesson_to ? question.lesson_to : `${question.lesson_from}–${question.lesson_to}`} 课` : "";
  document.querySelector("#challengeQuestionType").textContent = `${challengeState.reviewMode ? "错题复习 · " : ""}${typeLabel}${lessonLabel}`;
  renderChallengeStreakChip(type, challengeState.choiceStreak, Number(question.word_streak) || 0, Number(question.listen_streak) || 0);
  document.querySelector("#choiceChallengeOptions").hidden = type === "word";
  document.querySelector("#wordChallengeForm").hidden = type !== "word";
  document.querySelector("#wordChallengeAnswer").value = "";
  document.querySelector("#challengePrompt").textContent = type === "listen" ? "听一听，是哪个单词？" : question.prompt;
  document.querySelector("#challengeResult").hidden = true;
  document.querySelector("#nextChallengeQuestion").hidden = true;
  const listenButton = document.querySelector("#challengeListenButton");
  listenButton.hidden = type !== "listen";
  listenButton.classList.remove("needs-tap");
  listenButton.dataset.word = type === "listen" ? question.audio_word || "" : "";
  setSpeakButton(document.querySelector("#challengeSpeakPrompt"), type === "word" ? question.audio_word : "");
  const options = document.querySelector("#choiceChallengeOptions");
  options.replaceChildren();
  options.classList.toggle("is-listen", type === "listen");
  (question.options || []).forEach((option, index) => {
    const button = createElement("button", "challenge-option");
    button.type = "button";
    button.innerHTML = `<span>${String.fromCharCode(65 + index)}</span><strong></strong>`;
    button.querySelector("strong").textContent = option;
    button.addEventListener("click", () => submitChallengeAnswer(option, button));
    options.append(button);
  });
  if (window.lucide) window.lucide.createIcons();
  if (type === "listen" && question.audio_word) void playChallengeWord(question.audio_word, { auto: true });
}

async function loadNextChallengeQuestion() {
  if (!currentUser || canEdit || !challengeState.sessionId) return;
  const questionCard = document.querySelector("#challengeQuestionCard");
  questionCard.classList.add("is-loading");
  const { data, error } = await supabaseClient.rpc("get_next_pet_challenge_question_v4", { p_session_id: challengeState.sessionId });
  questionCard.classList.remove("is-loading");
  if (error) {
    document.querySelector("#challengePrompt").textContent = error.message?.includes("session completed")
      ? "本轮题目已完成"
      : (error.message?.includes("limit") ? "今日挑战次数已用完，明天再来吧" : "当前没有可用题目，请稍后再试");
    document.querySelector("#choiceChallengeOptions").replaceChildren();
    document.querySelector("#wordChallengeForm").hidden = true;
    document.querySelector("#challengeListenButton").hidden = true;
    document.querySelector("#challengeSpeakPrompt").hidden = true;
    document.querySelector("#challengeQuestionProgress").textContent = "本轮已完成";
    document.querySelector("#nextChallengeQuestion").hidden = true;
    document.querySelector("#finishChallengeSession").hidden = false;
    await loadChallengeSummary();
    return false;
  }
  const question = Array.isArray(data) ? data[0] : data;
  if (!question) return false;
  renderChallengeQuestion(question);
  await loadChallengeSummary();
  return true;
}

function renderChallengeResult(result) {
  const resultBox = document.querySelector("#challengeResult");
  const correct = result.is_correct === true;
  resultBox.className = `challenge-result ${correct ? "is-correct" : "is-wrong"}`;
  const experience = Number(result.gained_experience) || 0;
  const reward = correct
    ? `答对了，获得 1 金币${experience ? ` · ${experience} 经验${result.experience_doubled ? "（连对翻倍）" : ""}` : ""}`
    : "这次答错了，本题无奖励";
  const bonus = Number(result.completion_bonus_coins) ? ` · 完成今日 50 题额外 +${result.completion_bonus_coins} 金币` : "";
  const streakReward = Number(result.streak_reward_coins) ? ` · 🔥 连续闯关 ${result.day_streak} 天奖励 +${result.streak_reward_coins} 金币` : "";
  document.querySelector("#challengeResultTitle").textContent = reward;
  document.querySelector("#challengeResultDetail").textContent = `本题用时 ${formatChallengeDuration(result.duration_seconds)} · 本轮剩余 ${result.session_remaining} 题${bonus}${streakReward}`;
  document.querySelector("#challengeCorrectAnswer").textContent = `正确答案：${result.correct_answer || "暂无"}`;
  setSpeakButton(document.querySelector("#challengeSpeakAnswer"), result.audio_word);
  document.querySelector("#challengeAnswerExplanation").textContent = result.explanation
    ? `解析：${result.explanation}`
    : "本题暂无解析";
  resultBox.hidden = false;
  document.querySelector("#nextChallengeQuestion").hidden = result.session_remaining <= 0;
  document.querySelector("#finishChallengeSession").hidden = result.session_remaining > 0;
  renderChallengeStreakChip(challengeState.questionType || challengeState.type, Number(result.choice_streak) || 0, Number(result.word_streak) || 0, Number(result.listen_streak) || 0);
  if (Number(result.streak_reward_coins)) resultBox.classList.add("has-streak-reward");
  if (window.lucide) window.lucide.createIcons();
}

async function submitChallengeAnswer(answer, clickedButton = null) {
  if (!challengeState.attemptId || challengeState.answered) return;
  if (clickedButton) clickedButton.disabled = true;
  document.querySelector("#submitWordChallenge").disabled = true;
  challengeState.answered = true;
  const { data, error } = await supabaseClient.rpc("answer_pet_challenge_question_v4", {
    p_attempt_id: challengeState.attemptId,
    p_answer: answer,
  });
  document.querySelector("#submitWordChallenge").disabled = false;
  if (error) {
    challengeState.answered = false;
    if (clickedButton) clickedButton.disabled = false;
    showStatus("提交答案失败，请重试");
    return;
  }
  const result = Array.isArray(data) ? data[0] : data;
  if (!result) return;
  document.querySelectorAll("#choiceChallengeOptions .challenge-option").forEach((button) => {
    const text = button.querySelector("strong")?.textContent;
    button.disabled = true;
    button.classList.toggle("is-answer", text?.toLowerCase() === String(result.correct_answer || "").toLowerCase());
    button.classList.toggle("is-picked-wrong", button === clickedButton && result.is_correct !== true);
  });
  currentUser.pet_experience = Number(result.total_experience) || currentUser.pet_experience;
  currentUser.pet_coins = Number(result.total_coins) || currentUser.pet_coins;
  challengeState.sessionAnswered = Number(result.session_answered) || 0;
  renderChallengeResult(result);
  await loadChallengeSummary();
  if (!petDetailPage.hidden) renderPetDetail();
  updateVisitorPet();
  showStatus(Number(result.streak_reward_coins)
    ? `连续闯关 ${result.day_streak} 天，奖励 ${result.streak_reward_coins} 金币！`
    : (result.is_correct ? `答对了，获得 ${result.gained_experience} 经验` : "答错了，继续加油"));
}

// ---------- 本周答题榜（挑战页 + 宠物排行页“本周答题”） ----------
async function loadChallengeWeekBoard(where = "challenge") {
  const prefix = where === "pet" ? "petWeekBoard" : "challengeWeekBoard";
  const list = document.querySelector(`#${prefix}List`);
  const me = document.querySelector(`#${prefix}Me`);
  const { data, error } = await supabaseClient.rpc("get_challenge_weekly_leaderboard");
  list.replaceChildren();
  if (error) {
    list.append(createElement("li", "challenge-week-board-empty", "本周答题榜暂时读不到，请稍后再试"));
    me.hidden = true;
    return false;
  }
  const rows = (data || []).map((row) => ({ ...row, rank_position: row.rank_position === null ? null : Number(row.rank_position), correct_count: Number(row.correct_count) || 0 }));
  const top = rows.filter((row) => row.rank_position !== null && row.rank_position <= 5);
  if (!top.length) list.append(createElement("li", "challenge-week-board-empty", "本周还没有人答对题，快来拿第一名！"));
  top.forEach((row) => {
    const item = createElement("li", `challenge-week-board-row rank-${Math.min(row.rank_position, 4)}${row.is_self ? " is-self" : ""}`);
    const rank = createElement("span", "challenge-week-board-rank", row.rank_position <= 3 ? ["🥇", "🥈", "🥉"][row.rank_position - 1] : String(row.rank_position));
    rank.setAttribute("aria-label", `第 ${row.rank_position} 名`);
    item.append(rank, createElement("strong", "", row.is_self ? `${row.display_name}（我）` : row.display_name), createElement("em", "", `${row.correct_count} 题`));
    list.append(item);
  });
  const self = rows.find((row) => row.is_self);
  me.hidden = canEdit || !self || (self.rank_position !== null && self.rank_position <= 5);
  if (self) {
    me.textContent = self.rank_position === null
      ? "我本周还没有答对的题，答对 1 题就能上榜"
      : (self.rank_position <= 5 ? `我排第 ${self.rank_position} 名 · 本周答对 ${self.correct_count} 题` : `我排第 ${self.rank_position} 名 · 本周答对 ${self.correct_count} 题，加油冲进前 5！`);
  }
  const [, month, date] = String(rows[0]?.week_start || "").split("-").map(Number);
  if (month && date) document.querySelector(`#${prefix}Range`).textContent = `${month} 月 ${date} 日（周一）起 · 按答对题数`;
  return true;
}

function setLeaderboardTab(tab) {
  const weekly = tab === "weekly";
  document.querySelector("#showPetRanking").classList.toggle("is-active", !weekly);
  document.querySelector("#showPetRanking").setAttribute("aria-selected", String(!weekly));
  document.querySelector("#showWeeklyAnswerRanking").classList.toggle("is-active", weekly);
  document.querySelector("#showWeeklyAnswerRanking").setAttribute("aria-selected", String(weekly));
  document.querySelector("#petWeekBoard").hidden = !weekly;
  ["#petRankingStatusBand", "#petRankingTableHead", "#petLeaderboardList"].forEach((id) => { document.querySelector(id).hidden = weekly; });
  document.querySelector("#petLeaderboardEmpty").hidden = weekly || petLeaderboard.length > 0;
  if (weekly) void loadChallengeWeekBoard("pet");
}

// ---------- 老师端：学生学习进度 ----------
let challengeProgressByStudent = new Map();
let challengeProgressStudentId = null;
let challengeProgressBanks = [];

async function loadChallengeProgress() {
  if (!canEdit) return false;
  const { data, error } = await supabaseClient.rpc("get_challenge_progress_v1", { p_student_id: null });
  if (error) return false;
  challengeProgressByStudent = new Map((data || []).map((row) => [row.student_id, row]));
  document.querySelectorAll(".student-progress-chip").forEach((chip) => renderStudentProgressChip(chip, chip.dataset.studentId));
  return true;
}

function renderStudentProgressChip(chip, studentId) {
  const progress = challengeProgressByStudent.get(studentId);
  chip.classList.toggle("is-set", Boolean(progress));
  chip.textContent = progress ? `${String(progress.bank_name).replace(/^Power Up\s*/i, "PU")} · 第 ${progress.current_lesson} 课` : "设学习进度";
}

function createStudentProgressChip(student) {
  const chip = createElement("button", "student-progress-chip");
  chip.type = "button";
  chip.dataset.studentId = student.id;
  chip.title = `设置${student.username}的学习进度（本课闯关按这个出题）`;
  renderStudentProgressChip(chip, student.id);
  chip.addEventListener("click", () => openChallengeProgressDialog(student));
  return chip;
}

async function openChallengeProgressDialog(student) {
  if (!canEdit) return;
  challengeProgressStudentId = student.id;
  const dialog = document.querySelector("#challengeProgressDialog");
  const status = document.querySelector("#challengeProgressStatus");
  document.querySelector("#challengeProgressTitle").textContent = `${student.username}的学习进度`;
  status.textContent = "";
  if (!challengeProgressBanks.length) {
    const { data } = await supabaseClient.rpc("get_admin_pet_challenge_banks");
    challengeProgressBanks = (data || []).filter((bank) => bank.is_active);
  }
  const select = document.querySelector("#challengeProgressBank");
  select.replaceChildren(...challengeProgressBanks.map((bank) => new Option(bank.bank_name, bank.bank_id)));
  const progress = challengeProgressByStudent.get(student.id);
  if (progress) select.value = progress.bank_id;
  const lesson = document.querySelector("#challengeProgressLesson");
  lesson.value = progress ? String(progress.current_lesson) : "1";
  lesson.max = String(progress?.max_lesson || 24);
  document.querySelector("#clearChallengeProgress").hidden = !progress;
  status.textContent = progress
    ? `从 ${progress.set_on} 的第 ${progress.start_lesson} 课起，之后到课/补课 ${progress.attended_since} 次，现在第 ${progress.current_lesson} 课（最多第 ${progress.max_lesson} 课）。`
    : "还没设进度：学生只能选整级闯关。";
  if (!dialog.open) dialog.showModal();
  lesson.focus();
}

async function saveChallengeProgress(clear = false) {
  if (!canEdit || !challengeProgressStudentId) return;
  const status = document.querySelector("#challengeProgressStatus");
  const lesson = Number(document.querySelector("#challengeProgressLesson").value);
  const bankId = document.querySelector("#challengeProgressBank").value;
  if (!clear && (!bankId || !Number.isInteger(lesson) || lesson < 1 || lesson > 60)) {
    status.textContent = "请选择级别，并填写 1 到 24 之间的课次";
    return;
  }
  const save = document.querySelector("#saveChallengeProgress");
  save.disabled = true;
  const { data, error } = await supabaseClient.rpc("set_student_challenge_progress", {
    p_student_id: challengeProgressStudentId,
    p_bank_id: clear ? null : bankId,
    p_current_lesson: clear ? null : lesson,
  });
  save.disabled = false;
  if (error) {
    status.textContent = /between/.test(error.message || "") ? `课次超出范围：${error.message.replace(/\D+/g, " ").trim().split(" ").join("–")}` : "保存失败，请稍后重试";
    return;
  }
  const row = Array.isArray(data) ? data[0] : data;
  if (row) challengeProgressByStudent.set(challengeProgressStudentId, row);
  else challengeProgressByStudent.delete(challengeProgressStudentId);
  document.querySelectorAll(".student-progress-chip").forEach((chip) => renderStudentProgressChip(chip, chip.dataset.studentId));
  document.querySelector("#challengeProgressDialog").close();
  showStatus(row ? `已保存：现在第 ${row.current_lesson} 课，之后到课/补课打卡会自动进课` : "已清除学习进度");
}

function invalidateHolidayPreview() {
  holidayPreview = null;
  document.querySelector("#holidayPreview").hidden = true;
  document.querySelector("#applyCourseHoliday").hidden = true;
}

async function showCourseHoliday() {
  if (!canEdit) return;
  await loadSchedule({ quiet: true });
  hideAdminPages();
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  document.querySelector("#courseHolidayPage").hidden = false;
  document.body.classList.add("is-admin-view");
  const tomorrow = toISODate(addDays(getScheduleToday(), 1));
  for (const id of ["#holidayStartDate", "#holidayEndDate"]) {
    const input = document.querySelector(id);
    input.min = toISODate(getScheduleToday());
    if (!input.value || input.value < input.min) input.value = tomorrow;
  }
  document.querySelector("#holidayStatus").textContent = "";
  document.querySelector("#holidaySelectAll").checked = true;
  const today = getScheduleToday();
  document.querySelector("#holidayCourseList").replaceChildren(...schedule
    .filter((course) => !getCourseExpectedEndDate(course) || getCourseExpectedEndDate(course) >= today)
    .map((course) => {
      const label = createElement("label", "holiday-course-option");
      const input = document.createElement("input");
      input.type = "checkbox"; input.value = course.id; input.checked = true;
      label.append(input, createElement("span", "", `${course.name} · ${formatTime(course.startTime)} · 首次 ${course.startDate}`));
      return label;
    }));
  invalidateHolidayPreview();
  await loadCourseHolidayHistory();
}

function previewCourseHoliday(event) {
  event.preventDefault();
  if (!canEdit || holidayBusy) return;
  invalidateHolidayPreview();
  const startDate = document.querySelector("#holidayStartDate").value;
  const endDate = document.querySelector("#holidayEndDate").value;
  const mode = document.querySelector("#holidayMode").value;
  const message = document.querySelector("#holidayStatus");
  if (!startDate || !endDate || startDate < toISODate(getScheduleToday()) || endDate < startDate
      || daysBetween(parseISODate(startDate), parseISODate(endDate)) > 365) {
    message.textContent = "请选择从今天起、长度不超过 366 天的停课日期范围。"; return;
  }
  const ids = new Set(Array.from(document.querySelectorAll('#holidayCourseList input:checked'), (input) => input.value));
  const plans = schedule.filter((course) => ids.has(course.id))
    .map((course) => planCourseHoliday(course, startDate, endDate, mode)).filter(Boolean);
  if (!plans.length) { message.textContent = "选中的课程在这段日期内没有安排，无需修改。"; return; }
  if (plans.length > 200) { message.textContent = "每批最多处理 200 门课程，请分批选择。"; return; }
  const affectedIds = new Set(plans.map((plan) => plan.course.id));
  const candidates = plans.flatMap((plan) => plan.parts);
  const comparison = [...schedule.filter((course) => !affectedIds.has(course.id)), ...candidates];
  const conflicts = new Set();
  candidates.forEach((candidate) => comparison.forEach((other) => {
    if (candidate === other || !candidate.studentIds.some((id) => other.studentIds.includes(id))) return;
    if (candidate.startTime < getCourseEnd(other) && getCourseEnd(candidate) > other.startTime && seriesShareADate(candidate, other)) {
      conflicts.add(`${candidate.name} / ${other.name}`);
    }
  }));
  const panel = document.querySelector("#holidayPreview");
  panel.replaceChildren(createElement("h3", "", `将处理 ${plans.length} 门课程 · 假期内 ${plans.reduce((n, plan) => n + plan.pausedCount, 0)} 次课`));
  plans.forEach((plan) => {
    const originalEnd = getCourseExpectedEndDate(plan.course);
    const row = createElement("article", "holiday-preview-row");
    row.append(createElement("strong", "", plan.course.name),
      createElement("span", "", `假期内 ${plan.pausedCount} 次 · ${mode === "postpone" ? "保留次数，按原周期顺延" : "取消这些课次"}`),
      createElement("small", "", `预计结束：${originalEnd ? formatFullDate(originalEnd) : "持续重复"} → ${plan.parts.length === 0 ? "全部取消" : plan.expectedEnd ? formatFullDate(plan.expectedEnd) : "持续重复"}`));
    panel.append(row);
  });
  if (conflicts.size) {
    panel.append(createElement("p", "holiday-conflicts", `存在时间重叠：${[...conflicts].join("；")}`));
    const label = createElement("label", "holiday-select-all");
    const input = document.createElement("input"); input.type = "checkbox"; input.id = "holidayAllowConflict";
    label.append(input, createElement("span", "", "我已核对上述冲突，仍确认保留重叠安排")); panel.append(label);
  }
  holidayPreview = { startDate, endDate, mode, plans, requestId: window.crypto.randomUUID() };
  panel.hidden = false;
  document.querySelector("#applyCourseHoliday").hidden = false;
  message.textContent = "预览尚未修改课程。确认后整批保存，任何一门失败都会撤回整批操作。";
}

function describeHolidayError(error) {
  const text = String(error.message || "").toLowerCase();
  if (text.includes("stale") || text.includes("changed")) return "课程已被其他操作修改，请重新打开本页并预览。";
  if (text.includes("attendance") || text.includes("past")) return "涉及已开始课程或已有打卡记录，不能批量修改，请调整日期范围。";
  if (error.code === "23P01" || text.includes("conflict")) return "存在课程冲突，请重新预览并核对。";
  if (error.code === "PGRST202") return "假期功能的数据库更新尚未启用，请稍后再试。";
  return "操作未确认成功，请检查连接后重试；同一预览重试不会重复处理。";
}

async function applyCourseHoliday() {
  if (!canEdit || !holidayPreview || holidayBusy) return;
  const confirmation = document.querySelector("#holidayAllowConflict");
  if (confirmation && !confirmation.checked) { document.querySelector("#holidayStatus").textContent = "请先核对并确认时间冲突。"; return; }
  const plan = holidayPreview;
  holidayBusy = true;
  const button = document.querySelector("#applyCourseHoliday"); button.disabled = true;
  const { error } = await supabaseClient.rpc("apply_course_holiday", {
    p_request_id: plan.requestId, p_start_date: plan.startDate, p_end_date: plan.endDate, p_mode: plan.mode,
    p_courses: plan.plans.map((item) => ({ id: item.course.id, version: item.course.version })),
    p_allow_conflict: Boolean(confirmation?.checked),
  });
  holidayBusy = false; button.disabled = false;
  if (error) { document.querySelector("#holidayStatus").textContent = describeHolidayError(error); return; }
  await showCourseHoliday();
  document.querySelector("#holidayStatus").textContent = "假期安排已保存并同步，课时余额和打卡记录保持不变。";
}

async function loadCourseHolidayHistory() {
  if (!canEdit) return;
  const { data, error } = await supabaseClient.rpc("get_course_holiday_batches");
  const list = document.querySelector("#holidayHistoryList");
  list.replaceChildren();
  if (error) { list.textContent = error.code === "PGRST202" ? "假期功能的数据库更新尚未启用。" : "处理记录读取失败，请稍后重试。"; return; }
  if (!data?.length) { list.textContent = "暂无处理记录"; return; }
  data.forEach((batch) => {
    const row = createElement("article", "holiday-history-row");
    row.append(createElement("span", "", `${batch.start_date} 至 ${batch.end_date} · ${batch.mode === "postpone" ? "停课顺延" : "取消课次"} · ${batch.affected_count} 门课程`));
    if (batch.undone_at) row.append(createElement("small", "", "已撤销"));
    else {
      const button = createElement("button", "secondary-button", "撤销本次处理"); button.type = "button";
      button.addEventListener("click", async () => {
        if (holidayBusy || !canEdit || !window.confirm("确认撤销这批假期安排？仅在课程没有后续变更且不涉及已上课程时才能恢复。")) return;
        holidayBusy = true; button.disabled = true;
        const result = await supabaseClient.rpc("undo_course_holiday", { p_batch_id: batch.id });
        holidayBusy = false; button.disabled = false;
        if (result.error) document.querySelector("#holidayStatus").textContent = describeHolidayError(result.error);
        else { await showCourseHoliday(); document.querySelector("#holidayStatus").textContent = "本次假期安排已撤销。"; }
      });
      row.append(button);
    }
    list.append(row);
  });
}

function renderAvailableChallengeBanks() {
  const select = document.querySelector("#studentChallengeBank");
  const lessonMode = challengeModeIs("lesson");
  const progressBankId = challengeState.summary?.progress_bank_id;
  const banks = availableChallengeBanks.filter((bank) => bank.challenge_type === challengeState.type
    && (!lessonMode || bank.bank_id === progressBankId));
  select.replaceChildren(...banks.map((bank) => new Option(`${bank.bank_name} · ${bank.question_count} ${bank.challenge_type === "listen" ? "个词" : "题"}`, bank.bank_id)));
  select.disabled = banks.length === 0;
  document.querySelector("#challengeBankEmpty").hidden = banks.length > 0;
  document.querySelector("#challengeBankEmpty").textContent = challengeState.reviewMode
    ? "该类型暂无待复习错题。答对的错题会移出待复习队列。"
    : (challengeState.type === "listen" ? "该级别的单词题还不够 10 个不同的英文词，暂时不能听音闯关" : "该类型暂无至少包含 10 道启用题目的子题库");
  document.querySelector("#startChallengeSession").disabled = banks.length === 0;
  document.querySelector("#challengeRoundRule").textContent = challengeState.type === "choice"
    ? "每天最多挑战 5 轮，每题答对得 1 金币"
    : "每天最多 5 轮，每题答对得 1 金币，连对 5 题起经验翻倍";
  challengeState.bankId = banks[0]?.bank_id || "";
  challengeState.bankName = banks[0]?.bank_name || "";
  if (banks.length) select.value = challengeState.bankId;
  renderChallengeLessonMode();
}

async function loadAvailableChallengeBanks() {
  const reviewMode = challengeState.reviewMode;
  const { data, error } = await supabaseClient.rpc(reviewMode ? "get_available_pet_review_banks" : "get_available_pet_challenge_banks_v2");
  if (reviewMode !== challengeState.reviewMode) return false;
  if (error) { availableChallengeBanks = []; renderAvailableChallengeBanks(); showStatus("子题库读取失败，请稍后重试"); return false; }
  availableChallengeBanks = (data || []).map((bank) => ({ ...bank, question_count: Number(bank.question_count) || 0 }));
  renderAvailableChallengeBanks();
  return true;
}

async function startChallengeSession() {
  if (canEdit || !currentUser || challengeState.starting) return;
  const select = document.querySelector("#studentChallengeBank");
  challengeState.bankId = select.value;
  if (!challengeState.bankId) { showStatus("请先选择一个子题库"); return; }
  const button = document.querySelector("#startChallengeSession"); button.disabled = true;
  challengeState.starting = true;
  const { data, error } = await supabaseClient.rpc("start_pet_challenge_session_v4", {
    p_challenge_type: challengeState.type,
    p_bank_id: challengeState.bankId,
    p_review: challengeState.reviewMode,
    p_scope: challengeModeIs("lesson") ? "lesson" : "level",
  });
  button.disabled = false;
  challengeState.starting = false;
  if (error) {
    const text = error.message || "";
    showStatus(text.includes("limit") ? "今日最多挑战 5 轮"
      : (text.includes("lesson pool") ? "这一课的单词还不够 10 题，先试试整级闯关吧"
        : (text.includes("lesson progress") ? "老师还没给你设学习进度，先选整级闯关吧" : "挑战轮次开始失败，请重试")));
    return;
  }
  const session = Array.isArray(data) ? data[0] : data;
  if (!session) return;
  challengeState.sessionId = Number(session.session_id);
  challengeState.sessionAnswered = Number(session.session_answered) || 0;
  challengeState.sessionLimit = challengeState.sessionAnswered + Number(session.session_remaining || 0);
  document.querySelector("#challengeStartPanel").hidden = true;
  document.querySelector("#challengeWeekBoard").hidden = true;
  document.querySelector("#challengeQuestionCard").hidden = false;
  await loadNextChallengeQuestion();
}

const challengeTypeLabels = { choice: "选择题", word: "单词", listen: "听音" };

function renderChallengeRecords() {
  const list = document.querySelector("#challengeRecordList");
  list.replaceChildren();
  challengeRecords.forEach((record) => {
    const row = createElement("article", `challenge-record-row ${record.is_correct ? "is-correct" : "is-wrong"}`);
    const result = createElement("span", "challenge-record-result", record.is_correct ? "对" : "错");
    const identity = createElement("div", "challenge-record-identity");
    identity.append(createElement("strong", "", record.student_username), createElement("small", "", `${record.pet_name} · ${challengeTypeLabels[record.challenge_type] || "单词"}`));
    const question = createElement("div", "challenge-record-question");
    question.append(createElement("strong", "", record.question_prompt), createElement("small", "", `回答：${record.submitted_answer || "-"}`));
    const metrics = createElement("div", "challenge-record-metrics");
    const streakReward = Number(record.streak_reward_coins) ? ` · 连续闯关 +${record.streak_reward_coins}` : "";
    metrics.append(createElement("strong", "", `+${record.reward_coins || 0} 金币 · +${record.reward_experience} 经验${streakReward}`), createElement("small", "", `${record.bank_name || "历史题库"} · ${formatChallengeDuration(record.duration_seconds)} · ${formatChallengeDate(record.answered_at)}`));
    row.append(result, identity, question, metrics);
    list.append(row);
  });
  document.querySelector("#challengeRecordEmpty").hidden = challengeRecords.length > 0;
  document.querySelector("#challengeRecordTotal").textContent = `${challengeRecords.length} 条`;
}

async function loadAdminChallengeRecords() {
  if (!canEdit) return false;
  const { data, error } = await supabaseClient.rpc("get_admin_pet_challenge_records_v3", { p_limit: 500 });
  if (error) {
    challengeRecords = [];
    renderChallengeRecords();
    showStatus("挑战记录读取失败，请稍后重试");
    return false;
  }
  challengeRecords = (data || []).map((record) => ({
    ...record,
    reward_experience: Number(record.reward_experience) || 0,
    duration_seconds: record.duration_seconds === null ? null : Number(record.duration_seconds) || 0,
  }));
  renderChallengeRecords();
  return true;
}

async function showStudentChallenge() {
  if (canEdit || !currentUser) return;
  setStudentTab("challenge");
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  studentChallengePage.hidden = false;
  document.body.classList.add("is-admin-view");
  challengeState.sessionId = null;
  setChallengeType(challengeState.type || "choice");
  document.querySelector("#challengeStartPanel").hidden = false;
  document.querySelector("#challengeWeekBoard").hidden = false;
  document.querySelector("#challengeQuestionCard").hidden = true;
  document.querySelector("#showMistakeReview").hidden = true;
  const [summary, , reviewAvailability] = await Promise.all([
    loadChallengeSummary(), loadAvailableChallengeBanks(), supabaseClient.rpc("get_available_pet_review_banks"),
    loadChallengeWeekBoard("challenge"),
  ]);
  document.querySelector("#showMistakeReview").hidden = Boolean(reviewAvailability.error);
  // 设了学习进度的学生默认进“本课闯关”；没设的照旧整级。
  if (!challengeState.modeChosen) {
    const defaultMode = summary?.progress_bank_id ? "lesson" : "level";
    if (!challengeModeIs(defaultMode)) await setChallengeMode(defaultMode);
  }
  if (reviewAvailability.error && challengeState.reviewMode) await setChallengeMode("level");
  document.querySelector("#showChoiceChallenge").focus();
}

async function showChallengeRecords() {
  if (!canEdit) return;
  await loadAdminChallengeRecords();
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  challengeRecordsPage.hidden = false;
  document.body.classList.add("is-admin-view");
  document.querySelector("#refreshChallengeRecords").focus();
}

function hideAdminPages() {
  setTouchTimelineEditing(false);
  window.CourseOperations?.hide();
  document.querySelector("#courseHolidayPage").hidden = true;
  adminHub.hidden = true;
  studentManagementPage.hidden = true;
  attendanceManagementPage.hidden = true;
  petManagementPage.hidden = true;
  petBattleHistoryPage.hidden = true;
  petDetailPage.hidden = true;
  petLeaderboardPage.hidden = true;
  coinShopPage.hidden = true;
  studentChallengePage.hidden = true;
  challengeRecordsPage.hidden = true;
  questionBankPage.hidden = true;
  questionReviewPage.hidden = true;
}

function showScheduleView() {
  if (!canEdit && currentUser) setStudentTab("schedule");
  scheduleSection.hidden = false;
  pageFooter.hidden = false;
  hideAdminPages();
  document.body.classList.remove("is-admin-view");
  if (scheduleRenderPending) renderSchedule();
}

function renderAdminHubCounts() {
  document.querySelector("#adminStudentCount").textContent = `${students.length} 人`;
  document.querySelector("#assignedPetCount").textContent = `${students.filter((student) => student.pet).length} 人已分配`;
  renderTodayAttendanceCount();
  document.querySelector("#adminCoinShopCount").textContent = `${coinShopProducts.length} 件商品`;
  if (questionBank.length) renderQuestionBankSummary();
}

async function showAdminHub() {
  if (!canEdit) return;
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  adminHub.hidden = false;
  window.AdminLayout?.refresh();
  document.body.classList.add("is-admin-view");
  document.querySelector("#openStudentManagement").focus();
  renderAdminHubCounts();
  await refreshAdminHubData();
}

let adminHubRefresh = null;
function refreshAdminHubData() {
  // Repeated Back clicks share one refresh; never download all questions here.
  if (adminHubRefresh) return adminHubRefresh;
  const userId = currentUser?.id;
  adminHubRefresh = (async () => {
    const [, banks, products, holidayAvailability] = await Promise.all([
      loadStudents(), supabaseClient.rpc("get_admin_pet_challenge_banks"),
      supabaseClient.from("coin_shop_products").select("id", { count: "exact", head: true }),
      window.CourseOperations?.ready ? Promise.resolve({ error: null }) : supabaseClient.rpc("get_course_holiday_batches"),
      window.CourseOperations?.ready
        ? Promise.all([window.CourseOperations.refreshDashboard(), loadAttendanceHistory({ quiet: true })])
        : Promise.all([loadTodayAttendanceSummary(), loadAttendanceHistory({ quiet: true })]),
    ]);
    if (!canEdit || currentUser?.id !== userId) return;
    document.querySelector("#openCourseHoliday").hidden = Boolean(holidayAvailability.error);
    window.AdminLayout?.refresh();
    if (!banks.error) document.querySelector("#adminQuestionCount").textContent = `${(banks.data || []).reduce((n, bank) => n + Number(bank.active_question_count || 0), 0)} 道启用`;
    if (!products.error) document.querySelector("#adminCoinShopCount").textContent = `${products.count || 0} 件商品`;
  })().catch(() => showStatus("后台数据刷新失败，可返回重试；已显示的数据仍可查看")).finally(() => { adminHubRefresh = null; });
  return adminHubRefresh;
}

async function showStudentManagement() {
  if (!canEdit) return;
  hideAdminPages();
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  studentManagementPage.hidden = false;
  document.body.classList.add("is-admin-view");
  renderStudentList();
  document.querySelector("#studentUsernameInput").focus();
  // 学习进度单独读，读不到不影响学生列表（老测试环境里没有这个函数时直接跳过）。
  await Promise.all([loadStudents(), window.loadChallengeProgress?.()]);
}

async function showAttendanceManagement() {
  if (!canEdit) return;
  selectedAttendanceDate = toISODate(getScheduleToday());
  expandedAttendanceDate = null;
  // Open the page at once with whatever is already known, then refresh in the background.
  const cached = attendanceCache.get(selectedAttendanceDate);
  attendanceRecords = cached || [];
  attendanceLoading = !cached;
  hideAdminPages();
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  attendanceManagementPage.hidden = false;
  document.body.classList.add("is-admin-view");
  renderAttendance();
  document.querySelector("#markAllPresent").focus();
  const scheduleRefresh = loadSchedule({ quiet: true });
  await Promise.all([loadAttendance(), loadAttendanceHistory({ quiet: true }), scheduleRefresh]);
  remergeAttendanceHistory();
}

async function showPetManagement() {
  if (!canEdit) return;
  hideAdminPages();
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  petManagementPage.hidden = false;
  document.body.classList.add("is-admin-view");
  renderPetStudentList();
  document.querySelector("#petStudentList")?.querySelector("button")?.focus();
  await Promise.all([loadStudents(), loadPetBattleHistory()]);
}

function renderFullPetBattleHistory() {
  const student = getOwnerById(selectedBattleHistoryStudentId);
  const battles = student ? getStudentPetBattles(student.id) : [];
  const wins = student ? battles.filter((battle) => battle.winner_id === student.id).length : 0;
  document.querySelector("#petBattleHistoryTitle").textContent = student ? `${student.username}的对战记录` : "全部对战记录";
  document.querySelector("#petBattleHistoryStudent").textContent = student?.username || "学生";
  document.querySelector("#petBattleHistoryTotal").textContent = String(battles.length);
  document.querySelector("#petBattleHistoryWins").textContent = String(wins);
  document.querySelector("#petBattleHistoryLosses").textContent = String(battles.length - wins);
  document.querySelector("#petBattleHistoryList").replaceChildren(
    ...battles.map((battle) => renderAdminPetBattleRecord(battle, student)),
  );
  document.querySelector("#petBattleHistoryEmpty").hidden = battles.length > 0;
  if (window.lucide) window.lucide.createIcons();
}

function showFullPetBattleHistory(studentId) {
  if (!canEdit || !getOwnerById(studentId)) return;
  selectedBattleHistoryStudentId = studentId;
  hideAdminPages();
  petBattleHistoryPage.hidden = false;
  renderFullPetBattleHistory();
  document.querySelector("#closePetBattleHistory").focus();
}

async function showQuestionBank() {
  if (!canEdit) return;
  await loadQuestionBank();
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  questionBankPage.hidden = false;
  document.body.classList.add("is-admin-view");
  document.querySelector("#questionBankFile").focus();
}

function showQuestionReview() {
  if (!canEdit || importedQuestions.length === 0) return;
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  questionReviewPage.hidden = false;
  document.body.classList.add("is-admin-view");
  renderQuestionBanks();
  renderImportedQuestionPreview();
  document.querySelector("#closeQuestionReview").focus();
}

async function showPetLeaderboard(returnView = canEdit ? "admin" : "schedule") {
  petLeaderboardReturnView = returnView;
  if (!canEdit) setStudentTab("pet");
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  petLeaderboardPage.hidden = false;
  document.body.classList.add("is-admin-view");
  setLeaderboardTab("pet");
  await loadPetLeaderboard();
  document.querySelector("#closePetLeaderboard").focus();
}

async function showCoinShop() {
  if (!currentUser) return;
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  coinShopPage.hidden = false;
  document.body.classList.add("is-admin-view");
  document.querySelector("#coinShopCreateSection").hidden = !canEdit;
  document.querySelector("#coinShopOrdersSection").hidden = !canEdit;
  if (canEdit) void window.CourseOperations?.mountOrders(document.querySelector("#coinShopOrdersList"));
  document.querySelector("#coinShopStudentSummary").hidden = canEdit;
  document.querySelector("#coinShopListTitle").textContent = canEdit ? "全部商品" : "可兑换商品";
  document.querySelector("#closeCoinShop span").textContent = canEdit ? "返回管理后台" : "返回学习挑战";
  await loadCoinShopProducts();
  if (canEdit) document.querySelector("#coinShopNameInput").focus();
  else document.querySelector("#closeCoinShop").focus();
}

async function showPetDetail() {
  const pet = petCatalog.find((item) => item.id === currentUser?.pet);
  if (!currentUser || !pet) return;
  if (!canEdit) await Promise.all([loadAdminPetComparison(), loadDailyPetBattleCount()]);
  petDetailReturnView = "schedule";
  setStudentTab("pet");
  scheduleSection.hidden = true;
  pageFooter.hidden = true;
  hideAdminPages();
  petDetailPage.hidden = false;
  document.body.classList.add("is-admin-view");
  renderPetDetail();
  document.querySelector("#petNameInput").focus();
}

function updateCopyModeUI() {
  copyModeBar.hidden = !copiedCourse || !canEdit || scheduleView !== "week";
  document.body.classList.toggle("is-copying-course", Boolean(copiedCourse && canEdit && scheduleView === "week"));
  document.querySelector("#copiedCourseName").textContent = copiedCourse?.name || "";
  if (window.lucide) window.lucide.createIcons();
}

function clearCopyMode() {
  copiedCourse = null;
  updateCopyModeUI();
}

function updatePermissionUI() {
  setTouchTimelineEditing(false);
  document.body.classList.toggle("can-edit", canEdit);
  document.querySelector("#addCourse").hidden = !canEdit;
  document.querySelector("#studentManagerButton").hidden = !canEdit;
  document.querySelector("#openStudentChallenge").hidden = canEdit || !currentUser;
  document.querySelector("#studentTabbar").hidden = canEdit || !currentUser;
  document.body.classList.toggle("has-student-tabbar", !canEdit && Boolean(currentUser));
  setStudentTab("schedule");
  dialogCourseActions.hidden = !canEdit || formMode !== "view" || !selectedCourseId;
  document.querySelector("#permissionHint").textContent = canEdit
    ? `${currentUser?.username || "曾老师"} · 可管理课程、学生账号和课次进度`
    : `${currentUser?.username || "访客"} · 只显示分配给你的课程`;
  updateLessonSummary();
  updateVisitorPet();

  authButton.setAttribute("aria-label", "退出登录");
  authButton.innerHTML = `<i data-lucide="log-out"></i><span>退出登录</span>`;

  if (!canEdit && formMode !== "view" && dialog.open) dialog.close();
  if (!canEdit) {
    clearCopyMode();
    showScheduleView();
  }
  updateCopyModeUI();
  if (window.lucide) window.lucide.createIcons();
  renderSchedule();
  refreshOpenDialog();
}

function getCourseStudentNames(course) {
  if (!canEdit) return [currentUser?.username].filter(Boolean);
  return students
    .filter((student) => course.studentIds.includes(student.id))
    .map((student) => student.username);
}

function createHolidayBadge(info, { includeName = false } = {}) {
  if (!info) return null;
  const wrapper = createElement("span", `calendar-day-status is-${info.type}${info.provisional ? " is-provisional" : ""}`);
  const kind = info.type === "workday" ? "调休上班" : info.provisional ? "法定放假，调休待国务院公布" : "法定放假";
  const badge = createElement("i", `calendar-status-badge is-${info.type}`, info.label);
  badge.setAttribute("aria-hidden", "true");
  wrapper.setAttribute("aria-label", `${info.name}，${kind}`);
  wrapper.title = `${info.name} · ${kind}`;
  wrapper.append(badge);
  if (includeName) wrapper.append(createElement("small", "", info.name));
  return wrapper;
}

function createCalendarCourseButton(course, date) {
  const button = createElement("button", "calendar-course-chip");
  button.type = "button";
  button.setAttribute("aria-label", `${course.name}，${formatTime(course.startTime)} 至 ${formatTime(getCourseEnd(course))}`);
  button.title = `${course.name} · ${formatTime(course.startTime)} - ${formatTime(getCourseEnd(course))}`;
  button.append(
    createElement("span", "", formatTime(course.startTime)),
    createElement("strong", "", course.name),
  );
  applyCourseColor(button, getEffectiveCourseColor(course));
  button.dataset.courseId = course.id;
  markCourseTimeState(button, date, course);
  renderCourseAttendanceMarks(button);
  const drag = calendarOverview.classList.contains("is-month-view") ? enableMonthChipDrag(button, course, date) : null;
  button.addEventListener("click", (event) => {
    if (drag?.consumeClick()) { event.preventDefault(); return; }
    showCourse(course.id, toISODate(date));
  });
  return button;
}

// Month view: drag a lesson onto any other day on show, the greyed days of the months either side included (same time
// of day). Repeating lessons ask whether to move only this lesson or this and the following ones, like the week view.
const maxRepeatDayShift = 30; // change_course_occurrences refuses more
function enableMonthChipDrag(chip, course, date) {
  let state = null;
  let swallowClick = false;
  const clearTarget = () => calendarOverview.querySelectorAll(".month-day.is-drop-target").forEach((cell) => cell.classList.remove("is-drop-target"));
  const cellAt = (x, y) => document.elementFromPoint(x, y)?.closest(".month-day[data-date]") || null;
  const shiftTo = (isoDate) => Math.round((parseISODate(isoDate) - date) / 86400000);
  const tooFar = (isoDate) => course.repeatIntervalDays !== null && Math.abs(shiftTo(isoDate)) > maxRepeatDayShift;
  const end = () => {
    state?.ghost?.remove();
    chip.classList.remove("is-dragging");
    chip.removeAttribute("aria-grabbed");
    document.body.classList.remove("is-month-dragging");
    clearTarget();
    state = null;
  };

  chip.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !allowsTimelineGesture(event) || chip.classList.contains("is-saving")) return;
    state = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, isTouch: event.pointerType !== "mouse", moved: false, ghost: null, target: null };
    chip.setPointerCapture(event.pointerId);
  });

  chip.addEventListener("pointermove", (event) => {
    if (!state || event.pointerId !== state.pointerId) return;
    if (!state.moved && Math.hypot(event.clientX - state.x, event.clientY - state.y) < (state.isTouch ? 12 : 5)) return;
    event.preventDefault();
    if (!state.moved) {
      state.moved = true;
      const rect = chip.getBoundingClientRect();
      const ghost = chip.cloneNode(true);
      ghost.classList.add("month-drag-ghost");
      ghost.removeAttribute("id");
      ghost.setAttribute("aria-hidden", "true");
      Object.assign(ghost.style, { position: "fixed", left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, margin: "0", pointerEvents: "none", zIndex: "60" });
      state.offsetX = state.x - rect.left;
      state.offsetY = state.y - rect.top;
      state.ghost = ghost;
      calendarOverview.append(ghost); // inside the month view so its chip styles still apply
      chip.classList.add("is-dragging");
      chip.setAttribute("aria-grabbed", "true");
      document.body.classList.add("is-month-dragging");
    }
    state.ghost.style.left = `${event.clientX - state.offsetX}px`;
    state.ghost.style.top = `${event.clientY - state.offsetY}px`;
    const cell = cellAt(event.clientX, event.clientY);
    if (cell !== state.target) {
      clearTarget();
      state.target = cell;
      if (cell && cell.dataset.date !== toISODate(date) && !tooFar(cell.dataset.date)) cell.classList.add("is-drop-target");
    }
  });

  chip.addEventListener("pointerup", async (event) => {
    if (!state || event.pointerId !== state.pointerId) return;
    if (chip.hasPointerCapture(event.pointerId)) chip.releasePointerCapture(event.pointerId);
    const moved = state.moved;
    const targetCell = state.target;
    const target = targetCell?.dataset.date || null;
    end();
    if (!moved) return;
    swallowClick = true;
    if (!target || target === toISODate(date)) return;
    if (tooFar(target)) { showStatus(`重复课程一次最多移动 ${maxRepeatDayShift} 天，请分两次拖动`); return; }
    const dayShift = shiftTo(target);
    // Show it on the new day straight away, in time order; the reload after saving redraws the month
    // (and a cancelled or failed move puts it back).
    const list = targetCell.querySelector(".month-course-list");
    const after = [...list.querySelectorAll(".calendar-course-chip")].find((other) => Number(other.dataset.start) > course.startTime);
    list.insertBefore(chip, after || null);
    chip.classList.add("is-saving");
    await moveCourseOccurrenceByDays(course, toISODate(date), dayShift);
  });

  chip.addEventListener("pointercancel", () => { if (state) end(); });

  return { consumeClick: () => { const value = swallowClick; swallowClick = false; return value; } };
}

async function moveCourseOccurrenceByDays(course, occurrenceDate, dayShift) {
  if (!canEdit || !dayShift) { renderSchedule(); return false; }
  if (course.repeatIntervalDays !== null) {
    return persistScopedCourseChange(course, occurrenceDate, { start_time: course.startTime, day_shift: dayShift });
  }
  const candidate = {
    ...course,
    startDate: toISODate(addDays(parseISODate(course.startDate), dayShift)),
    repeatEndDate: course.repeatEndDate ? toISODate(addDays(parseISODate(course.repeatEndDate), dayShift)) : null,
    repeatWeekdays: shiftRepeatWeekdays(course.repeatWeekdays, dayShift),
  };
  const conflicts = getSeriesConflicts(candidate, course.id);
  if (conflicts.length && !await requestCourseConflictConfirmation(candidate, conflicts)) {
    showStatus("已取消移动，课程恢复原位置");
    renderSchedule();
    return false;
  }
  showStatus("正在移动课程…");
  await persistCourseUpdate(course, candidate, "课程已移动并实时同步", conflicts.length > 0);
  return true;
}

// Lessons that already happened fade out; the one in progress is emphasised.
function getOccurrenceTimeState(date, startTime, endTime, nowMinutes = getScheduleTimeMinutes()) {
  if (date.getTime() < scheduleToday.getTime()) return "past";
  if (!sameDay(date, scheduleToday)) return "upcoming";
  if (endTime <= nowMinutes) return "past";
  return startTime <= nowMinutes ? "current" : "upcoming";
}

function markCourseTimeState(element, date, course) {
  element.dataset.occurrenceDate = toISODate(date);
  element.dataset.start = String(course.startTime);
  element.dataset.end = String(getCourseEnd(course));
  applyCourseTimeState(element);
}

function applyCourseTimeState(element, nowMinutes = getScheduleTimeMinutes()) {
  const state = getOccurrenceTimeState(parseISODate(element.dataset.occurrenceDate), Number(element.dataset.start), Number(element.dataset.end), nowMinutes);
  element.classList.toggle("is-past", state === "past");
  element.classList.toggle("is-current", state === "current");
}

function refreshCourseTimeStates() {
  const nowMinutes = getScheduleTimeMinutes();
  document.querySelectorAll(".course-card[data-start], .calendar-course-chip[data-start]").forEach((element) => {
    const wasDue = element.classList.contains("is-past") || element.classList.contains("is-current");
    applyCourseTimeState(element, nowMinutes);
    const isDue = element.classList.contains("is-past") || element.classList.contains("is-current");
    if (wasDue !== isDue) renderCourseAttendanceMarks(element);
  });
}

// ---------- Attendance on the schedule: marks on each lesson, check-in from the lesson dialog ----------
const attendanceMarkLetters = { present: "到", makeup: "补", leave: "假", "": "待" };
const scheduleAttendanceReminderDays = 30;

function getScheduleAttendanceStatus(courseId, studentId, isoDate) {
  return scheduleAttendance.get(isoDate)?.get(`${courseId}|${studentId}`) || "";
}

function setScheduleAttendanceStatus(courseId, studentId, isoDate, status) {
  if (!scheduleAttendance.has(isoDate)) scheduleAttendance.set(isoDate, new Map());
  const records = scheduleAttendance.get(isoDate);
  if (status) records.set(`${courseId}|${studentId}`, status);
  else records.delete(`${courseId}|${studentId}`);
}

// Students due in one lesson, mirroring get_attendance_for_date_v3: active members who had
// already joined on that date, plus anyone who has a record for it.
function getOccurrenceRoster(course, isoDate) {
  const records = scheduleAttendance.get(isoDate) || new Map();
  const studentIds = course.studentIds.filter((studentId) => {
    if (records.has(`${course.id}|${studentId}`)) return true;
    const student = students.find((item) => item.id === studentId);
    if (!student || student.disabled_at) return false;
    const joinedOn = course.studentJoinedOn?.[studentId];
    return !joinedOn || joinedOn <= isoDate;
  });
  records.forEach((_, key) => {
    const [courseId, studentId] = key.split("|");
    if (courseId === course.id && !studentIds.includes(studentId)) studentIds.push(studentId);
  });
  return studentIds.map((studentId) => {
    const student = students.find((item) => item.id === studentId);
    return { studentId, student, name: student?.username || "学生", status: records.get(`${course.id}|${studentId}`) || "" };
  });
}

function describeOccurrenceAttendance(roster) {
  return attendanceHistoryStatusOptions
    .map(({ value, label }) => {
      const names = roster.filter((entry) => entry.status === value).map((entry) => entry.name);
      return names.length ? `${label}：${names.join("、")}` : "";
    })
    .filter(Boolean)
    .join("\n");
}

function renderCourseAttendanceMarks(element) {
  element.querySelector(".course-attendance")?.remove();
  if (!canEdit) return;
  const course = schedule.find((item) => item.id === element.dataset.courseId);
  const isoDate = element.dataset.occurrenceDate;
  if (!course || !isoDate || !scheduleAttendanceLoaded.has(isoDate)) return;
  const roster = getOccurrenceRoster(course, isoDate);
  // Lessons that have started also show who is still unrecorded; later ones only show advance records.
  // Older lessons skip that reminder: before September 2026 attendance was kept per day, not per lesson.
  const isDue = (element.classList.contains("is-past") || element.classList.contains("is-current"))
    && isoDate >= toISODate(addDays(getScheduleToday(), -scheduleAttendanceReminderDays));
  const shown = roster.filter((entry) => entry.status || isDue);
  const isChip = element.classList.contains("calendar-course-chip");
  const baseTitle = isChip
    ? `${course.name} · ${formatTime(course.startTime)} - ${formatTime(getCourseEnd(course))}`
    : "点击打卡、查看详情；拖动调整时间";
  element.title = shown.length ? `${describeOccurrenceAttendance(shown)}\n${baseTitle}` : baseTitle;
  if (!shown.length) return;
  const marks = createElement("span", "course-attendance");
  if (isChip) {
    attendanceHistoryStatusOptions.forEach(({ value }) => {
      const count = shown.filter((entry) => entry.status === value).length;
      if (count) marks.append(createElement("span", `attendance-mark is-${value || "pending"}`, `${attendanceMarkLetters[value]}${count}`));
    });
  } else {
    shown.forEach((entry) => {
      const mark = createElement("span", `attendance-mark is-${entry.status || "pending"}`);
      mark.append(createElement("b", "", attendanceMarkLetters[entry.status]), createElement("span", "", entry.name));
      marks.append(mark);
    });
  }
  element.append(marks);
}

function renderScheduleAttendanceMarks() {
  document.querySelectorAll(".course-card[data-course-id], .calendar-course-chip[data-course-id]").forEach(renderCourseAttendanceMarks);
}

function getScheduleAttendanceRange() {
  if (scheduleView === "week") return [selectedWeekStart, addDays(selectedWeekStart, 6)];
  if (scheduleView === "month") {
    const start = getMonthCalendarStart(selectedCalendarDate);
    return [start, addDays(start, 41)];
  }
  return null;
}

async function loadScheduleAttendance({ force = false, range = getScheduleAttendanceRange() } = {}) {
  if (!canEdit || !currentUser || !range) return false;
  const dates = [];
  for (let date = range[0]; date <= range[1]; date = addDays(date, 1)) dates.push(toISODate(date));
  if (!force && dates.every((isoDate) => scheduleAttendanceLoaded.has(isoDate))) return true;
  const generation = scheduleAttendanceGeneration;
  const { data, error } = await supabaseClient
    .from("course_attendance")
    .select("student_id, course_id, attendance_date, status")
    .gte("attendance_date", dates[0])
    .lte("attendance_date", dates[dates.length - 1]);
  // A save or realtime change since the request started makes this snapshot stale.
  if (generation !== scheduleAttendanceGeneration || !canEdit || attendancePending.size || attendanceAllRunning || error) return false;
  dates.forEach((isoDate) => {
    scheduleAttendance.set(isoDate, new Map());
    scheduleAttendanceLoaded.add(isoDate);
  });
  (data || []).forEach((row) => setScheduleAttendanceStatus(row.course_id, row.student_id, row.attendance_date, row.status));
  renderScheduleAttendanceMarks();
  renderDialogAttendance();
  return true;
}

function refreshScheduleAttendance() {
  if (!canEdit) return;
  scheduleAttendanceGeneration += 1;
  scheduleAttendanceLoaded.clear();
  const range = getScheduleAttendanceRange();
  if (range) void loadScheduleAttendance({ force: true, range });
  else if (dialog.open && selectedOccurrenceDate) {
    const date = parseISODate(selectedOccurrenceDate);
    void loadScheduleAttendance({ force: true, range: [date, date] });
  }
}

function getDialogOccurrence() {
  if (!canEdit || !dialog.open || formMode !== "view" || !selectedCourseId) return null;
  const course = schedule.find((item) => item.id === selectedCourseId);
  if (!course) return null;
  return { course, isoDate: selectedOccurrenceDate || course.startDate };
}

function renderDialogAttendance() {
  const section = document.querySelector("#dialogAttendance");
  if (!section) return;
  const occurrence = getDialogOccurrence();
  const studentsRow = document.querySelector("#dialogStudents").closest("p");
  section.hidden = !occurrence;
  studentsRow.hidden = false;
  if (!occurrence) return;
  const { course, isoDate } = occurrence;
  const list = document.querySelector("#dialogAttendanceList");
  const hint = document.querySelector("#dialogAttendanceHint");
  const allButton = document.querySelector("#dialogAttendanceAll");
  const todayIso = toISODate(getScheduleToday());
  hint.textContent = isoDate > todayIso
    ? "提前登记 · 到课会立即扣 1 次课时"
    : isoDate === todayIso ? "今天" : formatAttendanceDay(isoDate);
  if (!scheduleAttendanceLoaded.has(isoDate)) {
    list.replaceChildren(createElement("p", "dialog-attendance-empty", "正在读取这节课的打卡…"));
    allButton.hidden = true;
    const date = parseISODate(isoDate);
    void loadScheduleAttendance({ range: [date, date] });
    return;
  }
  const roster = getOccurrenceRoster(course, isoDate);
  studentsRow.hidden = roster.length > 0;
  allButton.hidden = !roster.some((entry) => !entry.status);
  allButton.disabled = attendanceAllRunning;
  if (!roster.length) {
    list.replaceChildren(createElement("p", "dialog-attendance-empty", "这节课还没有分配学生"));
    return;
  }
  const lowThreshold = window.CourseOperations?.lowThreshold ?? 3;
  list.replaceChildren(...roster.map((entry) => {
    const row = createElement("div", `dialog-attendance-row${entry.status ? " is-recorded" : ""}`);
    const identity = createElement("div", "dialog-attendance-identity");
    const color = createElement("i", "student-color-indicator");
    color.style.setProperty("--student-color", entry.student?.color || defaultCourseAccent);
    identity.append(color, createElement("strong", "", entry.name));
    if (entry.student) {
      const remaining = getStudentRemainingCount(entry.student);
      identity.append(createElement("small", remaining === 0 ? "is-empty" : remaining <= lowThreshold ? "is-low" : "", `剩 ${remaining} 次`));
    }
    const controls = createElement("div", "dialog-attendance-controls");
    const rowBusy = attendanceAllRunning || attendancePending.has(attendanceKey(course.id, entry.studentId, isoDate));
    attendanceStatusOptions.forEach(({ value, label, className }) => {
      const button = createElement("button", `dialog-attendance-choice ${className}${entry.status === value ? " is-selected" : ""}`, label);
      button.type = "button";
      button.disabled = rowBusy;
      button.setAttribute("aria-pressed", String(entry.status === value));
      button.addEventListener("click", () => setOccurrenceAttendance(course, isoDate, entry.studentId, value));
      controls.append(button);
    });
    const undo = createElement("button", "dialog-attendance-undo", "撤销");
    undo.type = "button";
    undo.hidden = !entry.status;
    undo.disabled = rowBusy;
    undo.title = "改回待打卡；原为到课会返还 1 次课时";
    undo.addEventListener("click", () => clearOccurrenceAttendance(course, isoDate, entry.studentId));
    controls.append(undo);
    row.append(identity, controls);
    return row;
  }));
}

function renderOccurrenceAttendanceChange() {
  renderScheduleAttendanceMarks();
  renderDialogAttendance();
}

function describeAttendanceSaveError(error) {
  const message = String(error?.message || "");
  if (message.includes("课程次数不足") || message.includes("旧版按日记录")) return message;
  if (message.includes("未分配此课程")) return "该学生这天没有这节课，无法打卡";
  if (message.includes("invalid attendance status or date") || error?.code === "PGRST202") return "提前打卡和撤销需要先更新数据库，暂时只能给今天及以前的课打卡";
  return "打卡保存失败，请稍后重试";
}

function afterOccurrenceAttendanceSaved(isoDate) {
  attendanceCache.delete(isoDate);
  const todayIso = toISODate(getScheduleToday());
  const tasks = [loadStudents()];
  if (!attendanceManagementPage.hidden) tasks.push(loadAttendance());
  if (isoDate <= todayIso) tasks.push(loadAttendanceHistory({ quiet: true }));
  if (isoDate === todayIso) tasks.push(loadTodayAttendanceSummary());
  void Promise.all(tasks).then(() => refreshScheduleAttendance());
}

// The lesson balance moves with the mark straight away; the server's figures replace it after the
// save (afterOccurrenceAttendanceSaved reloads the students).
function shiftStudentLessons(studentId, from, to) {
  const delta = (to === "present" ? 1 : 0) - (from === "present" ? 1 : 0);
  const student = students.find((item) => item.id === studentId);
  // Never below 0, like the database (a renewal resets 已上, so undoing an older 到课 has nothing to refund).
  if (student && delta) student.current_lesson_count = Math.max(0, (Number(student.current_lesson_count) || 0) + delta);
}

// Saves are optimistic: the mark, the balance and the message change on the click, and only a
// failed save puts things back (with the reason).
async function setOccurrenceAttendance(course, isoDate, studentId, status) {
  const key = attendanceKey(course.id, studentId, isoDate);
  if (!canEdit || attendanceAllRunning || attendancePending.has(key)) return;
  const previous = getScheduleAttendanceStatus(course.id, studentId, isoDate);
  if (previous === status) return;
  const student = students.find((item) => item.id === studentId);
  if (status === "present" && previous !== "present" && student && getStudentRemainingCount(student) === 0) {
    showStatus(`${student.username}无法进行打卡，课程次数不足`, { label: "去续课", run: () => window.CourseOperations?.renewLessons(studentId) });
    return;
  }
  attendancePending.add(key);
  scheduleAttendanceGeneration += 1;
  setScheduleAttendanceStatus(course.id, studentId, isoDate, status);
  shiftStudentLessons(studentId, previous, status);
  renderOccurrenceAttendanceChange();
  const name = student?.username || "学生";
  const refunded = previous === "present" ? "；已返还原到课的课时" : "";
  const messages = {
    present: `${name} 已登记到课，扣 1 次课时`,
    makeup: `${name} 已登记补课，不扣课时${refunded}`,
    leave: `${name} 已登记请假，不扣课时${refunded}`,
  };
  showStatus(messages[status]);
  const { error } = await supabaseClient.rpc("set_attendance_for_date_v3", {
    p_student_id: studentId,
    p_course_id: course.id,
    p_attendance_date: isoDate,
    p_status: status,
  });
  attendancePending.delete(key);
  if (error) {
    setScheduleAttendanceStatus(course.id, studentId, isoDate, previous);
    shiftStudentLessons(studentId, status, previous);
    renderOccurrenceAttendanceChange();
    showStatus(describeAttendanceSaveError(error));
    return;
  }
  renderOccurrenceAttendanceChange();
  afterOccurrenceAttendanceSaved(isoDate);
}

async function clearOccurrenceAttendance(course, isoDate, studentId) {
  const key = attendanceKey(course.id, studentId, isoDate);
  if (!canEdit || attendanceAllRunning || attendancePending.has(key)) return;
  const previous = getScheduleAttendanceStatus(course.id, studentId, isoDate);
  if (!previous) return;
  attendancePending.add(key);
  scheduleAttendanceGeneration += 1;
  setScheduleAttendanceStatus(course.id, studentId, isoDate, "");
  shiftStudentLessons(studentId, previous, "");
  renderOccurrenceAttendanceChange();
  const name = students.find((item) => item.id === studentId)?.username || "学生";
  showStatus(`${name} 已改回待打卡${previous === "present" ? "，返还 1 次课时" : ""}`);
  const { error } = await supabaseClient.rpc("clear_attendance_for_date_v3", {
    p_student_id: studentId,
    p_course_id: course.id,
    p_attendance_date: isoDate,
  });
  attendancePending.delete(key);
  if (error) {
    setScheduleAttendanceStatus(course.id, studentId, isoDate, previous);
    shiftStudentLessons(studentId, "", previous);
    renderOccurrenceAttendanceChange();
    showStatus(describeAttendanceSaveError(error));
    return;
  }
  renderOccurrenceAttendanceChange();
  afterOccurrenceAttendanceSaved(isoDate);
}

// "全部到课": every pending student is marked at once and the saves go out together (they used to
// go one after another, one round trip each).
async function markOccurrenceAllPresent() {
  const occurrence = getDialogOccurrence();
  if (!occurrence || attendanceAllRunning || attendancePending.size) return;
  const { course, isoDate } = occurrence;
  const pending = getOccurrenceRoster(course, isoDate).filter((entry) => !entry.status);
  if (!pending.length) return;
  const skipped = [];
  const marking = pending.filter((entry) => {
    if (entry.student && getStudentRemainingCount(entry.student) === 0) { skipped.push(entry.name); return false; }
    return true;
  });
  attendanceAllRunning = true;
  scheduleAttendanceGeneration += 1;
  marking.forEach((entry) => {
    setScheduleAttendanceStatus(course.id, entry.studentId, isoDate, "present");
    shiftStudentLessons(entry.studentId, "", "present");
  });
  renderOccurrenceAttendanceChange();
  if (marking.length) showStatus(`已登记 ${marking.length} 人到课${skipped.length ? `；${skipped.join("、")}课程次数不足，未打卡` : ""}`);
  const results = await Promise.all(marking.map((entry) => supabaseClient.rpc("set_attendance_for_date_v3", {
    p_student_id: entry.studentId,
    p_course_id: course.id,
    p_attendance_date: isoDate,
    p_status: "present",
  }).then(({ error }) => ({ entry, error }), (error) => ({ entry, error }))));
  let checkedIn = 0;
  let failure = null;
  results.forEach(({ entry, error }) => {
    if (!error) { checkedIn += 1; return; }
    setScheduleAttendanceStatus(course.id, entry.studentId, isoDate, "");
    shiftStudentLessons(entry.studentId, "present", "");
    if (String(error.message || "").includes("课程次数不足")) skipped.push(entry.name);
    else failure = failure || error;
  });
  attendanceAllRunning = false;
  renderOccurrenceAttendanceChange();
  if (failure) showStatus(describeAttendanceSaveError(failure));
  else if (checkedIn !== marking.length || !marking.length) {
    showStatus(`${checkedIn ? `已登记 ${checkedIn} 人到课` : "没有新增到课"}${skipped.length ? `；${skipped.join("、")}课程次数不足，未打卡` : ""}`);
  }
  if (checkedIn) afterOccurrenceAttendanceSaved(isoDate);
}

function renderScheduleSummary(occurrences, periodLabel) {
  const totalMinutes = occurrences.reduce((total, occurrence) => total + occurrence.course.duration, 0);
  document.querySelector("#courseCount").textContent = String(schedule.length);
  occurrencePeriodLabel.textContent = `${periodLabel}排课`;
  document.querySelector("#occurrenceCount").textContent = String(occurrences.length);
  document.querySelector("#durationCount").textContent = (totalMinutes / 60).toFixed(1).replace(".0", "");
  void window.CourseOperations?.scheduleSummary();
}

function updateScheduleViewControls() {
  document.body.classList.toggle("phone-timeline", isPhoneTimelineDevice());
  document.querySelector("#touchTimelineControls").hidden = !canEdit || scheduleView !== "week" || !isPhoneTimelineDevice();
  if (scheduleView !== "week") setTouchTimelineEditing(false);
  scheduleViewSwitcher.querySelectorAll("[data-schedule-view]").forEach((button) => {
    const isActive = button.dataset.scheduleView === scheduleView;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  const periodNames = { week: "本周", month: "本月", year: "今年" };
  const pickerNames = { week: "选择周次", month: "选择月份", year: "选择年份" };
  document.querySelector("#todayButton span").textContent = "今天";
  document.querySelector("#todayButton").setAttribute("aria-label", `返回${periodNames[scheduleView]}`);
  document.querySelector("#currentWeek").disabled = false;
  document.querySelector("#currentWeek").setAttribute("aria-label", pickerNames[scheduleView]);
  document.querySelector("#currentWeek").title = pickerNames[scheduleView];
  updateCopyModeUI();
}

function updateHolidayDataNote(year) {
  const note = document.querySelector("#holidayDataNote");
  const holidaySchedule = officialHolidaySchedules[year];
  if (holidaySchedule) {
    note.textContent = `${year}年 · 国务院办公厅通知`;
    note.title = holidaySchedule.source;
    return;
  }
  note.textContent = statutoryHolidaySchedules[year] ? `${year}年 · 仅法定节日，调休待国务院公布` : `${year}年官方放假调休安排暂未收录`;
  note.removeAttribute("title");
}

function renderWeekSchedule() {
  scheduleScroll.hidden = false;
  calendarOverview.hidden = true;
  grid.replaceChildren();
  const corner = createElement("div", "grid-corner");
  grid.append(corner);

  days.forEach((day, index) => {
    const date = addDays(selectedWeekStart, index);
    const header = createElement("div", "day-header");
    header.style.gridColumn = String(index + 2);
    header.style.gridRow = "1";
    if (sameDay(date, scheduleToday)) header.classList.add("is-today");
    header.append(createElement("span", "day-weekday", day), createElement("strong", "day-number", String(date.getDate())));
    const holidayInfo = getOfficialDayInfo(date);
    if (holidayInfo) {
      header.classList.add(`is-${holidayInfo.type}`);
      header.append(createHolidayBadge(holidayInfo, { includeName: true }));
    }
    const breakInfo = getSchoolBreakInfo(date);
    if (breakInfo) {
      header.classList.add(`has-school-${breakInfo.type}`);
      header.append(createSchoolBreakTag(breakInfo));
    }
    grid.append(header);
  });

  for (let hour = timelineStart / 60; hour < timelineEnd / 60; hour += 1) {
    const time = createElement("div", `time-slot${hour * 60 === timelineStart ? " is-first" : ""}`);
    time.style.gridColumn = "1";
    time.style.gridRow = `${((hour * 60 - timelineStart) / snapMinutes) + 2} / span ${60 / snapMinutes}`;
    time.append(createElement("strong", "", `${String(hour).padStart(2, "0")}:00`));
    grid.append(time);
  }

  for (let slot = 0; slot < slotCount; slot += 1) {
    days.forEach((_, dayIndex) => {
      const cell = createElement("div", `grid-cell${slot % (60 / snapMinutes) === 0 ? " is-hour" : ""}`);
      cell.dataset.dayIndex = String(dayIndex);
      cell.dataset.slot = String(slot);
      cell.style.gridColumn = String(dayIndex + 2);
      cell.style.gridRow = String(slot + 2);
      if (sameDay(addDays(selectedWeekStart, dayIndex), scheduleToday)) cell.classList.add("is-today");
      grid.append(cell);
    });
  }

  const occurrences = getVisibleOccurrences();
  occurrences.forEach(({ course, date, dayIndex }) => {
    const card = createElement("button", `course-card${canEdit ? " is-editable" : " is-readonly"}`);
    card.type = "button";
    card.dataset.courseId = course.id;
    card.dataset.occurrenceDate = toISODate(date);
    if (course.duration <= 10) card.classList.add("is-tiny");
    else if (course.duration <= 20) card.classList.add("is-micro");
    else if (course.duration <= 40) card.classList.add("is-compact");
    else if (course.duration <= 60) card.classList.add("is-short");
    placeCourseCard(card, dayIndex, course.startTime, course.duration);
    applyCourseColor(card, getEffectiveCourseColor(course));
    markCourseTimeState(card, date, course);
    card.setAttribute("aria-label", `${course.name}，${formatTime(course.startTime)} 至 ${formatTime(getCourseEnd(course))}`);
    card.title = canEdit ? "点击打卡、查看详情；拖动调整时间" : "点击查看课程详情";
    card.append(
      createElement("strong", "", course.name),
      createElement("span", "course-time", `${formatTime(course.startTime)} - ${formatTime(getCourseEnd(course))}`),
    );
    renderCourseAttendanceMarks(card);
    enableCourseInteraction(card, course, { date, dayIndex });
    grid.append(card);
  });

  if (occurrences.length === 0) {
    const empty = createElement("div", "schedule-empty", "本周暂无课程");
    empty.style.gridColumn = "2 / 9";
    empty.style.gridRow = "2 / span 12";
    grid.append(empty);
  }

  const weekNumber = getWeekNumber(selectedWeekStart);
  const weekEnd = addDays(selectedWeekStart, 6);
  weekLabel.textContent = `第 ${weekNumber} 周`;
  weekRange.textContent = `${formatMonthDay(selectedWeekStart)} - ${formatMonthDay(weekEnd)}`;
  document.querySelector("#previousWeek").setAttribute("aria-label", "上一周");
  document.querySelector("#previousWeek").title = "上一周";
  document.querySelector("#nextWeek").setAttribute("aria-label", "下一周");
  document.querySelector("#nextWeek").title = "下一周";
  document.querySelector("#todayText").textContent = `第 ${weekNumber} 周 · 今天 ${formatMonthDay(scheduleToday)} ${days[(scheduleToday.getDay() + 6) % 7]}`;
  document.querySelector("#scheduleTitle").textContent = formatWeekRangeTitle(selectedWeekStart, weekEnd);
  renderNowLine();
  renderStudentAgenda(occurrences);
  updateHolidayDataNote(getISOWeekYear(selectedWeekStart));
  renderScheduleSummary(occurrences, "本周");
  autoFocusTodayCourse(occurrences);
}

function getScheduleTimeMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: scheduleTimeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return Number(values.hour) * 60 + Number(values.minute);
}

function selectTodayCourseForAutoFocus(todayCourses, currentMinutes) {
  return todayCourses.find(({ course }) => course.startTime + course.duration > currentMinutes) || todayCourses.at(-1) || null;
}

function calculateTimelineScrollTop(course, slotHeight, headerHeight, viewportHeight, maximumScrollTop) {
  const courseCenter = headerHeight
    + ((course.startTime - timelineStart) / snapMinutes) * slotHeight
    + (course.duration / snapMinutes) * slotHeight / 2;
  return clamp(courseCenter - viewportHeight / 2, 0, Math.max(0, maximumScrollTop));
}

function autoFocusTodayCourse(occurrences) {
  const todayKey = toISODate(scheduleToday);
  if (!currentUser || autoFocusedScheduleDate === todayKey || !sameDay(selectedWeekStart, currentWeekStart)) return;
  const todayCourses = occurrences
    .filter((occurrence) => sameDay(occurrence.date, scheduleToday))
    .sort((first, second) => first.course.startTime - second.course.startTime);
  if (!todayCourses.length) return;
  const currentMinutes = getScheduleTimeMinutes();
  const target = selectTodayCourseForAutoFocus(todayCourses, currentMinutes);
  autoFocusedScheduleDate = todayKey;
  window.requestAnimationFrame(() => {
    const slotHeight = grid.querySelector(".grid-cell")?.getBoundingClientRect().height || 6;
    const headerHeight = grid.querySelector(".day-header")?.getBoundingClientRect().height || 64;
    const targetScrollTop = calculateTimelineScrollTop(
      target.course,
      slotHeight,
      headerHeight,
      scheduleScroll.clientHeight,
      scheduleScroll.scrollHeight - scheduleScroll.clientHeight,
    );
    scheduleScroll.scrollTo({ top: targetScrollTop, behavior: "auto" });
  });
}

function renderMonthSchedule() {
  scheduleScroll.hidden = true;
  calendarOverview.hidden = false;
  calendarOverview.className = "calendar-overview is-month-view";
  calendarOverview.replaceChildren();

  const year = selectedCalendarDate.getFullYear();
  const month = selectedCalendarDate.getMonth();
  const monthStart = new Date(year, month, 1);
  const monthEnd = new Date(year, month + 1, 0);
  const calendarStart = getMonthCalendarStart(selectedCalendarDate);
  const monthGrid = createElement("div", "month-calendar-grid");
  monthGrid.setAttribute("aria-label", `${year}年${month + 1}月课程日历`);

  days.forEach((day) => monthGrid.append(createElement("strong", "calendar-weekday", day)));
  for (let dayIndex = 0; dayIndex < 42; dayIndex += 1) {
    const date = addDays(calendarStart, dayIndex);
    const isCurrentMonth = date.getMonth() === month;
    const holidayInfo = getOfficialDayInfo(date);
    const courses = getOccurrencesForDate(date);
    const cell = createElement("article", "month-day");
    cell.dataset.date = toISODate(date);
    if (!isCurrentMonth) cell.classList.add("is-outside-month");
    if (sameDay(date, scheduleToday)) cell.classList.add("is-today");
    if (holidayInfo) cell.classList.add(`is-${holidayInfo.type}`);

    const heading = createElement("div", "month-day-heading");
    const dateButton = createElement("button", "month-day-number", String(date.getDate()));
    dateButton.type = "button";
    dateButton.title = `查看${formatFullDate(date)}所在周`;
    dateButton.setAttribute("aria-label", `切换到${formatFullDate(date)}所在周`);
    dateButton.addEventListener("click", () => {
      selectedCalendarDate = new Date(date);
      selectedWeekStart = startOfWeek(date);
      setScheduleView("week");
    });
    heading.append(dateButton);
    if (holidayInfo) heading.append(createHolidayBadge(holidayInfo, { includeName: true }));
    cell.append(heading);
    const breakInfo = getSchoolBreakInfo(date);
    if (breakInfo) {
      cell.classList.add(`has-school-${breakInfo.type}`);
      cell.append(createSchoolBreakTag(breakInfo));
    }

    const courseList = createElement("div", "month-course-list");
    // Every lesson of the day is listed (the row grows), so each one can be opened or dragged (user 11-12).
    courses.forEach((course) => courseList.append(createCalendarCourseButton(course, date)));
    cell.append(courseList);
    monthGrid.append(cell);
  }
  calendarOverview.append(monthGrid);
  // Days with more lessons than fit scroll inside the cell; a fade at the bottom says there is more.
  requestAnimationFrame(() => monthGrid.querySelectorAll(".month-course-list").forEach((list) => {
    const mark = () => list.classList.toggle("has-more-below", list.scrollTop + list.clientHeight < list.scrollHeight - 2);
    mark();
    list.addEventListener("scroll", mark, { passive: true });
  }));

  const occurrences = getOccurrencesBetween(monthStart, monthEnd);
  weekLabel.textContent = `${year}年${month + 1}月`;
  weekRange.textContent = "月视图";
  document.querySelector("#previousWeek").setAttribute("aria-label", "上个月");
  document.querySelector("#previousWeek").title = "上个月";
  document.querySelector("#nextWeek").setAttribute("aria-label", "下个月");
  document.querySelector("#nextWeek").title = "下个月";
  document.querySelector("#todayText").textContent = `今天 ${formatMonthDay(scheduleToday)} ${days[(scheduleToday.getDay() + 6) % 7]} · 含节假日与调休`;
  document.querySelector("#scheduleTitle").textContent = `${year}年${month + 1}月`;
  updateHolidayDataNote(year);
  renderScheduleSummary(occurrences, "本月");
}

function renderYearSchedule() {
  scheduleScroll.hidden = true;
  calendarOverview.hidden = false;
  calendarOverview.className = "calendar-overview is-year-view";
  calendarOverview.replaceChildren();

  const year = selectedCalendarDate.getFullYear();
  const yearGrid = createElement("div", "year-calendar-grid");
  yearGrid.setAttribute("aria-label", `${year}年课程与节假日日历`);

  for (let month = 0; month < 12; month += 1) {
    const monthDate = new Date(year, month, 1);
    const monthCard = createElement("section", "year-month-card");
    monthCard.dataset.month = String(month);
    monthCard.tabIndex = 0;
    monthCard.setAttribute("role", "button");
    monthCard.setAttribute("aria-label", `查看${year}年${month + 1}月月视图`);
    monthCard.title = `点击进入${year}年${month + 1}月月视图`;
    const openMonth = () => {
      selectedCalendarDate = new Date(monthDate);
      setScheduleView("month");
    };
    monthCard.addEventListener("click", openMonth);
    monthCard.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openMonth();
    });
    monthCard.append(createElement("strong", "year-month-title", `${month + 1}月`));

    const miniature = createElement("div", "year-month-grid");
    ["一", "二", "三", "四", "五", "六", "日"].forEach((day) => miniature.append(createElement("small", "year-weekday", day)));
    const calendarStart = getMonthCalendarStart(monthDate);
    for (let dayIndex = 0; dayIndex < 42; dayIndex += 1) {
      const date = addDays(calendarStart, dayIndex);
      if (date.getMonth() !== month) {
        miniature.append(createElement("span", "year-day is-empty"));
        continue;
      }
      const holidayInfo = getOfficialDayInfo(date);
      const courseCount = getOccurrencesForDate(date).length;
      const dayCell = createElement("span", "year-day");
      if (sameDay(date, scheduleToday)) dayCell.classList.add("is-today");
      if (courseCount) dayCell.classList.add("has-course");
      if (holidayInfo) dayCell.classList.add(`is-${holidayInfo.type}`);
      const breakInfo = getSchoolBreakInfo(date);
      if (breakInfo) dayCell.classList.add(`has-school-${breakInfo.type}`);
      dayCell.title = [formatFullDate(date), holidayInfo?.name, breakInfo?.title, courseCount ? `${courseCount} 节课` : ""].filter(Boolean).join(" · ");
      dayCell.setAttribute("aria-label", dayCell.title);
      dayCell.append(createElement("b", "", String(date.getDate())));
      if (holidayInfo) dayCell.append(createHolidayBadge(holidayInfo));
      if (courseCount) dayCell.append(createElement("i", "year-course-dot", courseCount > 1 ? String(courseCount) : ""));
      miniature.append(dayCell);
    }
    monthCard.append(miniature);
    yearGrid.append(monthCard);
  }
  calendarOverview.append(yearGrid);
  if (yearViewAutoScrollPending) {
    yearViewAutoScrollPending = false;
    const targetMonth = selectedCalendarDate.getMonth();
    window.requestAnimationFrame(() => {
      yearGrid.querySelector(`[data-month="${targetMonth}"]`)?.scrollIntoView({ block: "start", inline: "nearest", behavior: "auto" });
    });
  }

  const yearStart = new Date(year, 0, 1);
  const yearEnd = new Date(year, 11, 31);
  const occurrences = getOccurrencesBetween(yearStart, yearEnd);
  weekLabel.textContent = `${year}年`;
  weekRange.textContent = "年视图";
  document.querySelector("#previousWeek").setAttribute("aria-label", "上一年");
  document.querySelector("#previousWeek").title = "上一年";
  document.querySelector("#nextWeek").setAttribute("aria-label", "下一年");
  document.querySelector("#nextWeek").title = "下一年";
  document.querySelector("#todayText").textContent = "全年课程与节假日";
  document.querySelector("#scheduleTitle").textContent = `${year}年`;
  updateHolidayDataNote(year);
  renderScheduleSummary(occurrences, year === scheduleToday.getFullYear() ? "今年" : `${year}年`);
}

let scheduleRenderPending = true;
function renderSchedule() {
  // Hidden calendars need one rebuild on return, not one per background query.
  scheduleRenderPending = true;
  if (scheduleSection.hidden && currentUser) return;
  scheduleRenderPending = false;
  drawSchedule();
  window.CourseBatchDelete?.refresh();
}

function drawSchedule() {
  renderCourseEndDates();
  renderNextLesson();
  renderSidebar();
  updateScheduleViewControls();
  document.querySelector("#scheduleAgenda").hidden = true;
  if (scheduleView === "month") {
    renderMonthSchedule();
    void loadScheduleAttendance();
    return;
  }
  if (scheduleView === "year") {
    renderYearSchedule();
    return;
  }
  renderWeekSchedule();
  void loadScheduleAttendance();
}

function getScheduleNowMinutes() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: scheduleTimeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return Number(parts.hour) * 60 + Number(parts.minute);
}

// Students mostly open the page on a phone to answer one question: when is my next class?
// The next (or current) lesson from the course data itself, in Beijing time, up to 120 days ahead.
// Also read by the theme's hero card (assets/theme/layout.js).
function findNextLesson() {
  if (!currentUser) return null;
  const today = getScheduleToday();
  const nowMinutes = getScheduleNowMinutes();
  for (let offset = 0; offset <= 120; offset += 1) {
    const date = addDays(today, offset);
    const list = getOccurrencesForDate(date);
    const index = list.findIndex((course) => offset > 0 || course.startTime + course.duration > nowMinutes);
    if (index < 0) continue;
    const course = list[index];
    return {
      course,
      date,
      offset,
      inProgress: offset === 0 && course.startTime <= nowMinutes,
      weekday: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][date.getDay()],
      dayLabel: offset === 0 ? "今天" : offset === 1 ? "明天" : offset === 2 ? "后天" : `${date.getMonth() + 1}月${date.getDate()}日`,
      laterThatDay: list.length - index - 1,
    };
  }
  return null;
}

function renderNextLesson() {
  const card = document.querySelector("#nextLessonCard");
  if (!card) return;
  card.hidden = true;
  if (canEdit || !currentUser) return;
  const next = findNextLesson();
  if (!next) return;
  card.replaceChildren(
    createElement("small", "", next.inProgress ? "正在上课" : "下一节课"),
    createElement("strong", "", `${next.dayLabel} ${next.weekday} ${formatTime(next.course.startTime)}–${formatTime(next.course.startTime + next.course.duration)}`),
    createElement("span", "", next.course.name),
  );
  card.hidden = false;
}

function formatWeekRangeTitle(start, end) {
  if (start.getFullYear() !== end.getFullYear()) {
    return `${start.getFullYear()}年${formatMonthDay(start)} – ${end.getFullYear()}年${formatMonthDay(end)}`;
  }
  if (start.getMonth() === end.getMonth()) return `${formatMonthDay(start)} – ${end.getDate()}日`;
  return `${formatMonthDay(start)} – ${formatMonthDay(end)}`;
}

// The red "now" line across today's column (refreshed every minute by startDateAutoRefresh).
function renderNowLine() {
  grid.querySelectorAll(".now-line, .now-line-time").forEach((node) => node.remove());
  const dayIndex = Math.round((scheduleToday - selectedWeekStart) / 86400000);
  const minutes = getScheduleTimeMinutes();
  if (scheduleView !== "week" || dayIndex < 0 || dayIndex > 6 || minutes < timelineStart || minutes >= timelineEnd) return;
  const row = String(Math.floor((minutes - timelineStart) / snapMinutes) + 2);
  const offset = String(((minutes - timelineStart) % snapMinutes) / snapMinutes);
  const line = createElement("div", "now-line");
  line.style.gridColumn = String(dayIndex + 2);
  line.style.gridRow = row;
  line.style.setProperty("--now-offset", offset);
  line.setAttribute("aria-hidden", "true");
  const time = createElement("div", "now-line-time", formatTime(minutes));
  time.style.gridColumn = "1";
  time.style.gridRow = row;
  time.style.setProperty("--now-offset", offset);
  time.setAttribute("aria-hidden", "true");
  grid.append(line, time);
}

// Desktop sidebar: brand, a month calendar to jump around, today's lessons and renewals.
let sidebarMonth = null;

function jumpToScheduleDate(date) {
  if (scheduleSection.hidden) showScheduleView();
  if (scheduleView === "year") scheduleView = "week";
  selectedCalendarDate = new Date(date);
  selectedWeekStart = startOfWeek(date);
  renderSchedule();
}

function createSidebarSection(title, items) {
  const section = createElement("section", "sidebar-section");
  section.append(createElement("h3", "sidebar-heading", title), ...items);
  return section;
}

function renderSidebarMonth(container) {
  const month = sidebarMonth;
  const head = createElement("div", "sidebar-month-head");
  const previous = createElement("button", "icon-button");
  previous.type = "button";
  previous.setAttribute("aria-label", "上个月");
  previous.innerHTML = '<i data-lucide="chevron-left"></i>';
  previous.addEventListener("click", () => {
    sidebarMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
    renderSidebar({ keepMonth: true });
  });
  const next = createElement("button", "icon-button");
  next.type = "button";
  next.setAttribute("aria-label", "下个月");
  next.innerHTML = '<i data-lucide="chevron-right"></i>';
  next.addEventListener("click", () => {
    sidebarMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    renderSidebar({ keepMonth: true });
  });
  const controls = createElement("div", "sidebar-month-controls");
  controls.append(previous, next);
  head.append(createElement("strong", "", `${month.getFullYear()}年${month.getMonth() + 1}月`), controls);

  const weekdays = createElement("div", "sidebar-weekdays");
  ["一", "二", "三", "四", "五", "六", "日"].forEach((label) => weekdays.append(createElement("span", "", label)));
  const daysGrid = createElement("div", "sidebar-days");
  const start = getMonthCalendarStart(month);
  const weekEnd = addDays(selectedWeekStart, 6);
  for (let index = 0; index < 42; index += 1) {
    const date = addDays(start, index);
    const info = getOfficialDayInfo(date);
    const inSelectedWeek = scheduleView === "week" && date >= selectedWeekStart && date <= weekEnd;
    const button = createElement("button", [
      "sidebar-day",
      date.getMonth() !== month.getMonth() ? "is-outside" : "",
      sameDay(date, scheduleToday) ? "is-today" : "",
      inSelectedWeek ? "is-in-week" : "",
      inSelectedWeek && date.getDay() === 1 ? "is-week-start" : "",
      inSelectedWeek && date.getDay() === 0 ? "is-week-end" : "",
      info ? `is-${info.type}` : "",
      getOccurrencesForDate(date).length ? "has-course" : "",
    ].filter(Boolean).join(" "), String(date.getDate()));
    button.type = "button";
    button.setAttribute("aria-label", `${formatFullDate(date)}${info ? ` · ${info.name}` : ""}`);
    button.addEventListener("click", () => jumpToScheduleDate(date));
    daysGrid.append(button);
  }
  container.append(head, weekdays, daysGrid);
}

function upcomingOccurrences(limit) {
  const result = [];
  const nowMinutes = getScheduleTimeMinutes();
  for (let offset = 0; offset <= 60 && result.length < limit; offset += 1) {
    const date = addDays(scheduleToday, offset);
    getOccurrencesForDate(date)
      .filter((course) => offset > 0 || course.startTime + course.duration > nowMinutes)
      .forEach((course) => { if (result.length < limit) result.push({ course, date, offset }); });
  }
  return result;
}

function createSidebarCourseItem(course, meta, onClick) {
  const item = createElement("button", "sidebar-item");
  item.type = "button";
  const swatch = createElement("i", "sidebar-swatch");
  const color = getEffectiveCourseColor(course);
  swatch.style.background = color && color !== defaultCourseColor ? color : defaultCourseAccent;
  const copy = createElement("span", "sidebar-item-copy");
  copy.append(createElement("strong", "", course.name), createElement("small", "", meta));
  item.append(swatch, copy);
  item.addEventListener("click", onClick);
  return item;
}

function renderSidebar({ keepMonth = false } = {}) {
  const sidebar = document.querySelector("#appSidebar");
  if (!sidebar) return;
  appShell.classList.toggle("has-sidebar", Boolean(currentUser));
  if (!currentUser) {
    sidebar.replaceChildren();
    return;
  }
  const focusDate = scheduleView === "week" ? addDays(selectedWeekStart, 3) : selectedCalendarDate;
  if (!keepMonth || !sidebarMonth) sidebarMonth = new Date(focusDate.getFullYear(), focusDate.getMonth(), 1);

  const brand = createElement("div", "sidebar-brand");
  const brandCopy = createElement("div", "");
  brandCopy.append(createElement("strong", "", "我的课程表"), createElement("span", "", getAcademicPeriod(scheduleToday)));
  brand.append(createElement("span", "brand-mark", "课"), brandCopy);

  const monthBox = createElement("section", "sidebar-month");
  monthBox.setAttribute("aria-label", "月历");
  renderSidebarMonth(monthBox);

  const sections = [];
  if (canEdit) {
    const todayCourses = getOccurrencesForDate(scheduleToday);
    const summary = todayAttendanceSummary?.date === toISODate(scheduleToday) && !todayAttendanceSummary.failed ? todayAttendanceSummary : null;
    const title = summary && summary.pending ? `今天 · 待打卡 ${summary.pending}` : "今天";
    const items = todayCourses.length
      ? todayCourses.map((course) => createSidebarCourseItem(course, `${formatTime(course.startTime)} · ${course.studentIds.length} 人`, () => showAttendanceManagement()))
      : [createElement("p", "sidebar-empty", "今天没有课")];
    sections.push(createSidebarSection(title, items));
    const threshold = window.CourseOperations?.lowThreshold ?? 3;
    const low = students
      .filter((student) => !student.disabled_at && getStudentRemainingCount(student) <= threshold)
      .sort((first, second) => getStudentRemainingCount(first) - getStudentRemainingCount(second))
      .slice(0, 6);
    if (low.length) {
      sections.push(createSidebarSection("需要续课", low.map((student) => {
        const row = createElement("button", "sidebar-renew");
        row.type = "button";
        row.title = `给${student.username}续课`;
        const remaining = getStudentRemainingCount(student);
        row.append(createElement("span", "", student.username), createElement("strong", remaining === 0 ? "is-empty" : "is-low", `剩 ${remaining} 次`));
        row.addEventListener("click", () => window.CourseOperations?.renewLessons(student.id));
        return row;
      })));
    }
  } else {
    const upcoming = upcomingOccurrences(3);
    const weekdayNames = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    sections.push(createSidebarSection("接下来", upcoming.length
      ? upcoming.map(({ course, date, offset }) => createSidebarCourseItem(
        course,
        `${offset === 0 ? "今天" : offset === 1 ? "明天" : weekdayNames[date.getDay()]} ${formatTime(course.startTime)}`,
        () => jumpToScheduleDate(date),
      ))
      : [createElement("p", "sidebar-empty", "近期没有课")]));
  }

  const footer = createElement("div", "sidebar-footer");
  footer.append(createElement("span", "sidebar-avatar", String(currentUser.username || "我").slice(0, 1)));
  const who = createElement("div", "sidebar-who");
  const sync = document.querySelector("#syncState");
  who.append(createElement("strong", "", currentUser.username || ""), createElement("small", `sidebar-sync ${sync?.className.match(/is-\w+/)?.[0] || ""}`, document.querySelector("#syncStateText")?.textContent || ""));
  footer.append(who);
  if (canEdit) {
    const admin = createElement("button", "sidebar-link", "管理后台");
    admin.type = "button";
    admin.addEventListener("click", () => showAdminHub());
    footer.append(admin);
  }
  const logout = createElement("button", "icon-button sidebar-logout");
  logout.type = "button";
  logout.title = "退出登录";
  logout.setAttribute("aria-label", "退出登录");
  logout.innerHTML = '<i data-lucide="log-out"></i>';
  logout.addEventListener("click", () => authButton.click());
  footer.append(logout);

  sidebar.replaceChildren(brand, monthBox, ...sections, footer);
  if (window.lucide) window.lucide.createIcons();
}

// Phones: students read the week as a list (the 7-column grid is too narrow to read).
const phoneAgendaQuery = window.matchMedia("(max-width: 640px)");

function renderStudentAgenda(occurrences) {
  const agenda = document.querySelector("#scheduleAgenda");
  const useAgenda = !canEdit && Boolean(currentUser) && phoneAgendaQuery.matches;
  agenda.hidden = !useAgenda;
  if (!useAgenda) return false;
  scheduleScroll.hidden = true;
  const nowMinutes = getScheduleTimeMinutes();
  agenda.replaceChildren(...days.map((label, dayIndex) => {
    const date = addDays(selectedWeekStart, dayIndex);
    const info = getOfficialDayInfo(date);
    const isToday = sameDay(date, scheduleToday);
    const courses = occurrences.filter((item) => item.dayIndex === dayIndex).map((item) => item.course)
      .sort((first, second) => first.startTime - second.startTime);
    const row = createElement("div", `agenda-day${isToday ? " is-today" : ""}${date < scheduleToday ? " is-past" : ""}`);
    const head = createElement("div", "agenda-date");
    head.append(createElement("span", "", isToday ? "今天" : label), createElement("strong", "", String(date.getDate())));
    const list = createElement("div", "agenda-items");
    const breakInfo = getSchoolBreakInfo(date);
    if (info || breakInfo) {
      const marks = createElement("div", "agenda-marks");
      if (info) marks.append(createHolidayBadge(info, { includeName: true }));
      if (breakInfo) marks.append(createSchoolBreakTag(breakInfo));
      list.append(marks);
    }
    if (!courses.length) list.append(createElement("span", "agenda-empty", "没有课"));
    courses.forEach((course) => {
      const item = createElement("button", "agenda-item");
      item.type = "button";
      const state = getOccurrenceTimeState(date, course.startTime, getCourseEnd(course), nowMinutes);
      if (state === "past") item.classList.add("is-done");
      if (state === "current") item.classList.add("is-current");
      const color = getEffectiveCourseColor(course);
      item.style.setProperty("--course-color", color && color !== defaultCourseColor ? color : defaultCourseAccent);
      item.append(
        createElement("strong", "", course.name),
        createElement("span", "", `${formatTime(course.startTime)} – ${formatTime(getCourseEnd(course))}`),
      );
      item.addEventListener("click", () => showCourse(course.id, toISODate(date)));
      list.append(item);
    });
    row.append(head, list);
    return row;
  }));
  return true;
}

function setStudentTab(tab) {
  document.querySelectorAll("#studentTabbar [data-student-tab]").forEach((button) => {
    const active = button.dataset.studentTab === tab;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function openStudentMeSheet() {
  const list = document.querySelector("#studentMeList");
  const proxy = (label, target) => {
    const button = createElement("button", "me-sheet-item", label);
    button.type = "button";
    button.addEventListener("click", () => {
      document.querySelector("#studentMeSheet").close();
      target.click();
    });
    return button;
  };
  list.replaceChildren(
    ...[...document.querySelectorAll(".operations-nav button")].map((button) => proxy(button.textContent, button)),
    proxy("宠物排行榜", document.querySelector("#openPetLeaderboard")),
    proxy("退出登录", authButton),
  );
  document.querySelector("#studentMeSheet").showModal();
}

function bindStudentTabbar() {
  document.querySelectorAll("#studentTabbar [data-student-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.studentTab;
      if (tab === "me") { openStudentMeSheet(); return; }
      setStudentTab(tab);
      if (tab === "schedule") { showScheduleView(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      if (tab === "challenge") document.querySelector("#openStudentChallenge").click();
      if (tab === "pet") {
        const pet = document.querySelector("#visitorPet");
        (pet.hidden || !currentUser?.pet ? document.querySelector("#openPetLeaderboard") : pet).click();
      }
    });
  });
  document.querySelector("#closeStudentMe").addEventListener("click", () => document.querySelector("#studentMeSheet").close());
  phoneAgendaQuery.addEventListener("change", () => { if (currentUser) renderSchedule(); });
}

function renderCourseEndDates() {
  const panel = document.querySelector("#courseEndDates");
  if (!panel) return;
  const today = getScheduleToday();
  const groups = new Map();
  schedule.filter((course) => course.repeatIntervalDays !== null && !course.repeatEndDate)
    .forEach((course) => groups.set(course.holidaySeriesId || course.id, course));
  const finiteCourses = [...groups.values()]
    .map((course) => ({ course, endDate: getCourseSeriesEndDate(course) }))
    .filter((item) => item.endDate && item.endDate >= today)
    .sort((a, b) => a.endDate - b.endDate);
  panel.hidden = canEdit || !currentUser || finiteCourses.length === 0;
  panel.replaceChildren(...finiteCourses.map(({ course, endDate }) => {
    const item = createElement("button", "course-end-date-item");
    item.type = "button";
    item.append(createElement("strong", "", course.name),
      createElement("span", "", `预计上课结束：${formatFullDate(endDate)}`));
    item.addEventListener("click", () => showCourse(course.id, course.startDate));
    return item;
  }));
}

function placeCourseCard(card, dayIndex, startTime, duration) {
  const startSlot = Math.round((startTime - timelineStart) / snapMinutes);
  const durationSlots = Math.max(1, Math.round(duration / snapMinutes));
  card.style.gridColumn = String(dayIndex + 2);
  card.style.gridRow = `${startSlot + 2} / span ${durationSlots}`;
}

function enableCourseInteraction(card, course, occurrence) {
  let dragState = null;
  let lockedPointer = null;
  let suppressClick = false;

  if (canEdit) {
    card.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      suppressClick = false;
      if (!allowsTimelineGesture(event)) {
        if (canEdit && isPhoneTimelineDevice()) lockedPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
        return;
      }
      if (card.classList.contains("is-saving")) return;
      const gridRect = grid.getBoundingClientRect();
      const firstCell = grid.querySelector(".grid-cell");
      const slotHeight = firstCell ? firstCell.getBoundingClientRect().height : 6;
      const timeColumnWidth = parseFloat(getComputedStyle(grid).gridTemplateColumns.split(" ")[0]);
      dragState = {
        pointerId: event.pointerId,
        isTouch: event.pointerType !== "mouse",
        originX: event.clientX,
        originY: event.clientY,
        originScrollLeft: scheduleScroll.scrollLeft,
        originScrollTop: scheduleScroll.scrollTop,
        originalDayIndex: occurrence.dayIndex,
        originalStart: course.startTime,
        dayWidth: (gridRect.width - timeColumnWidth) / 7,
        slotHeight,
        nextDayIndex: occurrence.dayIndex,
        nextStart: course.startTime,
        moved: false,
      };
      card.setPointerCapture(event.pointerId);
    });

    card.addEventListener("pointermove", (event) => {
      if (lockedPointer?.id === event.pointerId && Math.hypot(event.clientX - lockedPointer.x, event.clientY - lockedPointer.y) >= 12) {
        lockedPointer = null;
        suppressClick = true;
        showStatus("请开启编辑模式");
      }
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      const scrollRect = scheduleScroll.getBoundingClientRect();
      if (event.clientX < scrollRect.left + 36) scheduleScroll.scrollLeft -= 10;
      if (event.clientX > scrollRect.right - 36) scheduleScroll.scrollLeft += 10;
      if (event.clientY < scrollRect.top + 76) scheduleScroll.scrollTop -= 10;
      if (event.clientY > scrollRect.bottom - 28) scheduleScroll.scrollTop += 10;

      const deltaX = event.clientX - dragState.originX + scheduleScroll.scrollLeft - dragState.originScrollLeft;
      const deltaY = event.clientY - dragState.originY + scheduleScroll.scrollTop - dragState.originScrollTop;
      if (!dragState.moved && Math.hypot(deltaX, deltaY) < (dragState.isTouch ? 12 : 5)) return;

      event.preventDefault();
      dragState.moved = true;
      card.classList.add("is-dragging");
      card.setAttribute("aria-grabbed", "true");
      dragState.nextDayIndex = clamp(dragState.originalDayIndex + Math.round(deltaX / dragState.dayWidth), 0, 6);
      dragState.nextStart = clamp(
        dragState.originalStart + Math.round(deltaY / dragState.slotHeight) * snapMinutes,
        timelineStart,
        timelineEnd - course.duration,
      );
      placeCourseCard(card, dragState.nextDayIndex, dragState.nextStart, course.duration);
      card.querySelector(".course-time").textContent = `${formatTime(dragState.nextStart)} - ${formatTime(dragState.nextStart + course.duration)}`;
    });

    card.addEventListener("pointerup", async (event) => {
      lockedPointer = null;
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      if (!allowsTimelineGesture(event)) {
        if (card.hasPointerCapture(event.pointerId)) card.releasePointerCapture(event.pointerId);
        suppressClick = dragState.moved;
        dragState = null;
        renderSchedule();
        if (canEdit && isPhoneTimelineDevice()) showStatus("请开启编辑模式");
        return;
      }
      if (card.hasPointerCapture(event.pointerId)) card.releasePointerCapture(event.pointerId);
      if (!dragState.moved) {
        dragState = null;
        return;
      }

      suppressClick = true;
      const dayShift = dragState.nextDayIndex - dragState.originalDayIndex;
      const candidate = {
        ...course,
        startDate: toISODate(addDays(parseISODate(course.startDate), dayShift)),
        repeatEndDate: course.repeatEndDate
          ? toISODate(addDays(parseISODate(course.repeatEndDate), dayShift))
          : null,
        repeatWeekdays: shiftRepeatWeekdays(course.repeatWeekdays, dayShift),
        startTime: dragState.nextStart,
      };
      dragState = null;
      card.classList.remove("is-dragging");
      card.removeAttribute("aria-grabbed");

      if (candidate.startDate === course.startDate && candidate.startTime === course.startTime) { renderSchedule(); return; }
      if (course.repeatIntervalDays !== null) {
        card.classList.add("is-saving");
        await persistScopedCourseChange(course, toISODate(occurrence.date), { start_time: candidate.startTime, day_shift: dayShift });
        return;
      }

      const conflicts = getSeriesConflicts(candidate, course.id);
      if (conflicts.length && !await requestCourseConflictConfirmation(candidate, conflicts)) {
        showStatus("已取消移动，课程恢复原位置");
        renderSchedule();
        return;
      }

      card.classList.add("is-saving");
      showStatus("正在移动课程…");
      await persistCourseUpdate(course, candidate, "课程已移动并实时同步", conflicts.length > 0);
    });

    card.addEventListener("pointercancel", () => {
      lockedPointer = null;
      if (!dragState) return;
      dragState = null;
      renderSchedule();
    });
  }

  card.addEventListener("click", (event) => {
    if (suppressClick) {
      suppressClick = false;
      event.preventDefault();
      return;
    }
    showCourse(course.id, toISODate(occurrence.date));
  });
}

function enableTimelineCreation() {
  let selection = null;

  function getSlotAtPointer(event) {
    const gridRect = grid.getBoundingClientRect();
    const firstCell = grid.querySelector(".grid-cell");
    const firstHeader = grid.querySelector(".day-header");
    const slotHeight = firstCell?.getBoundingClientRect().height || 6;
    const headerHeight = firstHeader?.getBoundingClientRect().height || 64;
    return clamp(Math.floor((event.clientY - gridRect.top - headerHeight) / slotHeight), 0, slotCount - 1);
  }

  function updateSelection(currentSlot) {
    if (!selection) return;
    selection.currentSlot = currentSlot;
    const startSlot = Math.min(selection.anchorSlot, currentSlot);
    const endSlot = Math.max(selection.anchorSlot, currentSlot) + 1;
    const startTime = timelineStart + startSlot * snapMinutes;
    const duration = (endSlot - startSlot) * snapMinutes;
    selection.startSlot = startSlot;
    selection.startTime = startTime;
    selection.duration = duration;
    placeCourseCard(selection.preview, selection.dayIndex, startTime, duration);
    selection.preview.querySelector("span").textContent = `${formatTime(startTime)} - ${formatTime(startTime + duration)}`;
  }

  function clearSelection() {
    if (!selection) return;
    if (grid.hasPointerCapture(selection.pointerId)) grid.releasePointerCapture(selection.pointerId);
    selection.preview.remove();
    selection = null;
    document.body.classList.remove("is-selecting-course");
  }

  grid.addEventListener("pointerdown", (event) => {
    if (!allowsTimelineGesture(event) || event.button !== 0 || dialog.open) return;
    const cell = event.target.closest(".grid-cell");
    if (!cell) return;

    if (copiedCourse) {
      event.preventDefault();
      if (isPastingCourse) return;
      const targetStart = timelineStart + Number(cell.dataset.slot) * snapMinutes;
      pasteCopiedCourse(Number(cell.dataset.dayIndex), targetStart);
      return;
    }

    event.preventDefault();
    const preview = createElement("div", "course-create-preview");
    preview.append(createElement("span", "", ""));
    selection = {
      pointerId: event.pointerId,
      dayIndex: Number(cell.dataset.dayIndex),
      anchorSlot: Number(cell.dataset.slot),
      currentSlot: Number(cell.dataset.slot),
      startSlot: Number(cell.dataset.slot),
      startTime: timelineStart + Number(cell.dataset.slot) * snapMinutes,
      duration: snapMinutes,
      preview,
    };
    grid.append(preview);
    grid.setPointerCapture(event.pointerId);
    document.body.classList.add("is-selecting-course");
    updateSelection(selection.anchorSlot);
  });

  grid.addEventListener("pointermove", (event) => {
    if (!selection || event.pointerId !== selection.pointerId) return;
    event.preventDefault();
    const scrollRect = scheduleScroll.getBoundingClientRect();
    if (event.clientY < scrollRect.top + 76) scheduleScroll.scrollTop -= 10;
    if (event.clientY > scrollRect.bottom - 28) scheduleScroll.scrollTop += 10;
    updateSelection(getSlotAtPointer(event));
  });

  grid.addEventListener("pointerup", (event) => {
    if (!selection || event.pointerId !== selection.pointerId) return;
    if (!allowsTimelineGesture(event)) { clearSelection(); return; }
    const preset = {
      startDate: toISODate(addDays(selectedWeekStart, selection.dayIndex)),
      startTime: selection.startTime,
      duration: selection.duration,
    };
    clearSelection();
    openNewCourse(preset);
  });

  grid.addEventListener("pointercancel", clearSelection);
}

async function pasteCopiedCourse(dayIndex, targetStart) {
  if (!canEdit || !copiedCourse || isPastingCourse) return;
  const candidate = {
    ...copiedCourse,
    startDate: toISODate(addDays(selectedWeekStart, dayIndex)),
    repeatEndDate: shiftRepeatEndDate(copiedCourse, toISODate(addDays(selectedWeekStart, dayIndex))),
    repeatWeekdays: shiftRepeatWeekdays(
      copiedCourse.repeatWeekdays,
      daysBetween(parseISODate(copiedCourse.startDate), addDays(selectedWeekStart, dayIndex)),
    ),
    startTime: Math.min(targetStart, timelineEnd - copiedCourse.duration),
    studentIds: [...copiedCourse.studentIds],
  };
  const conflicts = getSeriesConflicts(candidate);
  if (conflicts.length && !await requestCourseConflictConfirmation(candidate, conflicts)) {
    showStatus("已取消粘贴，请选择其他时间刻度");
    return;
  }

  isPastingCourse = true;
  const saved = await createCourse(candidate, `“${candidate.name}”已粘贴，可继续选择时间刻度`, conflicts.length > 0);
  isPastingCourse = false;
  if (saved) updateCopyModeUI();
}

function copySelectedCourse() {
  const course = schedule.find((item) => item.id === selectedCourseId);
  if (!canEdit || !course) return;
  copiedCourse = {
    startDate: course.startDate,
    repeatIntervalDays: course.repeatIntervalDays,
    repeatCount: course.repeatCount,
    repeatEndDate: course.repeatEndDate,
    repeatWeekdays: [...course.repeatWeekdays],
    startTime: course.startTime,
    duration: course.duration,
    name: course.name,
    notes: course.notes,
    color: course.color,
    studentIds: [...course.studentIds],
  };
  dialog.close();
  updateCopyModeUI();
  showStatus(`已复制“${course.name}”，点击时间轴即可粘贴`);
}

function showCourse(courseId, occurrenceDate) {
  const course = schedule.find((item) => item.id === courseId);
  if (!course) return;
  selectedCourseId = courseId;
  selectedOccurrenceDate = occurrenceDate;
  formMode = "view";
  showCourseDetails(course);
  if (!dialog.open) dialog.showModal();
  renderDialogAttendance();
}

function showCourseDetails(course) {
  const occurrence = selectedOccurrenceDate ? parseISODate(selectedOccurrenceDate) : parseISODate(course.startDate);
  dialog.classList.remove("is-editing");
  courseForm.hidden = true;
  dialogDetails.hidden = false;
  document.querySelector("#dialogTitle").textContent = course.name;
  document.querySelector("#dialogType").textContent = course.repeatIntervalDays === null ? "单次课程" : "重复课程";
  document.querySelector("#dialogTime").textContent = `${formatFullDate(occurrence)} · ${formatTime(course.startTime)} - ${formatTime(getCourseEnd(course))}（${formatDuration(course.duration)}）`;
  const assignedNames = canEdit
    ? students.filter((student) => course.studentIds.includes(student.id)).map((student) => student.username)
    : [currentUser?.username].filter(Boolean);
  document.querySelector("#dialogStudents").textContent = assignedNames.length
    ? `上课学生：${assignedNames.join("、")}`
    : "尚未分配学生";
  document.querySelector("#dialogRepeat").textContent = `${getRepeatDescription(course.repeatIntervalDays, course.repeatCount, course.repeatEndDate, course.repeatWeekdays)} · 首次 ${formatFullDate(parseISODate(course.startDate))}`;
  const expectedEnd = getCourseSeriesEndDate(course);
  document.querySelector("#dialogExpectedEndRow").hidden = !expectedEnd || course.repeatIntervalDays === null;
  document.querySelector("#dialogExpectedEnd").textContent = expectedEnd ? `预计上课结束：${formatFullDate(expectedEnd)}` : "";
  const notes = document.querySelector("#dialogNotes");
  notes.textContent = course.notes || "暂无备注";
  notes.classList.toggle("is-empty", !course.notes);
  document.querySelector("#dialogAccent").style.background = getEffectiveCourseColor(course);
  dialogCourseActions.hidden = !canEdit;
  renderDialogAttendance();
}

function refreshOpenDialog() {
  if (!dialog.open || formMode !== "view" || !selectedCourseId) return;
  const course = schedule.find((item) => item.id === selectedCourseId);
  if (!course) {
    dialog.close();
    return;
  }
  showCourseDetails(course);
}

function populateDurationOptions() {
  for (let minutes = 10; minutes <= 240; minutes += snapMinutes) {
    durationInput.add(new Option(formatDuration(minutes), String(minutes)));
  }
}

function setDurationValue(minutes) {
  durationInput.querySelectorAll("option[data-extended-duration]").forEach((option) => option.remove());
  const value = String(minutes);
  if (!Array.from(durationInput.options).some((option) => option.value === value)) {
    const option = new Option(formatDuration(minutes), value);
    option.dataset.extendedDuration = "true";
    durationInput.add(option);
  }
  durationInput.value = value;
}

function updateRepeatFields() {
  const isRepeating = repeatInput.value !== "";
  customRepeatField.hidden = repeatInput.value !== "custom";
  customWeekdayField.hidden = repeatInput.value !== "weekdays";
  repeatStopField.hidden = !isRepeating;
  repeatCountField.hidden = !isRepeating || repeatStopInput.value !== "count";
  repeatEndDateField.hidden = !isRepeating || repeatStopInput.value !== "date";
  repeatEndDateInput.min = dayStartInput.value;
  updateCourseEndDatePreview();
}

function updateCourseEndDatePreview() {
  const output = document.querySelector("#courseExpectedEndPreview");
  const interval = readRepeatInterval();
  const count = Number(repeatCountInput.value);
  const weekdays = readRepeatWeekdays();
  const valid = interval !== null && interval >= 1 && interval <= 365
    && repeatStopInput.value === "count" && dayStartInput.value
    && Number.isInteger(count) && count >= 1 && count <= 10000
    && (repeatInput.value !== "weekdays" || weekdays.includes(getISOWeekday(parseISODate(dayStartInput.value))));
  output.hidden = !valid;
  if (!valid) { output.textContent = ""; return; }
  const date = getCourseExpectedEndDate({ startDate: dayStartInput.value, repeatIntervalDays: interval,
    repeatCount: count, repeatWeekdays: weekdays });
  output.textContent = `预计上课结束：${formatFullDate(date)}（共 ${count} 次，含首次）`;
}

function getDefaultRepeatEndDate(interval) {
  if (!dayStartInput.value || interval === null) return "";
  return toISODate(addDays(parseISODate(dayStartInput.value), interval * 3));
}

function ensureRepeatEndDateValue(interval) {
  repeatEndDateInput.min = dayStartInput.value;
  if (!repeatEndDateInput.value || repeatEndDateInput.value < dayStartInput.value) {
    repeatEndDateInput.value = getDefaultRepeatEndDate(interval);
  }
}

function setRepeatWeekdayControls(values = []) {
  const selected = new Set(normalizeRepeatWeekdays(values));
  document.querySelectorAll('#customWeekdayField input[name="repeatWeekdays"]').forEach((input) => {
    input.checked = selected.has(Number(input.value));
  });
}

function readRepeatWeekdays() {
  if (repeatInput.value !== "weekdays") return [];
  return normalizeRepeatWeekdays(Array.from(
    document.querySelectorAll('#customWeekdayField input[name="repeatWeekdays"]:checked'),
    (input) => Number(input.value),
  ));
}

function ensureDefaultRepeatWeekday() {
  if (repeatInput.value !== "weekdays" || readRepeatWeekdays().length || !dayStartInput.value) return;
  const weekday = getISOWeekday(parseISODate(dayStartInput.value));
  const input = document.querySelector(`#customWeekdayField input[name="repeatWeekdays"][value="${weekday}"]`);
  if (input) input.checked = true;
}

function setRepeatControls(interval, count, endDate = null, repeatWeekdays = []) {
  if (interval === null) repeatInput.value = "";
  else if (repeatWeekdays.length) repeatInput.value = "weekdays";
  else if (repeatPresets.has(interval)) repeatInput.value = String(interval);
  else repeatInput.value = "custom";
  repeatDaysInput.value = String(interval ?? 4);
  setRepeatWeekdayControls(repeatWeekdays);
  repeatStopInput.value = interval !== null && endDate ? "date" : (interval !== null && count !== null ? "count" : "");
  repeatCountInput.value = String(count ?? 2);
  repeatEndDateInput.value = endDate || "";
  updateRepeatFields();
  if (repeatStopInput.value === "date") ensureRepeatEndDateValue(interval);
}

function readRepeatInterval() {
  if (repeatInput.value === "") return null;
  if (repeatInput.value === "custom") return Number(repeatDaysInput.value);
  if (repeatInput.value === "weekdays") return 7;
  return Number(repeatInput.value);
}

function readRepeatEndDate(interval) {
  if (interval === null || repeatStopInput.value !== "date") return null;
  return repeatEndDateInput.value || null;
}

function readRepeatCount(interval, endDate = readRepeatEndDate(interval), repeatWeekdays = readRepeatWeekdays()) {
  if (interval === null) return 1;
  if (endDate) {
    if (repeatWeekdays.length) {
      return countWeekdayOccurrences(parseISODate(dayStartInput.value), parseISODate(endDate), repeatWeekdays);
    }
    const difference = daysBetween(parseISODate(dayStartInput.value), parseISODate(endDate));
    return difference < 0 ? 0 : Math.floor(difference / interval) + 1;
  }
  return repeatStopInput.value === "count" ? Number(repeatCountInput.value) : null;
}

function renderColorPalette(container, selectedValue, onSelect, labelPrefix) {
  container.replaceChildren();
  colorPalette.forEach((option) => {
    const button = createElement("button", `color-swatch${option.value === selectedValue ? " is-selected" : ""}`);
    button.type = "button";
    button.dataset.value = option.value;
    button.style.setProperty("--swatch-color", option.color);
    button.title = option.label;
    button.setAttribute("aria-label", `${labelPrefix}：${option.label}`);
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(option.value === selectedValue));
    if (!option.value) button.classList.add("is-auto");
    button.addEventListener("click", () => {
      onSelect(option.value);
      renderColorPalette(container, option.value, onSelect, labelPrefix);
    });
    container.append(button);
  });
}

function setCourseColor(value = "") {
  courseColorInput.value = value;
  renderColorPalette(
    document.querySelector("#courseColorPalette"),
    value,
    setCourseColor,
    "课程颜色",
  );
}

function fillCourseForm(course) {
  const repeatInterval = course?.repeatIntervalDays ?? null;
  document.querySelector("#courseNameInput").value = course?.name || "";
  dayStartInput.value = course?.startDate || toISODate(selectedCalendarDate);
  startTimeInput.value = formatTime(course?.startTime ?? timelineStart);
  setDurationValue(course?.duration ?? 100);
  document.querySelector("#courseNotesInput").value = course?.notes || "";
  setRepeatControls(
    repeatInterval,
    repeatInterval === null ? 1 : (course?.repeatCount ?? null),
    course?.repeatEndDate || null,
    course?.repeatWeekdays || [],
  );
  setCourseColor(course?.color || "");
  renderStudentChecklist(course?.studentIds || []);
  window.CourseOperations?.fillClassPicker();
}

function renderStudentChecklist(selectedIds) {
  const selected = new Set(selectedIds);
  const checklist = document.querySelector("#studentChecklist");
  checklist.replaceChildren();
  // Stopped accounts are not offered for new courses; one already in this course stays visible so it can be removed.
  [...students].filter((student) => !student.disabled_at || selected.has(student.id)).sort(compareStudentNames).forEach((student) => {
    const label = createElement("label", "student-check-item");
    const checkbox = createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "studentIds";
    checkbox.value = student.id;
    checkbox.checked = selected.has(student.id);
    const color = createElement("i", "student-color-indicator");
    color.style.setProperty("--student-color", student.color || defaultCourseColor);
    color.setAttribute("aria-hidden", "true");
    label.append(checkbox, color, createElement("span", "", student.disabled_at ? `${student.username}（已停用）` : student.username));
    checklist.append(label);
  });
  document.querySelector("#studentChecklistEmpty").hidden = students.length > 0;
}

function readSelectedStudentIds() {
  return Array.from(document.querySelectorAll('#studentChecklist input[name="studentIds"]:checked'))
    .map((input) => input.value);
}

function openNewCourse(preset = null) {
  if (!canEdit) return;
  selectedCourseId = null;
  selectedOccurrenceDate = null;
  formMode = "create";
  dialog.classList.add("is-editing");
  document.querySelector("#dialogType").textContent = "新建课程";
  document.querySelector("#dialogTitle").textContent = "新增课程";
  document.querySelector("#dialogAccent").style.background = defaultCourseColor;
  dialogCourseActions.hidden = true;
  dialogDetails.hidden = true;
  courseForm.hidden = false;
  document.querySelector("#saveCourseText").textContent = "创建课程";
  fillCourseForm(preset);
  if (!dialog.open) dialog.showModal();
  document.querySelector("#courseNameInput").focus();
}

function startEditingCourse() {
  const course = schedule.find((item) => item.id === selectedCourseId);
  if (!canEdit || !course) return;
  formMode = "edit";
  dialog.classList.add("is-editing");
  dialogDetails.hidden = true;
  dialogCourseActions.hidden = true;
  courseForm.hidden = false;
  document.querySelector("#dialogType").textContent = "编辑课程系列";
  document.querySelector("#dialogTitle").textContent = course.name;
  document.querySelector("#saveCourseText").textContent = "保存修改";
  fillCourseForm(course);
  document.querySelector("#courseNameInput").focus();
}

function cancelCourseForm() {
  if (formMode === "create") {
    dialog.close();
    return;
  }
  formMode = "view";
  const course = schedule.find((item) => item.id === selectedCourseId);
  if (course) showCourseDetails(course);
}

function sortSchedule() {
  schedule.sort((first, second) => first.startDate.localeCompare(second.startDate) || first.startTime - second.startTime);
}

function describeSaveError(error) {
  const isConflict = error.code === "23P01" || error.message.toLowerCase().includes("conflict");
  if (isConflict) return "所选学生在该时间已有课程，请调整时间或人员";
  if (error.message.toLowerCase().includes("stale course")) return "这门课程刚被其他设备修改，请确认最新内容后重试";
  return "保存失败，请检查连接后重试";
}

function toSaveCourseParams(course, expectedVersion, allowConflict = false) {
  return {
    p_id: course.id,
    p_start_date: course.startDate,
    p_repeat_interval_days: course.repeatIntervalDays,
    p_repeat_count: course.repeatCount,
    p_repeat_end_date: course.repeatEndDate || null,
    p_repeat_weekdays: course.repeatWeekdays?.length ? course.repeatWeekdays : null,
    p_start_time: course.startTime,
    p_duration: course.duration,
    p_name: course.name,
    p_notes: course.notes,
    p_color: course.color || null,
    p_student_ids: course.studentIds,
    p_allow_conflict: allowConflict,
    p_expected_version: expectedVersion,
  };
}

async function createCourse(candidate, successMessage = "课程已创建并实时同步", allowConflict = false) {
  if (!canEdit) return false;
  const newCourse = {
    ...candidate,
    id: window.crypto?.randomUUID?.() || `course-${Date.now()}`,
  };
  const { data, error } = await supabaseClient.rpc("save_course", toSaveCourseParams(newCourse, null, allowConflict));

  if (error) {
    showStatus(describeSaveError(error));
    return false;
  }

  const savedCourse = { ...mapCourse(Array.isArray(data) ? data[0] : data), studentIds: newCourse.studentIds };
  schedule.push(savedCourse);
  sortSchedule();
  renderSchedule();
  if (studentSortMode === "class") renderStudentList();
  showStatus(successMessage);
  return true;
}

async function persistCourseUpdate(original, candidate, successMessage, allowConflict = false) {
  if (!canEdit) {
    showStatus("当前为只读模式，请先以曾老师账号登录");
    renderSchedule();
    return false;
  }

  const { data, error } = await supabaseClient.rpc(
    "save_course",
    toSaveCourseParams({ ...candidate, id: original.id }, original.version, allowConflict),
  );

  if (error) {
    showStatus(describeSaveError(error));
    await loadSchedule({ quiet: true });
    return false;
  }
  const savedCourse = {
    ...mapCourse(Array.isArray(data) ? data[0] : data),
    studentIds: candidate.studentIds,
  };
  schedule = schedule.map((course) => course.id === savedCourse.id ? savedCourse : course);
  sortSchedule();
  renderSchedule();
  if (studentSortMode === "class") renderStudentList();
  refreshOpenDialog();
  showStatus(successMessage);
  return true;
}

function requestCourseChangeScope(course, occurrenceDate, patch) {
  const scopeDialog = document.querySelector("#courseChangeScopeDialog");
  const action = Object.hasOwn(patch, "start_time") ? "调整时间" : "标注颜色";
  document.querySelector("#courseChangeScopeText").textContent = patch.day_shift
    ? `“${course.name}”是重复课程。要把${formatAttendanceDay(occurrenceDate, true)}这节改到${formatAttendanceDay(toISODate(addDays(parseISODate(occurrenceDate), patch.day_shift)), true)}${patch.start_time !== course.startTime ? ` ${formatTime(patch.start_time)}` : ""}。只改这一次，还是这一次和之后的每一次都${patch.day_shift > 0 ? "往后" : "往前"}挪 ${Math.abs(patch.day_shift)} 天？本次之前的课程保持不变。`
    : `“${course.name}”是重复课程。${formatAttendanceDay(occurrenceDate, true)}的${action}要应用到哪里？本次之前的课程保持不变。`;
  return new Promise((resolve) => {
    const finish = (value) => {
      scopeDialog.removeEventListener("click", click);
      scopeDialog.removeEventListener("cancel", cancel);
      scopeDialog.removeEventListener("close", cancel);
      scopeDialog.close();
      resolve(value);
    };
    const click = (event) => {
      const value = event.target.closest("[data-change-scope]")?.dataset.changeScope;
      if (value) finish(value === "cancel" ? null : value);
    };
    const cancel = (event) => { event.preventDefault(); finish(null); };
    scopeDialog.addEventListener("click", click);
    scopeDialog.addEventListener("cancel", cancel);
    scopeDialog.addEventListener("close", cancel);
    scopeDialog.showModal();
    scopeDialog.querySelector('[data-change-scope="cancel"]').focus();
  });
}

async function persistScopedCourseChange(course, occurrenceDate, patch) {
  const mode = await requestCourseChangeScope(course, occurrenceDate, patch);
  if (!mode) { renderSchedule(); return false; }
  if (!canEdit) { renderSchedule(); return false; }
  const params = { p_course_id: course.id, p_occurrence_date: occurrenceDate, p_mode: mode,
    p_expected_version: course.version, p_patch: patch, p_allow_conflict: false };
  try {
    showStatus("正在保存所选范围…");
    let response = await supabaseClient.rpc("change_course_occurrences", params);
    if (response.error?.code === "23P01") {
      if (!await requestCourseConflictConfirmation(course, [])) { renderSchedule(); return false; }
      response = await supabaseClient.rpc("change_course_occurrences", { ...params, p_allow_conflict: true });
    }
    if (response.error) {
      showStatus(response.error.message?.includes("legacy attendance") ? "该日期有旧版合并打卡记录，不能跨日期移动；可以调整当天时间或颜色" : describeSaveError(response.error));
      await loadSchedule({ quiet: true });
      return false;
    }
    selectedCourseId = response.data;
    selectedOccurrenceDate = toISODate(addDays(parseISODate(occurrenceDate), patch.day_shift || 0));
    await loadSchedule({ quiet: true });
    showStatus(mode === "single" ? "仅本次课程已更新，其他课次保持不变" : "本次及后续重复课程已更新，之前课次保持不变");
    return true;
  } catch {
    showStatus("暂时无法确认保存结果，请刷新后核对，勿重复提交");
    await loadSchedule({ quiet: true });
    return false;
  }
}

function setCourseDeleteButtonsDisabled(disabled) {
  [
    confirmDeleteButton,
    document.querySelector("#deleteOccurrenceOnly"),
    document.querySelector("#deleteOccurrenceFuture"),
  ].forEach((button) => { button.disabled = disabled; });
}

async function deleteSelectedCourse(mode = "all") {
  const course = schedule.find((item) => item.id === selectedCourseId);
  if (!course || !canEdit) return;
  setCourseDeleteButtonsDisabled(true);
  if (mode !== "all") {
    // Same path as batch deletion, so "当天及后续" also covers the parts a course was split into.
    const { ids, problem } = await window.CourseBatchDelete.removeFrom(course.id, selectedOccurrenceDate || course.startDate, mode === "future");
    setCourseDeleteButtonsDisabled(false);
    deleteDialog.close();
    if (!problem) dialog.close();
    await loadSchedule({ quiet: true });
    if (problem) showStatus(problem);
    else showStatus(mode === "future" ? "当天及后续课程已删除，此前课程保持不变" : "仅当天课程已删除，其他重复课程保持不变",
      { label: "撤销", run: () => window.CourseBatchDelete.undo(ids) }, window.CourseBatchDelete.undoMs);
    return;
  }
  const response = await supabaseClient.rpc("delete_course", {
    p_course_id: course.id,
    p_expected_version: course.version,
  });
  setCourseDeleteButtonsDisabled(false);
  const { data: deleted, error } = response;

  if (error) {
    const stale = error.message?.toLowerCase().includes("stale course");
    showStatus(stale ? "课程刚被其他设备修改，请确认后重试" : "删除失败，请检查连接后重试");
    if (stale) await loadSchedule({ quiet: true });
    return;
  }
  if (!deleted) {
    showStatus("课程已在其他设备变更，请刷新后重试");
    await loadSchedule({ quiet: true });
    deleteDialog.close();
    return;
  }

  deleteDialog.close();
  dialog.close();
  await loadSchedule({ quiet: true });
  const undo = window.CourseOperations ? { label: "撤销", run: () => window.CourseOperations.undoCourseDelete(course.id) } : null;
  showStatus("课程已删除", undo);
}

function fetchScheduleRows() {
  return supabaseClient
    .from("courses")
    .select("*, course_students(student_id, joined_on)")
    .order("start_date", { ascending: true })
    .order("start_time", { ascending: true })
    .then((result) => result);
}

async function loadSchedule({ quiet = false, prefetched = null } = {}) {
  const requestUserId = currentUser?.id;
  if (!quiet) setSyncState("connecting", "正在读取课程");
  const { data, error } = await (prefetched || fetchScheduleRows());

  if (currentUser?.id !== requestUserId) return false;
  if (error) {
    setSyncState("offline", "连接中断");
    showStatus("无法读取云端课程，请稍后刷新页面");
    return false;
  }

  const nextSchedule = data.map(mapCourse);
  if (JSON.stringify(nextSchedule) !== JSON.stringify(schedule)) {
    schedule = nextSchedule;
    renderSchedule();
  }
  if (canEdit && studentSortMode === "class") renderStudentList();
  if (canEdit) renderAdminHubCounts();
  if (canEdit && !adminHub.hidden) await loadTodayAttendanceSummary();
  if (!attendanceManagementPage.hidden && canEdit) {
    await loadAttendance();
  }
  refreshOpenDialog();
  if (!quiet) setSyncState("connecting", "正在建立实时同步");
  return true;
}

// Saving one course emits a burst of row events (course + every member); reload once per burst.
let realtimeScheduleTimer = null;
function applyRealtimeChange() {
  window.clearTimeout(realtimeScheduleTimer);
  realtimeScheduleTimer = window.setTimeout(async () => {
    realtimeScheduleTimer = null;
    await loadSchedule({ quiet: true });
    setSyncState("online", canEdit ? "曾老师 · 实时同步" : "只读 · 实时同步");
  }, 300);
}

let realtimeAttendanceTimer = null;
function applyAttendanceRealtimeChange() {
  window.clearTimeout(realtimeAttendanceTimer);
  realtimeAttendanceTimer = window.setTimeout(async () => {
    realtimeAttendanceTimer = null;
    if (canEdit && !attendanceManagementPage.hidden) {
      await Promise.all([loadAttendance(), loadAttendanceHistory({ quiet: true })]);
    } else if (canEdit && !adminHub.hidden) {
      await loadTodayAttendanceSummary();
    }
  }, 300);
}

async function applyStudentRealtimeChange() {
  if (!currentUser) return;
  if (canEdit) {
    await loadStudents();
    await refreshCurrentUserPet();
    if (!petLeaderboardPage.hidden) await loadPetLeaderboard();
    if (!petManagementPage.hidden) await loadPetBattleHistory();
    return;
  }

  await refreshCurrentUserPet();
  if (!petLeaderboardPage.hidden) await loadPetLeaderboard();
  await loadAdminPetComparison();
}

async function applyCoinShopRealtimeChange() {
  if (!currentUser) return;
  await loadCoinShopProducts({ quiet: true });
}

async function refreshCurrentUserPet() {
  if (!currentUser) return;
  const { data, error } = await supabaseClient
    .from("students")
    .select("lesson_count, current_lesson_count, required_lesson_count, color, pet, pet_name, pet_experience, pet_coins, pet_checkin_date, pet_checkin_streak")
    .eq("id", currentUser.id)
    .single();
  if (!error && data) {
    currentUser = normalizePetFields({
      ...currentUser,
      ...data,
      lesson_count: Number(data.lesson_count) || 0,
      current_lesson_count: Number(data.current_lesson_count) || 0,
      required_lesson_count: Number(data.required_lesson_count) || 0,
      color: data.color || "",
    });
    updateLessonSummary();
    updateVisitorPet();
    if (!petDetailPage.hidden) renderPetDetail();
    renderSchedule();
  }
}

function subscribeToCourses() {
  if (realtimeChannel) supabaseClient.removeChannel(realtimeChannel);
  if (realtimeAssignmentChannel) supabaseClient.removeChannel(realtimeAssignmentChannel);
  if (realtimeStudentChannel) supabaseClient.removeChannel(realtimeStudentChannel);
  if (realtimeBattleChannel) supabaseClient.removeChannel(realtimeBattleChannel);
  if (realtimeAttendanceChannel) supabaseClient.removeChannel(realtimeAttendanceChannel);
  if (realtimeCoinShopChannel) supabaseClient.removeChannel(realtimeCoinShopChannel);
  realtimeChannel = supabaseClient
    .channel("course-schedule-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "courses" }, applyRealtimeChange)
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        setSyncState("online", canEdit ? "曾老师 · 实时同步" : "只读 · 实时同步");
      } else if (["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(status)) {
        setSyncState("offline", "实时连接中断");
      }
    });
  realtimeAssignmentChannel = supabaseClient
    .channel("course-assignment-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "course_students" }, applyRealtimeChange)
    .subscribe();
  realtimeStudentChannel = supabaseClient
    .channel("student-stats-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "students" }, applyStudentRealtimeChange)
    .subscribe();
  realtimeBattleChannel = supabaseClient
    .channel("pet-battle-history-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "pet_battles" }, async () => {
      if (canEdit && (!petManagementPage.hidden || !petBattleHistoryPage.hidden)) await loadPetBattleHistory();
    })
    .subscribe();
  realtimeAttendanceChannel = supabaseClient
    .channel("attendance-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "student_attendance" }, applyAttendanceRealtimeChange)
    .subscribe();
  realtimeCoinShopChannel = supabaseClient
    .channel("coin-shop-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "coin_shop_products" }, applyCoinShopRealtimeChange)
    .subscribe();
}

async function loadStudents() {
  if (!canEdit) {
    students = [];
    return true;
  }
  const requestUserId = currentUser?.id;
  const { data, error } = await supabaseClient
    .from("students")
    .select("id, username, is_admin, lesson_count, current_lesson_count, required_lesson_count, color, pet, pet_name, pet_experience, pet_coins, pet_checkin_date, pet_checkin_streak, sort_order, created_at, disabled_at")
    .eq("is_admin", false)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (!canEdit || currentUser?.id !== requestUserId) return false;
  if (error) {
    showStatus("无法读取学生账号，请稍后重试");
    return false;
  }
  const nextStudents = data.map((student) => normalizePetFields({
    ...student,
    lesson_count: Number(student.lesson_count) || 0,
    current_lesson_count: Number(student.current_lesson_count) || 0,
    required_lesson_count: Number(student.required_lesson_count) || 0,
    color: student.color || "",
    sort_order: Number(student.sort_order) || 0,
  }));
  if (JSON.stringify(nextStudents) === JSON.stringify(students)) return true;
  students = nextStudents;
  if (!studentManagementPage.hidden) renderStudentList();
  if (!petManagementPage.hidden) renderPetStudentList();
  renderAdminHubCounts();
  renderSchedule();
  return true;
}

const attendanceStatusOptions = [
  { value: "present", label: "到课", icon: "check", className: "is-present" },
  { value: "makeup", label: "补课", icon: "book-open-check", className: "is-makeup" },
  { value: "leave", label: "请假", icon: "calendar-off", className: "is-leave" },
];

const attendanceHistoryStatusOptions = [
  ...attendanceStatusOptions,
  { value: "", label: "待打卡", icon: "clock-alert", className: "is-pending" },
];

function getAttendanceCompletion(records) {
  const pending = new Set(records.filter(record => !attendanceStatusOptions.some(option => option.value === record.status)).map(record => record.student_id));
  return { pending: pending.size, total: new Set(records.map(record => record.student_id)).size };
}

function renderTodayAttendanceCount() {
  const label = document.querySelector("#adminAttendanceCount");
  if (!label) return;
  if (todayAttendanceSummary?.date !== toISODate(getScheduleToday())) {
    label.textContent = "正在读取今日打卡";
    return;
  }
  const { pending, total, failed } = todayAttendanceSummary;
  const today = toISODate(getScheduleToday());
  const overdue = attendanceHistory.filter(record => record.attendance_date < today && !record.status);
  const overdueDates = new Set(overdue.map(record => record.attendance_date)).size;
  const todayText = pending > 0 ? `${pending} 人今日待打卡` : total ? "今日打卡已完成" : "今日暂无课程";
  label.textContent = failed
    ? "打卡状态读取失败，点击重试"
    : overdue.length
      ? `${todayText} · ${overdueDates} 天共 ${overdue.length} 课次待补打卡`
      : todayText;
  if (canEdit && typeof renderSidebar === "function") renderSidebar({ keepMonth: true });
}

function cacheTodayAttendance(records, date, request) {
  if (!canEdit || date !== toISODate(getScheduleToday()) || request !== todayAttendanceRequest) return;
  attendanceCache.set(date, normalizeAttendanceRecords(records));
  todayAttendanceSummary = { date, ...getAttendanceCompletion(records) };
  renderTodayAttendanceCount();
}

async function loadTodayAttendanceSummary() {
  if (!canEdit) return false;
  const date = toISODate(getScheduleToday());
  const request = ++todayAttendanceRequest;
  const { data, error } = await supabaseClient.rpc("get_attendance_for_date_v3", { p_attendance_date: date });
  if (request !== todayAttendanceRequest || !canEdit) return false;
  if (error) {
    todayAttendanceSummary = { date, failed: true };
    renderTodayAttendanceCount();
    return false;
  }
  cacheTodayAttendance(data || [], date, request);
  return true;
}

function formatAttendanceDay(value, includeYear = false) {
  const date = parseISODate(value);
  return `${includeYear ? `${date.getFullYear()} 年 ` : ""}${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

async function loadAttendance() {
  if (!canEdit) return false;
  const request = ++attendanceLoadRequest;
  selectedAttendanceDate ||= toISODate(getScheduleToday());
  const date = selectedAttendanceDate;
  const cached = attendanceCache.get(date);
  attendanceLoading = !cached;
  attendanceRecords = cached || [];
  renderAttendance();
  const todayRequest = date === toISODate(getScheduleToday()) ? ++todayAttendanceRequest : null;
  const { data, error } = await supabaseClient.rpc("get_attendance_for_date_v3", {
    p_attendance_date: date,
  });
  if (!canEdit || date !== selectedAttendanceDate || request !== attendanceLoadRequest) return false;
  attendanceLoading = false;
  if (error) {
    attendanceRecords = [];
    if (todayRequest === todayAttendanceRequest) { todayAttendanceSummary = { date, failed: true }; renderTodayAttendanceCount(); }
    renderAttendance();
    showStatus("所选日期的打卡记录读取失败，请稍后重试");
    return false;
  }
  attendanceRecords = normalizeAttendanceRecords(data);
  attendanceCache.set(date, attendanceRecords);
  cacheTodayAttendance(attendanceRecords, date, todayRequest);
  renderAttendance();
  return true;
}

function normalizeAttendanceRecords(data) {
  return (data || []).map((record) => ({
    ...record,
    current_lesson_count: Number(record.current_lesson_count) || 0,
    status: record.status || "",
    course_names: record.course_names || "",
  }));
}

function remergeAttendanceHistory() {
  if (!canEdit || !attendanceHistoryRows) return;
  attendanceHistory = mergeScheduledAttendanceHistory(attendanceHistoryRows);
  renderAttendanceHistory();
  renderTodayAttendanceCount();
}

async function loadAttendanceHistory({ quiet = false } = {}) {
  if (!canEdit) return false;
  const { data, error } = await supabaseClient.rpc("get_attendance_history_v3", { p_limit_days: 30 });
  if (error) {
    attendanceHistory = [];
    renderAttendanceHistory();
    if (!quiet) showStatus("历史打卡记录读取失败，请稍后重试");
    return false;
  }
  attendanceHistoryRows = (data || []).map((record) => ({
    ...record,
    attendance_date: record.attendance_date || "",
    status: record.status || "",
    course_names: record.course_names || "历史课程",
  }));
  attendanceHistory = mergeScheduledAttendanceHistory(attendanceHistoryRows);
  renderAttendanceHistory();
  renderTodayAttendanceCount();
  // Changes made here or elsewhere also refresh the expanded day.
  if (expandedAttendanceDate) void loadHistoryDetail(expandedAttendanceDate);
  return true;
}

function mergeScheduledAttendanceHistory(records, limit = 30) {
  const combined = [...records];
  const existingCourseKeys = new Set(records
    .filter(record => record.course_id)
    .map(record => `${record.attendance_date}|${record.student_id}|${record.course_id}`));
  const legacyStudentDates = new Set(records
    .filter(record => record.is_legacy || !record.course_id)
    .map(record => `${record.attendance_date}|${record.student_id}`));
  const studentsById = new Map(students.map(student => [student.id, student]));
  const today = getScheduleToday();

  for (let offset = 1; offset <= 365; offset += 1) {
    const date = addDays(today, -offset);
    const attendanceDate = toISODate(date);
    getOccurrencesForDate(date).forEach(course => {
      course.studentIds.forEach(studentId => {
        const courseKey = `${attendanceDate}|${studentId}|${course.id}`;
        if (existingCourseKeys.has(courseKey) || legacyStudentDates.has(`${attendanceDate}|${studentId}`)) return;
        const student = studentsById.get(studentId);
        if (!student || student.disabled_at) return;
        const joinedOn = course.studentJoinedOn?.[studentId];
        if (joinedOn && attendanceDate < joinedOn) return;
        existingCourseKeys.add(courseKey);
        combined.push({
          student_id: studentId,
          username: student.username,
          attendance_date: attendanceDate,
          status: "",
          course_names: course.name || "历史课程",
          updated_at: null,
          course_id: course.id,
          start_time: course.startTime,
          is_legacy: false,
        });
      });
    });
  }

  const latestDates = new Set([...new Set(combined.map(record => record.attendance_date))]
    .filter(Boolean).sort().reverse().slice(0, limit));
  return combined.filter(record => latestDates.has(record.attendance_date))
    .sort((first, second) => second.attendance_date.localeCompare(first.attendance_date)
      || (Number(first.start_time) || 0) - (Number(second.start_time) || 0)
      || String(first.username || "").localeCompare(String(second.username || ""), "zh-CN"));
}

async function loadHistoryDetail(date) {
  if (!canEdit || !date) return false;
  const request = ++historyDetailRequest;
  const cached = attendanceCache.get(date);
  // A refresh of the day already on screen keeps its rows instead of flashing "loading".
  const shown = historyDetailDate === date && historyDetailRecords.length > 0;
  if (!shown) {
    historyDetailRecords = cached ? cached.map((record) => ({ ...record })) : [];
    historyDetailLoading = !cached;
    historyDetailDate = date;
    renderAttendanceHistory();
  }
  const { data, error } = await supabaseClient.rpc("get_attendance_for_date_v3", { p_attendance_date: date });
  if (!canEdit || request !== historyDetailRequest || expandedAttendanceDate !== date) return false;
  historyDetailLoading = false;
  if (error) {
    if (!cached && !shown) historyDetailRecords = [];
    renderAttendanceHistory();
    showStatus("所选日期的打卡记录读取失败，请稍后重试");
    return false;
  }
  historyDetailRecords = normalizeAttendanceRecords(data);
  attendanceCache.set(date, historyDetailRecords.map((record) => ({ ...record })));
  renderAttendanceHistory();
  return true;
}

async function selectAttendanceDate(value) {
  const today = toISODate(getScheduleToday());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value > today || attendanceBusy) return;
  selectedAttendanceDate = value;
  document.querySelector("#attendanceDatePicker").value = value;
  await loadAttendance();
  renderAttendanceHistory();
}

function renderAttendance() {
  const list = document.querySelector("#attendanceList");
  if (!list) return;
  const todayIso = toISODate(getScheduleToday());
  selectedAttendanceDate ||= todayIso;
  document.querySelector("#attendanceDateLabel").textContent = `${formatAttendanceDay(selectedAttendanceDate)}${selectedAttendanceDate === todayIso ? " · 今天" : ""}`;
  const presentCount = attendanceRecords.filter((record) => record.status === "present").length;
  const makeupCount = attendanceRecords.filter((record) => record.status === "makeup").length;
  const leaveCount = attendanceRecords.filter((record) => record.status === "leave").length;
  const pendingCount = attendanceRecords.filter((record) => !record.status).length;
  document.querySelector("#attendanceSummary").textContent = `${new Set(attendanceRecords.map(r => r.student_id)).size} 名学生 · ${attendanceRecords.length} 课次 · 到课 ${presentCount} · 补课 ${makeupCount} · 请假 ${leaveCount} · 待打卡 ${pendingCount}`;
  const datePicker = document.querySelector("#attendanceDatePicker");
  datePicker.max = todayIso;
  datePicker.value = selectedAttendanceDate;
  document.querySelector("#showTodayAttendance").disabled = selectedAttendanceDate === todayIso || attendanceBusy;
  list.replaceChildren(...attendanceRecords.map((record) => createAttendanceRow(record)));
  document.querySelector("#attendanceEmpty").hidden = attendanceRecords.length > 0;
  document.querySelector("#attendanceEmpty").textContent = attendanceLoading ? "正在读取当天打卡记录…" : "所选日期没有分配学生的课程或打卡记录";
  document.querySelector("#markAllPresent").disabled = attendanceBusy || attendanceLoading || pendingCount === 0;
  datePicker.disabled = attendanceBusy;
  renderAttendanceHistory();
  renderTodayAttendanceCount();
  if (window.lucide) window.lucide.createIcons();
}

function createAttendanceRow(record, date = selectedAttendanceDate, loading = attendanceLoading) {
    const selectedStatus = attendanceStatusOptions.find(option => option.value === record.status);
    const row = createElement("article", `attendance-row${selectedStatus ? " is-recorded" : ""}`);
    const identity = createElement("div", "attendance-identity");
    const color = createElement("i", "student-color-indicator");
    const student = students.find((item) => item.id === record.student_id);
    color.style.setProperty("--student-color", student?.color || defaultCourseColor);
    identity.append(color, createElement("strong", "", record.username || student?.username || "学生"));
    identity.append(createElement("small", "", `${record.start_time !== null && record.start_time !== undefined ? `${formatTime(record.start_time)} · ` : ""}${record.course_names || "今日课程"}`));
    const marker = createElement("span", `attendance-record-marker${selectedStatus ? " is-complete" : ""}`, selectedStatus ? `✓ 已打卡 · ${selectedStatus.label}` : "待打卡");
    identity.append(marker);
    const remainingCount = student ? getStudentRemainingCount(student) : null;
    const lowThreshold = window.CourseOperations?.lowThreshold ?? 3;
    const progress = createElement("span", `attendance-current-count${remainingCount === 0 ? " is-empty" : remainingCount !== null && remainingCount <= lowThreshold ? " is-low" : ""}`,
      `已上 ${student ? student.current_lesson_count : record.current_lesson_count} 次${remainingCount === null ? "" : ` · 剩 ${remainingCount} 次`}`);
    const controls = createElement("div", "attendance-status-controls");
    attendanceStatusOptions.forEach(({ value, label, icon, className }) => {
      const button = createElement("button", `secondary-button attendance-status-button ${className}${record.status === value ? " is-selected" : ""}`);
      button.type = "button";
      button.disabled = attendanceBusy || loading;
      button.setAttribute("aria-pressed", String(record.status === value));
      button.innerHTML = `<i data-lucide="${icon}"></i><span>${label}</span>`;
      button.addEventListener("click", () => setAttendanceStatus(record.student_id, value, record.course_id, date));
      controls.append(button);
    });
    row.append(identity, progress, controls);
    return row;
}

function renderAttendanceHistory() {
  const list = document.querySelector("#attendanceHistoryList");
  if (!list) return;
  const groups = new Map();
  // Today is shown in the section above; the list only holds past days.
  const historyToday = toISODate(getScheduleToday());
  attendanceHistory.forEach((record) => {
    if (record.attendance_date >= historyToday) return;
    if (!groups.has(record.attendance_date)) groups.set(record.attendance_date, []);
    groups.get(record.attendance_date).push(record);
  });
  list.replaceChildren(...[...groups.entries()].map(([date, records]) => {
    const hasPendingAttendance = records.some((record) => !record.status);
    const article = createElement("article", `attendance-history-day${hasPendingAttendance ? " has-pending" : ""}${date === expandedAttendanceDate ? " is-selected" : ""}`);
    const heading = createElement("div", "attendance-history-day-heading");
    const dateButton = createElement("button", "attendance-history-date");
    dateButton.type = "button";
    dateButton.textContent = formatAttendanceDay(date, parseISODate(date).getFullYear() !== getScheduleToday().getFullYear());
    const expanded = expandedAttendanceDate === date;
    dateButton.setAttribute("aria-expanded", String(expanded));
    dateButton.setAttribute("aria-controls", `attendance-detail-${date}`);
    dateButton.disabled = attendanceBusy;
    dateButton.textContent += expanded ? " · 收起详情" : " · 展开 / 修改";
    const toggle = async () => {
      if (attendanceBusy) return;
      if (expanded) { expandedAttendanceDate = null; renderAttendanceHistory(); return; }
      expandedAttendanceDate = date;
      await loadHistoryDetail(date);
    };
    dateButton.addEventListener("click", toggle);
    article.addEventListener("click", event => {
      if (event.target.closest("button, .attendance-history-detail")) return;
      void toggle();
    });
    const summary = createElement("span", "", attendanceHistoryStatusOptions
      .map(({ value, label }) => `${label} ${records.filter((record) => record.status === value).length}`)
      .join(" · "));
    heading.append(dateButton, summary);
    const statusGrid = createElement("div", "attendance-history-status-grid");
    attendanceHistoryStatusOptions.forEach(({ value, label, icon, className }) => {
      const statusGroup = createElement("div", `attendance-history-status ${className}`);
      const title = createElement("strong", "", "");
      title.innerHTML = `<i data-lucide="${icon}"></i><span>${label}</span>`;
      const names = records.filter((record) => record.status === value);
      const nameList = createElement("div", "attendance-history-names");
      nameList.replaceChildren(...(names.length
        ? names.map((record) => {
          const name = createElement("span", "", record.username || "学生");
          name.title = record.course_names;
          return name;
        })
        : [createElement("small", "", "无人")]));
      statusGroup.append(title, nameList);
      statusGrid.append(statusGroup);
    });
    if (expanded) {
      // Bulk check-in for this past day, next to its status overview.
      const statusRow = createElement("div", "attendance-history-status-row");
      const pendingCount = historyDetailRecords.filter((record) => !record.status).length;
      const markAll = createElement("button", "primary-button attendance-history-mark-all");
      markAll.type = "button";
      markAll.innerHTML = `<i data-lucide="check-check"></i><span>一键到课打卡</span>`;
      markAll.disabled = attendanceBusy || historyDetailLoading || pendingCount === 0;
      markAll.title = pendingCount ? `给这天 ${pendingCount} 个待打卡课次登记到课；已有记录不变` : "这天没有待打卡的课次";
      markAll.addEventListener("click", () => markAllStudentsPresent(date));
      statusRow.append(statusGrid, markAll);
      article.append(heading, statusRow);
    } else {
      article.append(heading, statusGrid);
    }
    if (expanded) {
      const detail = createElement("div", "attendance-history-detail");
      detail.id = `attendance-detail-${date}`;
      detail.append(createElement("p", "attendance-edit-hint", "可直接修改：只有到课扣一次课时；到课改补课或请假会退回课时。修改后自动同步。"));
      if (historyDetailLoading) detail.append(createElement("p", "", "正在读取当天打卡记录…"));
      else if (!historyDetailRecords.length) detail.append(createElement("p", "", "未读取到详情，请收起后重试。"));
      else detail.append(...historyDetailRecords.map((record) => createAttendanceRow(record, date, historyDetailLoading)));
      article.append(detail);
    }
    return article;
  }));
  const today = toISODate(getScheduleToday());
  const overdue = attendanceHistory.filter(record => record.attendance_date < today && !record.status);
  const alert = document.querySelector("#overdueAttendanceAlert");
  alert.hidden = overdue.length === 0;
  alert.textContent = overdue.length
    ? `提醒：${new Set(overdue.map(record => record.attendance_date)).size} 天共有 ${overdue.length} 课次尚未打卡，可点击对应日期补录。`
    : "";
  document.querySelector("#attendanceHistoryEmpty").hidden = groups.size > 0;
  if (window.lucide) window.lucide.createIcons();
}

async function setAttendanceStatus(studentId, status, courseId = null, date = selectedAttendanceDate) {
  const isTop = date === selectedAttendanceDate;
  const isDetail = date === expandedAttendanceDate;
  if (!canEdit || attendanceBusy || (isTop && attendanceLoading) || (!isTop && historyDetailLoading)) return;
  const matches = (item) => item.student_id === studentId && (item.course_id || null) === (courseId || null);
  const lists = [isTop ? attendanceRecords : null, isDetail ? historyDetailRecords : null].filter(Boolean);
  const records = lists.map((list) => list.find(matches)).filter(Boolean);
  const record = records[0];
  const student = students.find((item) => item.id === studentId);
  const remainingLessons = Math.max(
    0,
    (Number(student?.required_lesson_count) || 0) - (Number(student?.current_lesson_count) || 0),
  );
  if (status === "present" && record?.status !== "present" && student && remainingLessons === 0) {
    showStatus(`${record?.username || student?.username || "该学生"}无法进行打卡，课程次数不足`, { label: "去续课", run: () => window.CourseOperations?.renewLessons(studentId) });
    return;
  }
  const previousStatus = record?.status ?? "";
  records.forEach((item) => { item.status = status; });
  attendanceBusy = true;
  renderAttendance();
  const { error } = await supabaseClient.rpc("set_attendance_for_date_v3", {
    p_student_id: studentId,
    p_course_id: courseId || null,
    p_attendance_date: date,
    p_status: status,
  });
  attendanceBusy = false;
  if (error) {
    records.forEach((item) => { item.status = previousStatus; });
    if (String(error.message || "").includes("课程次数不足")) {
      showStatus(error.message);
    } else {
      showStatus("打卡保存失败，请确认学生在所选日期有分配课程");
    }
    renderAttendance();
    return;
  }
  renderAttendance();
  attendanceCache.delete(date);
  void Promise.all([loadStudents(), loadAttendance(), loadAttendanceHistory({ quiet: true })]);
  if (typeof refreshScheduleAttendance === "function") refreshScheduleAttendance();
  const messages = {
    present: "已登记到课；只有到课计入当前已上次数",
    makeup: "已登记补课，不扣课时；若原为到课，已返还对应课时",
    leave: "已登记请假；若原为到课，已返还对应课时",
  };
  showStatus(messages[status] || "打卡已保存");
}

async function markAllStudentsPresent(attendanceDate = selectedAttendanceDate) {
  // The top section's date, or a past day expanded in the history list.
  const isTop = attendanceDate === selectedAttendanceDate;
  if (!canEdit || attendanceBusy || (isTop ? attendanceLoading : historyDetailLoading)) return;
  const pendingRecords = (isTop ? attendanceRecords : historyDetailRecords).filter((record) => !record.status);
  if (pendingRecords.length === 0) return;
  attendanceBusy = true;
  renderAttendance();
  let checkedInCount = 0;
  const skippedNames = [];
  let failedCount = 0;
  try {
    // One queue per student (their lessons are charged in order); a few students at a time.
    const queues = [...pendingRecords.reduce((groups, record) => {
      if (!groups.has(record.student_id)) groups.set(record.student_id, []);
      groups.get(record.student_id).push(record);
      return groups;
    }, new Map()).values()];
    const runQueue = async (queue) => {
      for (const record of queue) {
        const { data, error } = await supabaseClient.rpc("set_attendance_for_date_v3", {
          p_student_id: record.student_id,
          p_course_id: record.course_id || null,
          p_attendance_date: attendanceDate,
          p_status: "present",
        });
        if (error) {
          if (String(error.message || "").includes("课程次数不足")) skippedNames.push(record.username);
          else failedCount += 1;
        } else if (data) {
          checkedInCount += 1;
        }
      }
    };
    const workers = Array.from({ length: Math.min(4, queues.length) }, async () => {
      while (queues.length) await runQueue(queues.shift());
    });
    await Promise.all(workers);
  } catch {
    failedCount += 1;
  } finally {
    attendanceBusy = false;
    await Promise.all([loadStudents(), loadAttendance(), loadAttendanceHistory({ quiet: true })]);
    renderAttendance();
    if (typeof refreshScheduleAttendance === "function") refreshScheduleAttendance();
  }
  const successMessage = checkedInCount > 0
    ? `已新增 ${formatAttendanceDay(attendanceDate)} ${checkedInCount} 课次到课记录`
    : "没有可新增的到课记录";
  showStatus(`${successMessage}；已设置的到课、补课、请假保持不变`
    + (skippedNames.length ? `；${[...new Set(skippedNames)].join("、")}无法进行打卡，课程次数不足` : "")
    + (failedCount ? "；部分记录未能保存，请刷新后重试" : ""));
}

async function loadPetFoods() {
  const { data, error } = await supabaseClient
    .from("pet_foods")
    .select("id, pet_type, name, experience, coin_cost, sort_order")
    .order("pet_type", { ascending: true })
    .order("sort_order", { ascending: true });
  if (error) {
    petFoods = [];
    return false;
  }
  petFoods = data.map((food) => ({
    ...food,
    experience: Number(food.experience) || 0,
    coin_cost: Number(food.coin_cost) || 0,
  }));
  return true;
}

async function loadPetBattleHistory() {
  if (!canEdit) {
    petBattleHistory = [];
    return true;
  }
  const pageSize = 1000;
  const allBattles = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabaseClient
      .from("pet_battles")
      .select("id, challenger_id, opponent_id, challenger_level, opponent_level, battle_method, challenger_move, opponent_move, winner_id, challenger_reward, opponent_reward, challenger_pet, opponent_pet, challenger_pet_name, opponent_pet_name, created_at")
      .order("created_at", { ascending: false })
      .range(offset, offset + pageSize - 1);
    if (error) {
      petBattleHistory = [];
      renderPetStudentList();
      return false;
    }
    allBattles.push(...(data || []));
    if (!data || data.length < pageSize) break;
  }
  petBattleHistory = allBattles.map((battle) => ({
    ...battle,
    challenger_level: Number(battle.challenger_level) || 1,
    opponent_level: Number(battle.opponent_level) || 1,
    challenger_reward: Number(battle.challenger_reward) || 0,
    opponent_reward: Number(battle.opponent_reward) || 0,
  }));
  renderPetStudentList();
  if (!petBattleHistoryPage.hidden && selectedBattleHistoryStudentId) renderFullPetBattleHistory();
  return true;
}

function createStudentCountField(labelText, value) {
  const label = createElement("label", "student-count-field");
  const caption = createElement("small", "", labelText);
  const input = createElement("input");
  input.type = "number";
  input.min = "0";
  input.max = "100000";
  input.step = "1";
  input.value = String(value);
  input.setAttribute("aria-label", labelText);
  input.addEventListener("wheel", () => {
    if (document.activeElement === input) input.blur();
  }, { passive: true });
  label.append(caption, input);
  return { label, input };
}

function compareStudentNames(first, second) {
  return first.username.localeCompare(second.username, "zh-CN-u-co-pinyin", { sensitivity: "base" });
}

function getStudentRemainingCount(student) {
  return Math.max(
    (Number(student.required_lesson_count) || 0) - (Number(student.current_lesson_count) || 0),
    0,
  );
}

function compareClassCourses(first, second) {
  return first.startDate.localeCompare(second.startDate)
    || first.startTime - second.startTime
    || first.name.localeCompare(second.name, "zh-CN-u-co-pinyin", { sensitivity: "base" });
}

function getStudentClassGroups() {
  const managedGroups = window.CourseOperations?.ready ? window.CourseOperations.classGroups() : null;
  if (managedGroups) return managedGroups;
  const studentById = new Map(students.map((student) => [student.id, student]));
  const parent = new Map(students.map((student) => [student.id, student.id]));
  const assignedStudentIds = new Set();
  const relatedCourses = [];

  const findRoot = (studentId) => {
    let root = studentId;
    while (parent.get(root) !== root) root = parent.get(root);
    let current = studentId;
    while (parent.get(current) !== current) {
      const next = parent.get(current);
      parent.set(current, root);
      current = next;
    }
    return root;
  };

  const connectStudents = (firstId, secondId) => {
    const firstRoot = findRoot(firstId);
    const secondRoot = findRoot(secondId);
    if (firstRoot !== secondRoot) parent.set(secondRoot, firstRoot);
  };

  schedule.forEach((course) => {
    const studentIds = [...new Set(course.studentIds.filter((studentId) => studentById.has(studentId)))];
    if (!studentIds.length) return;
    studentIds.forEach((studentId) => assignedStudentIds.add(studentId));
    studentIds.slice(1).forEach((studentId) => connectStudents(studentIds[0], studentId));
    relatedCourses.push({ course, studentIds });
  });

  const groupsByRoot = new Map();
  students.forEach((student) => {
    if (!assignedStudentIds.has(student.id)) return;
    const root = findRoot(student.id);
    if (!groupsByRoot.has(root)) groupsByRoot.set(root, { students: [], courses: [] });
    groupsByRoot.get(root).students.push(student);
  });

  relatedCourses.forEach(({ course, studentIds }) => {
    const group = groupsByRoot.get(findRoot(studentIds[0]));
    if (group) group.courses.push({ ...course, assignedStudentCount: studentIds.length });
  });

  const assignedGroups = [...groupsByRoot.values()].map((group) => {
    const chronologicalCourses = [...group.courses].sort(compareClassCourses);
    const primaryCourse = [...group.courses].sort((first, second) => (
      second.assignedStudentCount - first.assignedStudentCount || compareClassCourses(first, second)
    ))[0];
    const courseNames = [...new Set(chronologicalCourses.map((course) => course.name))];
    return {
      label: primaryCourse?.name || "已分班",
      detail: `${group.students.length} 人 · ${courseNames.length} 门课程关联`,
      title: courseNames.length ? `关联课程：${courseNames.join("、")}` : "根据课程分配自动识别",
      firstCourse: chronologicalCourses[0],
      students: [...group.students].sort(compareStudentNames),
    };
  }).sort((first, second) => compareClassCourses(first.firstCourse, second.firstCourse));

  const unassignedStudents = students
    .filter((student) => !assignedStudentIds.has(student.id))
    .sort(compareStudentNames);
  if (unassignedStudents.length) {
    assignedGroups.push({
      label: "未分班",
      detail: `${unassignedStudents.length} 人 · 暂无课程分配`,
      title: "这些学生尚未被分配到任何课程",
      students: unassignedStudents,
      isUnassigned: true,
    });
  }
  return assignedGroups;
}

function getStudentListSections() {
  if (studentSortMode === "class") return getStudentClassGroups();
  let orderedStudents = students;
  if (studentSortMode === "surname") orderedStudents = [...students].sort(compareStudentNames);
  if (["remaining-asc", "remaining-desc"].includes(studentSortMode)) {
    const direction = studentSortMode === "remaining-asc" ? 1 : -1;
    orderedStudents = [...students].sort((first, second) => (
      direction * (getStudentRemainingCount(first) - getStudentRemainingCount(second))
      || compareStudentNames(first, second)
    ));
  }
  return [{ students: orderedStudents }];
}

function createStudentClassDivider(group) {
  const divider = createElement("div", `student-class-divider${group.isUnassigned ? " is-unassigned" : ""}`);
  divider.title = group.title;
  const label = createElement("strong", "", group.isUnassigned ? group.label : `班级：${group.label}`);
  const detail = createElement("span", "", group.detail);
  divider.append(label, detail);
  return divider;
}

function setStudentAutoSaveState(element, state, studentName) {
  const labels = {
    saved: "已自动保存",
    pending: "等待自动保存",
    saving: "正在自动保存",
    error: "自动保存失败",
  };
  element.className = `student-auto-save-state is-${state}`;
  element.title = `${studentName}${labels[state]}`;
  element.setAttribute("aria-label", `${studentName}${labels[state]}`);
}

function filterStudentSections(sections, keyword) {
  const query = keyword.trim().toLocaleLowerCase();
  if (!query) return sections;
  return sections.map(section => ({...section, students: section.students.filter(student => student.username.toLocaleLowerCase().includes(query))})).filter(section => section.students.length > 0);
}

function renderStudentList() {
  const list = document.querySelector("#studentList");
  const search = document.querySelector("#studentSearchInput")?.value || "";
  const sections = filterStudentSections(getStudentListSections(), search);
  const manualDrag = studentSortMode === "manual" && !search.trim();
  list.replaceChildren();
  sections.forEach((section) => {
    if (studentSortMode === "class") list.append(createStudentClassDivider(section));
    section.students.forEach((student) => {
    const row = createElement("div", `student-row${manualDrag ? " is-draggable" : ""}`);
    row.dataset.studentId = student.id;
    row.draggable = manualDrag;
    let selectedColor = student.color || "";
    let requestAutoSave = () => {};

    const identity = createElement("div", "student-identity");
    const dragHandle = createElement("span", "student-drag-handle");
    dragHandle.innerHTML = '<i data-lucide="grip-vertical"></i>';
    dragHandle.title = "拖动调整顺序";
    dragHandle.setAttribute("aria-hidden", "true");
    const colorPicker = createElement("div", "student-color-picker");
    const colorButton = createElement("button", "student-color-button");
    const studentName = createElement("button", "student-name-link", student.username);
    studentName.type = "button";
    studentName.title = `查看${student.username}的全部打卡记录`;
    studentName.addEventListener("click", () => window.CourseOperations?.open("attendance", student.id));
    const palette = createElement("div", "color-palette student-color-palette");
    colorButton.type = "button";
    colorButton.title = `设置${student.username}的颜色`;
    colorButton.setAttribute("aria-label", `设置${student.username}的颜色`);
    colorButton.style.setProperty("--student-color", selectedColor || defaultCourseColor);
    palette.hidden = true;
    const selectStudentColor = (value) => {
      selectedColor = value;
      colorButton.style.setProperty("--student-color", value || defaultCourseColor);
      palette.hidden = true;
      requestAutoSave(true);
    };
    renderColorPalette(palette, selectedColor, selectStudentColor, `${student.username}的颜色`);
    colorButton.addEventListener("click", () => {
      palette.hidden = !palette.hidden;
    });
    colorPicker.append(colorButton, palette);
    identity.append(dragHandle, colorPicker, studentName, createStudentProgressChip(student));
    if (student.disabled_at) identity.append(createElement("small", "operations-hint", "已停用"));

    const currentField = createStudentCountField(`${student.username}当前已上`, student.current_lesson_count);
    const requiredField = createStudentCountField(`${student.username}当前应上`, student.required_lesson_count);
    const remaining = createElement("button", "student-remaining-count operations-balance-button");
    remaining.type = "button";
    remaining.title = "查看课时调整记录";
    remaining.addEventListener("click", () => window.CourseOperations?.open("ledger", student.id));
    const updateRemaining = () => {
      const current = Number(currentField.input.value) || 0;
      const required = Number(requiredField.input.value) || 0;
      const balance = Math.max(required - current, 0);
      remaining.textContent = `${balance} 次`;
      remaining.classList.toggle("is-empty", balance === 0);
    };
    updateRemaining();

    const autoSaveState = createElement("span", "student-auto-save-state is-saved");
    autoSaveState.setAttribute("role", "status");
    autoSaveState.setAttribute("aria-live", "polite");
    autoSaveState.innerHTML = [
      '<span class="student-save-icon is-saved-icon"><i data-lucide="check"></i></span>',
      '<span class="student-save-icon is-progress-icon"><i data-lucide="loader-circle"></i></span>',
      '<span class="student-save-icon is-error-icon"><i data-lucide="circle-alert"></i></span>',
    ].join("");
    setStudentAutoSaveState(autoSaveState, "saved", student.username);

    let autoSaveTimer = null;
    let saveInProgress = false;
    let saveQueued = false;
    let needsRemainingResort = false;

    const refreshRemainingSortWhenReady = () => {
      if (!["remaining-asc", "remaining-desc"].includes(studentSortMode)) return;
      if (row.contains(document.activeElement)) {
        needsRemainingResort = true;
        return;
      }
      renderStudentList();
    };

    const flushAutoSave = async () => {
      autoSaveTimer = null;
      if (saveInProgress) return;
      saveQueued = false;
      saveInProgress = true;
      setStudentAutoSaveState(autoSaveState, "saving", student.username);
      const profile = {
        currentCount: /^\d+$/.test(currentField.input.value.trim()) ? Number(currentField.input.value) : student.current_lesson_count,
        requiredCount: /^\d+$/.test(requiredField.input.value.trim()) ? Number(requiredField.input.value) : student.required_lesson_count,
        lifetimeCount: student.lesson_count,
        color: selectedColor,
        expectedCurrent: student.current_lesson_count,
        expectedRequired: student.required_lesson_count,
        expectedColor: student.color || null,
      };
      const saved = await saveStudentLearningProfile(student.id, profile);
      saveInProgress = false;
      if (!saved) {
        setStudentAutoSaveState(autoSaveState, "error", student.username);
        return;
      }
      student.current_lesson_count = profile.currentCount;
      student.required_lesson_count = profile.requiredCount;
      student.color = profile.color;
      if (saveQueued) {
        requestAutoSave(true);
        return;
      }
      setStudentAutoSaveState(autoSaveState, "saved", student.username);
      refreshRemainingSortWhenReady();
    };

    requestAutoSave = (immediate = false) => {
      saveQueued = true;
      if (autoSaveTimer !== null) window.clearTimeout(autoSaveTimer);
      setStudentAutoSaveState(autoSaveState, "pending", student.username);
      autoSaveTimer = window.setTimeout(flushAutoSave, immediate ? 0 : 700);
    };

    // Save only when an edit is finished (leaving the field or Enter). Saving while typing
    // recorded half-typed numbers in the lesson ledger, and a cleared field was saved as 0.
    const savedValue = (input) => String(input === currentField.input ? student.current_lesson_count : student.required_lesson_count);
    const commitCountEdit = (input) => {
      if (!/^\d+$/.test(input.value.trim())) {
        input.value = savedValue(input);
        updateRemaining();
        if (!saveQueued && autoSaveTimer === null && !saveInProgress) setStudentAutoSaveState(autoSaveState, "saved", student.username);
        showStatus("课次需填写 0 或正整数，不能留空，已恢复原来的数字");
        return;
      }
      if (input.value.trim() === savedValue(input) && !saveQueued) {
        setStudentAutoSaveState(autoSaveState, "saved", student.username);
        return;
      }
      requestAutoSave(true);
    };
    [currentField.input, requiredField.input].forEach((input) => {
      input.addEventListener("input", () => {
        updateRemaining();
        setStudentAutoSaveState(autoSaveState, "pending", student.username);
      });
      input.addEventListener("blur", () => commitCountEdit(input));
      input.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        input.blur();
      });
    });
    row.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (!needsRemainingResort || row.contains(document.activeElement)
          || saveInProgress || saveQueued || autoSaveTimer !== null) return;
        needsRemainingResort = false;
        renderStudentList();
      }, 0);
    });

    const removeButton = createElement("button", `icon-button ${student.disabled_at ? "restore-student" : "delete-student"}`);
    removeButton.type = "button";
    removeButton.title = student.disabled_at ? `恢复${student.username}的账号` : `停用${student.username}`;
    removeButton.setAttribute("aria-label", removeButton.title);
    removeButton.innerHTML = `<i data-lucide="${student.disabled_at ? "user-round-check" : "user-round-x"}"></i>`;
    removeButton.addEventListener("click", () => {
      if (student.disabled_at) {
        void window.CourseOperations?.setStudentEnabled(student.id, true);
        return;
      }
      selectedStudentId = student.id;
      document.querySelector("#deleteStudentName").textContent = student.username;
      deleteStudentDialog.showModal();
    });
    const renewButton = createElement("button", "icon-button renew-student");
    renewButton.type = "button";
    renewButton.title = `给${student.username}续课`;
    renewButton.setAttribute("aria-label", renewButton.title);
    renewButton.innerHTML = '<i data-lucide="circle-plus"></i>';
    renewButton.addEventListener("click", () => window.CourseOperations?.renewLessons(student.id));
    const passwordButton = createElement("button", "icon-button reset-student-password");
    passwordButton.type = "button";
    passwordButton.title = `重置${student.username}的登录密码`;
    passwordButton.setAttribute("aria-label", passwordButton.title);
    passwordButton.innerHTML = '<i data-lucide="key-round"></i>';
    passwordButton.addEventListener("click", () => window.CourseOperations?.resetStudentPassword(student.id));
    const actions = createElement("div", "student-row-actions");
    const deleteButton = createElement("button", "icon-button delete-student");
    deleteButton.type = "button";
    deleteButton.hidden = !window.CourseOperations?.canDeleteStudents;
    deleteButton.title = `删除${student.username}的账号`;
    deleteButton.setAttribute("aria-label", deleteButton.title);
    deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';
    deleteButton.addEventListener("click", () => window.CourseOperations?.deleteStudent(student.id));
    actions.append(autoSaveState, renewButton, passwordButton, removeButton, deleteButton);
    row.append(identity, currentField.label, requiredField.label, remaining, actions);
    if (manualDrag) bindStudentRowDrag(row, student.id);
    list.append(row);
    });
  });
  const visibleCount = new Set(sections.flatMap(section => section.students.map(student => student.id))).size;
  document.querySelector("#studentCount").textContent = search.trim() ? `找到 ${visibleCount} / ${students.length} 人` : `${students.length} 人`;
  document.querySelector("#studentListEmpty").hidden = visibleCount > 0;
  document.querySelector("#studentListEmpty").textContent = search.trim() ? "没有找到匹配的学生，请修改或清空搜索词" : "暂无学生账号";
  document.querySelector("#studentDragHint").hidden = !manualDrag;
  if (window.lucide) window.lucide.createIcons();
}

function bindStudentRowDrag(row, studentId) {
  row.addEventListener("dragstart", (event) => {
    draggedStudentId = studentId;
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", studentId);
  });
  row.addEventListener("dragover", (event) => {
    if (!draggedStudentId || draggedStudentId === studentId) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    document.querySelectorAll(".student-row.is-drop-target").forEach((item) => item.classList.remove("is-drop-target"));
    row.classList.add("is-drop-target");
  });
  row.addEventListener("dragleave", () => row.classList.remove("is-drop-target"));
  row.addEventListener("drop", async (event) => {
    event.preventDefault();
    row.classList.remove("is-drop-target");
    if (!draggedStudentId || draggedStudentId === studentId) return;
    const sourceIndex = students.findIndex((item) => item.id === draggedStudentId);
    const targetIndex = students.findIndex((item) => item.id === studentId);
    if (sourceIndex < 0 || targetIndex < 0) return;
    const nextOrder = [...students];
    const [moved] = nextOrder.splice(sourceIndex, 1);
    nextOrder.splice(targetIndex, 0, moved);
    students = nextOrder;
    renderStudentList();
    await saveStudentOrder();
  });
  row.addEventListener("dragend", () => {
    draggedStudentId = null;
    document.querySelectorAll(".student-row.is-dragging, .student-row.is-drop-target").forEach((item) => {
      item.classList.remove("is-dragging", "is-drop-target");
    });
  });
}

async function saveStudentOrder() {
  const { error } = await supabaseClient.rpc("reorder_students", {
    p_student_ids: students.map((student) => student.id),
  });
  if (error) {
    showStatus("学生顺序保存失败，请稍后重试");
    await loadStudents();
    return;
  }
  students.forEach((student, index) => { student.sort_order = index + 1; });
  renderPetStudentList();
  renderStudentChecklist(readSelectedStudentIds());
  showStatus("学生顺序已保存");
}

function setStudentSortMode(value) {
  studentSortMode = studentSortModes.has(value) ? value : "manual";
  document.querySelector("#studentDragHint").hidden = studentSortMode !== "manual";
  renderStudentList();
}

function setPetSortMode(value) {
  petSortMode = ["level", "surname"].includes(value) ? value : "manual";
  document.querySelector("#petDragHint").hidden = petSortMode !== "manual";
  renderPetStudentList();
}

function getOrderedPetOwners() {
  const adminOwner = currentUser ? [currentUser] : [];
  let orderedStudents = students;
  if (petSortMode === "surname") {
    orderedStudents = [...students].sort((first, second) => first.username.localeCompare(second.username, "zh-CN-u-co-pinyin", { sensitivity: "base" }));
  } else if (petSortMode === "level") {
    orderedStudents = [...students].sort((first, second) => {
      const levelDifference = getPetLevel(second.pet_experience).level - getPetLevel(first.pet_experience).level;
      if (levelDifference) return levelDifference;
      const experienceDifference = second.pet_experience - first.pet_experience;
      if (experienceDifference) return experienceDifference;
      return first.username.localeCompare(second.username, "zh-CN-u-co-pinyin", { sensitivity: "base" });
    });
  }
  return [...adminOwner, ...orderedStudents];
}

function createPetVisual(pet, className = "", owner = null) {
  const visual = createElement("div", `pet-visual${className ? ` ${className}` : ""}`);
  const image = createElement("img", "pet-image");
  const copy = createElement("div", "pet-visual-copy");
  image.src = pet.image;
  image.alt = `${pet.name}全身画像`;
  image.loading = "lazy";
  copy.append(
    createElement("strong", "", getPetDisplayName(owner, pet)),
    createElement("small", "", `${pet.name} · ${pet.mood}`),
  );
  visual.append(image, copy);
  return visual;
}

function createPetResourceField(labelText, value, suffix) {
  const label = createElement("label", "pet-resource-field");
  const caption = createElement("span", "", labelText);
  const inputWrap = createElement("div", "pet-resource-input");
  const input = createElement("input");
  input.type = "number";
  input.min = "0";
  input.step = "1";
  input.value = String(value);
  input.setAttribute("aria-label", labelText);
  inputWrap.append(input, createElement("small", "", suffix));
  label.append(caption, inputWrap);
  return { label, input };
}

function getStudentPetBattles(studentId) {
  return petBattleHistory.filter((battle) => battle.challenger_id === studentId || battle.opponent_id === studentId);
}

function renderAdminPetBattleRecord(battle, student) {
  const isChallenger = battle.challenger_id === student.id;
  const opponentId = isChallenger ? battle.opponent_id : battle.challenger_id;
  const opponent = getOwnerById(opponentId);
  const won = battle.winner_id === student.id;
  const myLevel = isChallenger ? battle.challenger_level : battle.opponent_level;
  const opponentLevel = isChallenger ? battle.opponent_level : battle.challenger_level;
  const reward = isChallenger ? battle.challenger_reward : battle.opponent_reward;
  const myMove = isChallenger ? battle.challenger_move : battle.opponent_move;
  const opponentMove = isChallenger ? battle.opponent_move : battle.challenger_move;
  const opponentPetId = isChallenger ? battle.opponent_pet : battle.challenger_pet;
  const opponentPet = petCatalog.find((pet) => pet.id === opponentPetId);
  const opponentPetName = isChallenger ? battle.opponent_pet_name : battle.challenger_pet_name;
  const record = createElement("article", `admin-pet-battle-record ${won ? "is-win" : "is-loss"}`);
  const result = createElement("span", "admin-pet-battle-result", won ? "胜" : "负");
  const copy = createElement("div", "admin-pet-battle-copy");
  const timestamp = new Intl.DateTimeFormat("zh-CN", {
    timeZone: scheduleTimeZone,
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(battle.created_at));
  const method = battle.battle_method === "level"
    ? `等级对比 Lv.${myLevel} : Lv.${opponentLevel}`
    : `${getBattleMoveLabel(myMove)} 对 ${getBattleMoveLabel(opponentMove)}`;
  copy.append(
    createElement("strong", "", `对战 ${opponent?.username || "已删除账号"} · ${opponentPetName || opponentPet?.name || "宠物"}`),
    createElement("small", "", `${method} · +${reward} 经验 · ${timestamp}`),
  );
  record.append(result, copy);
  return record;
}

function createAdminPetDetails(student, assignedPet) {
  const details = createElement("div", "admin-pet-details");
  const levelInfo = getPetLevel(student.pet_experience);
  const battles = getStudentPetBattles(student.id);
  const wins = battles.filter((battle) => battle.winner_id === student.id).length;
  const metrics = createElement("dl", "admin-pet-detail-metrics");
  const values = [
    ["宠物种类", assignedPet?.name || "暂未分配"],
    ["宠物名字", assignedPet ? getPetDisplayName(student, assignedPet) : "-"],
    ["当前等级", `Lv.${levelInfo.level}`],
    ["当前等级经验", levelInfo.progress.toLocaleString("zh-CN")],
    ["金币余额", student.pet_coins.toLocaleString("zh-CN")],
    ["连续签到", `${student.pet_checkin_streak} 天`],
    ["最近签到", formatPetCheckinDate(student.pet_checkin_date)],
    ["对战记录", `${battles.length} 场 · ${wins} 胜 · ${battles.length - wins} 负`],
  ];
  values.forEach(([label, value]) => {
    const item = createElement("div");
    item.append(createElement("dt", "", label), createElement("dd", "", value));
    metrics.append(item);
  });

  const battleSection = createElement("section", "admin-pet-battle-history");
  const battleHeading = createElement("div", "admin-pet-battle-heading");
  battleHeading.append(createElement("h4", "", "最近 5 场"));
  if (battles.length > 5) {
    const moreButton = createElement("button", "secondary-button pet-battle-more-button");
    moreButton.type = "button";
    moreButton.innerHTML = `<span>查看全部 ${battles.length} 场</span><i data-lucide="arrow-right"></i>`;
    moreButton.addEventListener("click", () => showFullPetBattleHistory(student.id));
    battleHeading.append(moreButton);
  }
  battleSection.append(battleHeading);
  if (battles.length) battles.slice(0, 5).forEach((battle) => battleSection.append(renderAdminPetBattleRecord(battle, student)));
  else battleSection.append(createElement("p", "empty-list-hint", "暂无对战记录"));
  details.append(metrics, battleSection);
  details.hidden = true;
  return details;
}

function renderPetStudentList() {
  const list = document.querySelector("#petStudentList");
  list.replaceChildren();
  const owners = getOrderedPetOwners();
  owners.forEach((student) => {
    const isAdminOwner = student.is_admin === true;
    const isDraggable = !isAdminOwner && petSortMode === "manual";
    const row = createElement("section", `pet-student-row${isAdminOwner ? " is-admin-pet" : ""}${isDraggable ? " is-draggable" : ""}`);
    row.dataset.studentId = student.id;
    row.draggable = isDraggable;
    const header = createElement("div", "pet-student-header");
    const identity = createElement("div", "pet-student-identity");
    const color = createElement("i", "student-color-indicator");
    const current = createElement("div", "pet-current");
    const actions = createElement("div", "pet-assignment-actions");
    const chooser = createElement("div", "pet-choice-grid");
    const assignedPet = petCatalog.find((pet) => pet.id === student.pet);
    color.style.setProperty("--student-color", student.color || defaultCourseColor);
    color.setAttribute("aria-hidden", "true");
    if (isDraggable) {
      const dragHandle = createElement("span", "student-drag-handle");
      dragHandle.innerHTML = '<i data-lucide="grip-vertical"></i>';
      dragHandle.title = "拖动调整顺序";
      dragHandle.setAttribute("aria-hidden", "true");
      identity.append(dragHandle);
    }
    identity.append(color, createElement("strong", "", student.username));
    if (isAdminOwner) identity.append(createElement("small", "pet-admin-label", "曾老师"));

    if (assignedPet) current.append(createPetVisual(assignedPet, "is-current", student));
    else {
      const empty = createElement("div", "pet-empty-preview");
      empty.innerHTML = '<i data-lucide="paw-print"></i><span>暂未分配</span>';
      current.append(empty);
    }

    if (isAdminOwner) {
      const exclusive = createElement("span", "pet-exclusive-label");
      exclusive.innerHTML = '<i data-lucide="shield-check"></i><span>曾老师专属</span>';
      actions.append(exclusive);
    } else {
      const chooseButton = createElement("button", "secondary-button pet-choose-button");
      chooseButton.type = "button";
      chooseButton.innerHTML = '<i data-lucide="paw-print"></i><span>选择宠物</span>';
      chooseButton.setAttribute("aria-expanded", "false");
      chooseButton.addEventListener("click", () => {
        const willOpen = chooser.hidden;
        chooser.hidden = !willOpen;
        chooseButton.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) chooser.querySelector("button")?.focus();
      });
      actions.append(chooseButton);
    }
    const details = createAdminPetDetails(student, assignedPet);
    const detailButton = createElement("button", "secondary-button pet-detail-toggle");
    const battleCount = getStudentPetBattles(student.id).length;
    detailButton.type = "button";
    detailButton.disabled = !assignedPet;
    detailButton.setAttribute("aria-expanded", "false");
    detailButton.innerHTML = `<i data-lucide="${battleCount ? "swords" : "clipboard-list"}"></i><span>${battleCount ? `${battleCount} 场对战` : "宠物详情"}</span>`;
    detailButton.addEventListener("click", () => {
      const willOpen = details.hidden;
      details.hidden = !willOpen;
      detailButton.setAttribute("aria-expanded", String(willOpen));
      detailButton.querySelector("span").textContent = willOpen ? "收起详情" : (battleCount ? `${battleCount} 场对战` : "宠物详情");
    });
    actions.append(detailButton);
    header.append(identity, current, actions);

    if (!isAdminOwner) {
      const noneButton = createElement("button", `pet-choice${student.pet ? "" : " is-selected"}`);
      noneButton.type = "button";
      noneButton.innerHTML = '<span class="pet-none-icon"><i data-lucide="circle-slash-2"></i></span><strong>暂不分配</strong><small>无宠物</small>';
      noneButton.addEventListener("click", () => saveStudentPet(student.id, "", chooser));
      chooser.append(noneButton);

      petCatalog.filter((pet) => !pet.adminOnly).forEach((pet) => {
        const option = createElement("button", `pet-choice${student.pet === pet.id ? " is-selected" : ""}`);
        option.type = "button";
        option.setAttribute("aria-label", `分配${pet.name}给${student.username}`);
        option.append(createPetVisual(pet, "is-choice"));
        option.addEventListener("click", () => saveStudentPet(student.id, pet.id, chooser));
        chooser.append(option);
      });
    }
    chooser.hidden = true;

    const levelInfo = getPetLevel(student.pet_experience);
    const resourceEditor = createElement("div", "pet-resource-editor");
    const levelPreview = createElement("div", "pet-resource-level");
    levelPreview.innerHTML = `<small>当前等级与本级经验</small><strong>Lv.${levelInfo.level}</strong><span>${levelInfo.progress.toLocaleString("zh-CN")} 经验</span>`;
    const experienceField = createPetResourceField(`为${student.username}增加经验`, 0, "经验");
    experienceField.input.placeholder = "输入本次增加值";
    const coinsField = createPetResourceField(`${student.username}的金币余额`, student.pet_coins, "金币");
    const saveButton = createElement("button", "primary-button pet-resource-save");
    saveButton.type = "button";
    saveButton.innerHTML = '<i data-lucide="badge-plus"></i><span>分配经验与金币</span>';
    saveButton.disabled = !assignedPet;
    experienceField.input.disabled = !assignedPet;
    coinsField.input.disabled = !assignedPet;
    saveButton.addEventListener("click", () => saveStudentPetResources(
      student.id,
      experienceField.input,
      coinsField.input,
      saveButton,
    ));
    resourceEditor.append(levelPreview, experienceField.label, coinsField.label, saveButton);

    row.append(header, resourceEditor, details);
    if (!isAdminOwner) row.append(chooser);
    if (isDraggable) bindPetRowDrag(row, student.id);
    list.append(row);
  });
  document.querySelector("#petStudentCount").textContent = `${owners.length} 人（含曾老师）`;
  document.querySelector("#petStudentListEmpty").hidden = students.length > 0;
  if (window.lucide) window.lucide.createIcons();
}

function bindPetRowDrag(row, studentId) {
  row.addEventListener("dragstart", (event) => {
    draggedStudentId = studentId;
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", studentId);
  });
  row.addEventListener("dragover", (event) => {
    if (!draggedStudentId || draggedStudentId === studentId) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    document.querySelectorAll(".pet-student-row.is-drop-target").forEach((item) => item.classList.remove("is-drop-target"));
    row.classList.add("is-drop-target");
  });
  row.addEventListener("dragleave", () => row.classList.remove("is-drop-target"));
  row.addEventListener("drop", async (event) => {
    event.preventDefault();
    row.classList.remove("is-drop-target");
    if (!draggedStudentId || draggedStudentId === studentId) return;
    const sourceIndex = students.findIndex((item) => item.id === draggedStudentId);
    const targetIndex = students.findIndex((item) => item.id === studentId);
    if (sourceIndex < 0 || targetIndex < 0) return;
    const nextOrder = [...students];
    const [moved] = nextOrder.splice(sourceIndex, 1);
    nextOrder.splice(targetIndex, 0, moved);
    students = nextOrder;
    renderPetStudentList();
    await saveStudentOrder();
  });
  row.addEventListener("dragend", () => {
    draggedStudentId = null;
    document.querySelectorAll(".pet-student-row.is-dragging, .pet-student-row.is-drop-target").forEach((item) => {
      item.classList.remove("is-dragging", "is-drop-target");
    });
  });
}

async function saveStudentPet(studentId, petId, chooser) {
  if (!canEdit) return;
  chooser.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  const { error } = await supabaseClient.rpc("set_student_pet", {
    p_student_id: studentId,
    p_pet: petId || null,
  });
  if (error) {
    showStatus("宠物分配失败，请稍后重试");
    await loadStudents();
    return;
  }

  const student = students.find((item) => item.id === studentId);
  if (student) {
    student.pet = petId;
  }
  renderPetStudentList();
  renderAdminHubCounts();
  const pet = petCatalog.find((item) => item.id === petId);
  showStatus(pet ? `已把${pet.name}分配给${student?.username || "该学生"}，原有名字与成长数据已继承` : `已取消${student?.username || "该学生"}的宠物，成长数据已保留`);
}

async function saveStudentPetResources(studentId, experienceInput, coinsInput, button) {
  if (!canEdit) return;
  const experienceGain = Number(experienceInput.value);
  const coins = Number(coinsInput.value);
  if (![experienceGain, coins].every((value) => Number.isSafeInteger(value) && value >= 0)) {
    showStatus("增加经验与金币余额需为不小于 0 的整数");
    return;
  }

  button.disabled = true;
  const { data, error } = await supabaseClient.rpc("add_student_pet_resources", {
    p_student_id: studentId,
    p_experience_gain: experienceGain,
    p_coins: coins,
  });
  button.disabled = false;
  if (error) {
    showStatus("宠物资源保存失败，请稍后重试");
    await loadStudents();
    return;
  }

  const saved = Array.isArray(data) ? data[0] : data;
  const updatedExperience = Number(saved?.experience);
  const updatedCoins = Number(saved?.coins);
  if (!Number.isSafeInteger(updatedExperience) || !Number.isSafeInteger(updatedCoins)) {
    showStatus("宠物资源已保存，正在刷新数据");
    await loadStudents();
    return;
  }

  if (currentUser?.id === studentId) {
    currentUser.pet_experience = updatedExperience;
    currentUser.pet_coins = updatedCoins;
  } else {
    const student = students.find((item) => item.id === studentId);
    if (student) {
      student.pet_experience = updatedExperience;
      student.pet_coins = updatedCoins;
    }
  }
  const levelInfo = getPetLevel(updatedExperience);
  renderPetStudentList();
  updateVisitorPet();
  if (!petDetailPage.hidden) renderPetDetail();
  showStatus(`已增加 ${experienceGain} 经验，当前 Lv.${levelInfo.level} · ${levelInfo.progress.toLocaleString("zh-CN")} 经验`);
}

async function saveStudentLearningProfile(studentId, profile) {
  if (!canEdit) return false;
  const currentCount = Number(profile.currentCount);
  const requiredCount = Number(profile.requiredCount);
  const lifetimeCount = Number(profile.lifetimeCount) || 0;
  const counts = [currentCount, requiredCount, lifetimeCount];
  if (counts.some((count) => !Number.isInteger(count) || count < 0 || count > 100000)) {
    showStatus("课次数需为 0 - 100000 的整数");
    return false;
  }

  const { error } = await supabaseClient.rpc("set_student_learning_profile_v2", {
    p_student_id: studentId,
    p_current_count: currentCount,
    p_required_count: requiredCount,
    p_color: profile.color || null,
    p_expected_current: profile.expectedCurrent,
    p_expected_required: profile.expectedRequired,
    p_expected_color: profile.expectedColor,
  });
  if (error) {
    showStatus(/刷新/.test(error.message || "") ? error.message : "学生课程进度自动保存失败，请稍后重试");
    await loadStudents();
    return false;
  }

  const student = students.find((item) => item.id === studentId);
  if (student) {
    student.current_lesson_count = currentCount;
    student.required_lesson_count = requiredCount;
    student.lesson_count = lifetimeCount;
    student.color = profile.color || "";
  }
  renderSchedule();
  return true;
}

async function handleStudentSubmit(event) {
  event.preventDefault();
  if (!canEdit) return;
  const username = document.querySelector("#studentUsernameInput").value.trim();
  if (username && !window.pinyinPro) {
    await loadVendorScript("pinyin").catch(() => null);
    updateStudentPasswordPreview();
  }
  const password = document.querySelector("#studentPasswordInput").value;
  if (!username || !password) {
    showStatus("无法生成姓名首字母密码，请检查学生姓名");
    return;
  }

  addStudentButton.disabled = true;
  const { error } = await supabaseClient.rpc("create_student_account", { p_username: username, p_password: password });
  addStudentButton.disabled = false;
  if (error) {
    const duplicate = error.code === "23505" || error.message.toLowerCase().includes("already exists");
    showStatus(duplicate ? "该用户名已存在，请换一个名字" : "新增账号失败，请稍后重试");
    return;
  }
  studentForm.reset();
  studentPasswordSuffix = "";
  await loadStudents();
  showStatus(`已新增学生“${username}”，登录密码为 ${password}`);
}

async function deleteSelectedStudent() {
  const student = students.find((item) => item.id === selectedStudentId);
  if (!student || !canEdit) return;
  confirmDeleteStudentButton.disabled = true;
  const { error } = await supabaseClient.rpc("delete_student_account", { p_student_id: student.id });
  confirmDeleteStudentButton.disabled = false;
  if (error) {
    showStatus("停用学生账号失败，请稍后重试");
    return;
  }
  await loadStudents();
  selectedStudentId = null;
  deleteStudentDialog.close();
  renderStudentList();
  await loadSchedule({ quiet: true });
  showStatus(`已停用“${student.username}”，历史数据保留`);
}

let appliedSessionUserId = null;

async function applySession(session) {
  appliedSessionUserId = session?.user?.id || null;
  currentUser = null;
  canEdit = false;
  attendanceCache.clear();
  scheduleAttendance.clear();
  scheduleAttendanceLoaded.clear();
  scheduleAttendanceGeneration += 1;
  attendanceHistoryRows = null;

  if (!session) {
    void window.CourseOperations?.sessionChanged();
    schedule = [];
    students = [];
    appShell.hidden = true;
    loginScreen.hidden = false;
    hideAdminPages();
    scheduleSection.hidden = false;
    pageFooter.hidden = false;
    document.body.classList.remove("is-admin-view");
    clearCopyMode();
    if (realtimeChannel) await supabaseClient.removeChannel(realtimeChannel);
    if (realtimeAssignmentChannel) await supabaseClient.removeChannel(realtimeAssignmentChannel);
    if (realtimeStudentChannel) await supabaseClient.removeChannel(realtimeStudentChannel);
    if (realtimeBattleChannel) await supabaseClient.removeChannel(realtimeBattleChannel);
    if (realtimeAttendanceChannel) await supabaseClient.removeChannel(realtimeAttendanceChannel);
    if (realtimeCoinShopChannel) await supabaseClient.removeChannel(realtimeCoinShopChannel);
    realtimeChannel = null;
    realtimeAssignmentChannel = null;
    realtimeStudentChannel = null;
    realtimeBattleChannel = null;
    realtimeAttendanceChannel = null;
    realtimeCoinShopChannel = null;
    attendanceRecords = [];
    todayAttendanceSummary = null;
    todayAttendanceRequest++;
    attendanceHistory = [];
    selectedAttendanceDate = "";
    petBattleHistory = [];
    petLeaderboard = [];
    adminPetComparison = null;
    questionBank = [];
    importedQuestions = [];
    coinShopProducts = [];
    selectedCoinShopProductId = null;
    selectedCoinShopPurchaseId = null;
    autoFocusedScheduleDate = "";
    yearViewAutoScrollPending = false;
    resetCoinShopForm();
    renderSchedule();
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const { data: profile, error } = await supabaseClient
    .from("students")
    .select("id, username, is_admin, lesson_count, current_lesson_count, required_lesson_count, color, pet, pet_name, pet_experience, pet_coins, pet_checkin_date, pet_checkin_streak")
    .eq("id", session.user.id)
    .single();

  if (error || !profile) {
    loginError.textContent = "该账号已失效，请联系曾老师";
    await supabaseClient.auth.signOut();
    return;
  }

  currentUser = normalizePetFields({
    ...profile,
    lesson_count: Number(profile.lesson_count) || 0,
    current_lesson_count: Number(profile.current_lesson_count) || 0,
    required_lesson_count: Number(profile.required_lesson_count) || 0,
    color: profile.color || "",
  });
  canEdit = profile.is_admin === true;
  const prefetchedCourses = fetchScheduleRows();
  await Promise.all([
    canEdit ? loadStudents() : loadAdminPetComparison(),
    loadPetFoods(),
  ]);
  appShell.hidden = false;
  loginScreen.hidden = true;
  loginError.textContent = "";
  updatePermissionUI();
  document.querySelector("#openStudentChallenge").hidden = canEdit || !currentUser;
  await Promise.all([
    loadSchedule({ prefetched: prefetchedCourses }),
    window.CourseOperations?.sessionChanged(),
  ]);
  subscribeToCourses();
}

async function handleCourseSubmit(event) {
  event.preventDefault();
  if (!canEdit || !["create", "edit"].includes(formMode)) return;
  const existing = schedule.find((item) => item.id === selectedCourseId);
  if (formMode === "edit" && !existing) return;
  const repeatIntervalDays = readRepeatInterval();
  const repeatWeekdays = readRepeatWeekdays();
  const repeatEndDate = readRepeatEndDate(repeatIntervalDays);

  const candidate = {
    ...(existing || {}),
    startDate: dayStartInput.value,
    repeatIntervalDays,
    repeatCount: readRepeatCount(repeatIntervalDays, repeatEndDate, repeatWeekdays),
    repeatEndDate,
    repeatWeekdays,
    startTime: parseTime(startTimeInput.value),
    duration: Number(durationInput.value),
    name: document.querySelector("#courseNameInput").value.trim(),
    notes: document.querySelector("#courseNotesInput").value.trim(),
    color: courseColorInput.value,
    studentIds: readSelectedStudentIds(),
  };

  if (!candidate.startDate || candidate.startTime % snapMinutes !== 0 || candidate.startTime < timelineStart || getCourseEnd(candidate) > timelineEnd) {
    showStatus("课程时间需在 06:00 - 次日 00:00 内，并按 10 分钟设置");
    return;
  }
  if (candidate.repeatIntervalDays !== null && (!Number.isInteger(candidate.repeatIntervalDays) || candidate.repeatIntervalDays < 1 || candidate.repeatIntervalDays > 365)) {
    showStatus("重复间隔需为 1 - 365 天的整数");
    return;
  }
  if (repeatInput.value === "weekdays" && candidate.repeatWeekdays.length === 0) {
    showStatus("请至少选择一个每周重复日期");
    return;
  }
  if (candidate.repeatWeekdays.length && !candidate.repeatWeekdays.includes(getISOWeekday(parseISODate(candidate.startDate)))) {
    showStatus("首次上课日期对应的星期必须包含在重复日期中");
    return;
  }
  if (candidate.repeatIntervalDays !== null && repeatStopInput.value === "date"
    && (!candidate.repeatEndDate || candidate.repeatEndDate < candidate.startDate)) {
    showStatus("截止日期不能早于首次上课日期");
    return;
  }
  if (candidate.repeatIntervalDays !== null && candidate.repeatCount !== null
    && (!Number.isInteger(candidate.repeatCount) || candidate.repeatCount < 1 || candidate.repeatCount > 10000)) {
    showStatus("重复次数需为 1 - 10000 的整数，并包含首次课程");
    return;
  }
  if (existing?.repeatIntervalDays !== null && existing && candidate.color !== existing.color) {
    // Keep recurrence/name/student edits separate from an occurrence-only color change.
    const comparable = (course) => JSON.stringify(toSaveCourseParams({ ...course, color: "", startTime: 0, studentIds: [...course.studentIds].sort() }, null));
    if (comparable(candidate) !== comparable(existing)) {
      showStatus("修改颜色时，请保持其他课程信息不变；其他信息可单独保存");
      return;
    }
    const patch = { color: candidate.color || null };
    if (candidate.startTime !== existing.startTime) patch.start_time = candidate.startTime;
    saveCourseButton.disabled = true;
    try {
      const saved = await persistScopedCourseChange(existing, selectedOccurrenceDate || existing.startDate, patch);
      if (saved) {
        formMode = "view";
        const updated = schedule.find((item) => item.id === selectedCourseId);
        if (updated) showCourseDetails(updated);
      }
    } finally { saveCourseButton.disabled = false; }
    return;
  }
  const conflicts = getSeriesConflicts(candidate, existing?.id);
  if (conflicts.length && !await requestCourseConflictConfirmation(candidate, conflicts)) {
    showStatus("已取消保存，请调整课程时间或学生");
    return;
  }

  saveCourseButton.disabled = true;
  const saved = formMode === "create"
    ? await createCourse(candidate, "课程已创建并实时同步", conflicts.length > 0)
    : await persistCourseUpdate(existing, candidate, "课程信息已保存并实时同步", conflicts.length > 0);
  saveCourseButton.disabled = false;

  if (!saved) return;
  if (formMode === "create") dialog.close();
  else {
    formMode = "view";
    selectedOccurrenceDate = candidate.startDate;
    const updated = schedule.find((item) => item.id === selectedCourseId);
    if (updated) showCourseDetails(updated);
  }
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const username = document.querySelector("#loginUsername").value.trim();
  const password = document.querySelector("#loginPassword").value;
  loginError.textContent = "";

  loginSubmit.disabled = true;
  const lookup = await supabaseClient.rpc("resolve_login_email", { p_username: username });
  const loginEmail = lookup.data;
  const lookupError = lookup.error;
  if (lookupError || !loginEmail) {
    loginSubmit.disabled = false;
    loginError.textContent = "用户名或密码错误";
    return;
  }

  const { error } = await supabaseClient.auth.signInWithPassword({ email: loginEmail, password });
  loginSubmit.disabled = false;
  if (error) {
    loginError.textContent = "用户名或密码错误";
    return;
  }
  loginForm.reset();
}

function bindEvents() {
  document.querySelector("#toggleTouchTimelineEditing").addEventListener("click", () => setTouchTimelineEditing(!touchTimelineEditing));
  document.addEventListener("visibilitychange", () => { if (document.hidden) setTouchTimelineEditing(false); });
  courseForm.addEventListener("input", updateCourseEndDatePreview);
  courseForm.addEventListener("change", updateCourseEndDatePreview);
  document.querySelector("#openCourseHoliday").addEventListener("click", showCourseHoliday);
  document.querySelector("#closeCourseHoliday").addEventListener("click", showAdminHub);
  document.querySelector("#courseHolidayForm").addEventListener("submit", previewCourseHoliday);
  document.querySelector("#courseHolidayForm").addEventListener("input", invalidateHolidayPreview);
  document.querySelector("#holidaySelectAll").addEventListener("change", (event) => {
    document.querySelectorAll('#holidayCourseList input[type="checkbox"]').forEach((input) => { input.checked = event.target.checked; });
    invalidateHolidayPreview();
  });
  document.querySelector("#applyCourseHoliday").addEventListener("click", applyCourseHoliday);
  document.querySelector("#showLessonChallenge").addEventListener("click", () => { challengeState.modeChosen = true; setChallengeMode("lesson"); });
  document.querySelector("#showRegularChallenge").addEventListener("click", () => { challengeState.modeChosen = true; setChallengeMode("level"); });
  document.querySelector("#showMistakeReview").addEventListener("click", () => { challengeState.modeChosen = true; setChallengeMode("review"); });
  document.querySelector("#previousWeek").addEventListener("click", () => shiftSelectedSchedulePeriod(-1));
  document.querySelector("#nextWeek").addEventListener("click", () => shiftSelectedSchedulePeriod(1));
  document.querySelector("#currentWeek").addEventListener("click", openSchedulePeriodOverview);
  scheduleViewSwitcher.addEventListener("click", (event) => {
    const button = event.target.closest("[data-schedule-view]");
    if (button) setScheduleView(button.dataset.scheduleView);
  });
  pageFontSizeInput.addEventListener("input", (event) => setPageFontSize(event.target.value));
  resetPageFontSize.addEventListener("click", () => setPageFontSize(defaultPageFontSize));
  document.querySelector("#closeWeekOverview").addEventListener("click", () => weekOverviewDialog.close());
  document.querySelector("#previousWeekYear").addEventListener("click", () => {
    if (scheduleView === "year") yearPickerStart -= 12;
    else weekOverviewYear -= 1;
    renderSchedulePeriodOverview();
  });
  document.querySelector("#nextWeekYear").addEventListener("click", () => {
    if (scheduleView === "year") yearPickerStart += 12;
    else weekOverviewYear += 1;
    renderSchedulePeriodOverview();
  });
  periodYearJumpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const targetYear = Number.parseInt(periodYearInput.value, 10);
    if (!Number.isInteger(targetYear) || targetYear < 1900 || targetYear > 2200) {
      periodYearInput.reportValidity();
      return;
    }
    if (scheduleView === "year") {
      selectedCalendarDate = new Date(targetYear, 0, 1);
      selectedWeekStart = startOfWeek(selectedCalendarDate);
      renderSchedule();
      weekOverviewDialog.close();
      return;
    }
    weekOverviewYear = targetYear;
    renderSchedulePeriodOverview();
  });
  document.querySelector("#todayButton").addEventListener("click", () => {
    selectedCalendarDate = new Date(scheduleToday);
    selectedWeekStart = new Date(currentWeekStart);
    renderSchedule();
  });
  document.querySelector("#addCourse").addEventListener("click", () => openNewCourse());
  enableTimelineCreation();
  document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
  document.querySelector("#copyCourse").addEventListener("click", copySelectedCourse);
  document.querySelector("#editCourse").addEventListener("click", startEditingCourse);
  document.querySelector("#dialogAttendanceAll").addEventListener("click", markOccurrenceAllPresent);
  document.querySelector("#deleteCourse").addEventListener("click", () => {
    const course = schedule.find((item) => item.id === selectedCourseId);
    if (!course || !canEdit) return;
    const future = window.CourseBatchDelete.describeFuture(course.id, selectedOccurrenceDate || course.startDate);
    // A single moved lesson is still part of its series: it has later lessons too.
    const isRepeating = course.repeatIntervalDays !== null || future.count > 1;
    document.querySelector("#deleteOccurrenceFutureHint").textContent = future.text;
    const deleteText = document.querySelector("#deleteDialogText");
    const deleteName = createElement("strong", "", course.name);
    deleteName.id = "deleteCourseName";
    deleteText.replaceChildren(
      document.createTextNode(isRepeating ? "请选择如何删除“" : "确认删除“"),
      deleteName,
      document.createTextNode(isRepeating ? "”" : "”吗？"),
    );
    document.querySelector("#deleteSeriesOptions").hidden = !isRepeating;
    document.querySelector("#deleteSingleActions").hidden = isRepeating;
    document.querySelector("#cancelSeriesDelete").hidden = !isRepeating;
    document.querySelector("#deleteOccurrenceDate").textContent = formatFullDate(parseISODate(selectedOccurrenceDate || course.startDate));
    deleteDialog.showModal();
  });
  document.querySelector("#cancelEdit").addEventListener("click", cancelCourseForm);
  courseForm.addEventListener("submit", handleCourseSubmit);
  repeatInput.addEventListener("change", () => {
    updateRepeatFields();
    if (!customRepeatField.hidden) repeatDaysInput.focus();
    if (!customWeekdayField.hidden) {
      ensureDefaultRepeatWeekday();
      customWeekdayField.querySelector('input[name="repeatWeekdays"]:checked')?.focus();
    }
    if (repeatStopInput.value === "date") ensureRepeatEndDateValue(readRepeatInterval());
  });
  repeatStopInput.addEventListener("change", () => {
    updateRepeatFields();
    if (!repeatCountField.hidden) repeatCountInput.focus();
    if (!repeatEndDateField.hidden) {
      ensureRepeatEndDateValue(readRepeatInterval());
      repeatEndDateInput.focus();
    }
  });
  dayStartInput.addEventListener("change", () => {
    updateRepeatFields();
    if (repeatStopInput.value === "date") ensureRepeatEndDateValue(readRepeatInterval());
  });
  document.querySelector("#cancelCourseConflict").addEventListener("click", () => settleCourseConflict(false));
  document.querySelector("#confirmCourseConflict").addEventListener("click", () => settleCourseConflict(true));
  courseConflictDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    settleCourseConflict(false);
  });
  dialog.addEventListener("close", () => {
    selectedCourseId = null;
    selectedOccurrenceDate = null;
    formMode = "view";
    dialog.classList.remove("is-editing");
    courseForm.hidden = true;
    dialogDetails.hidden = false;
  });

  document.querySelector("#cancelDelete").addEventListener("click", () => deleteDialog.close());
  document.querySelector("#cancelSeriesDelete").addEventListener("click", () => deleteDialog.close());
  confirmDeleteButton.addEventListener("click", () => deleteSelectedCourse("all"));
  document.querySelector("#deleteOccurrenceOnly").addEventListener("click", () => deleteSelectedCourse("single"));
  document.querySelector("#deleteOccurrenceFuture").addEventListener("click", () => deleteSelectedCourse("future"));
  document.querySelector("#cancelCopyMode").addEventListener("click", clearCopyMode);

  authButton.addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();
    if (error) showStatus("退出失败，请稍后重试");
  });

  document.querySelector("#studentManagerButton").addEventListener("click", showAdminHub);
  document.querySelector("#closeAdminHub").addEventListener("click", showScheduleView);
  document.querySelector("#openStudentManagement").addEventListener("click", showStudentManagement);
  document.querySelector("#openAttendanceManagement").addEventListener("click", showAttendanceManagement);
  document.querySelector("#openPetManagement").addEventListener("click", showPetManagement);
  document.querySelector("#openPetRankingManagement").addEventListener("click", () => showPetLeaderboard("admin"));
  document.querySelector("#openCoinShopManagement").addEventListener("click", showCoinShop);
  document.querySelector("#openChallengeRecords").addEventListener("click", showChallengeRecords);
  document.querySelector("#openQuestionBank").addEventListener("click", showQuestionBank);
  document.querySelector("#openStudentChallenge").addEventListener("click", showStudentChallenge);
  document.querySelector("#challengeCoinShopShortcut").addEventListener("click", showCoinShop);
  document.querySelector("#closeStudentManagement").addEventListener("click", showAdminHub);
  document.querySelector("#closeAttendanceManagement").addEventListener("click", showAdminHub);
  document.querySelector("#closePetManagement").addEventListener("click", showAdminHub);
  document.querySelector("#closePetBattleHistory").addEventListener("click", showPetManagement);
  document.querySelector("#openPetLeaderboard").addEventListener("click", () => showPetLeaderboard(canEdit ? "admin" : "schedule"));
  document.querySelector("#closePetLeaderboard").addEventListener("click", () => {
    if (petLeaderboardReturnView === "admin") showAdminHub();
    else showScheduleView();
  });
  document.querySelector("#closeCoinShop").addEventListener("click", () => {
    if (canEdit) showAdminHub();
    else showStudentChallenge();
  });
  document.querySelector("#refreshCoinShop").addEventListener("click", () => loadCoinShopProducts());
  document.querySelector("#coinShopImageInput").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) updateCoinShopImagePreview(file);
    else clearCoinShopImagePreview();
  });
  document.querySelector("#coinShopForm").addEventListener("submit", addCoinShopProduct);
  document.querySelector("#cancelCoinShopDelete").addEventListener("click", () => document.querySelector("#coinShopDeleteDialog").close());
  document.querySelector("#confirmCoinShopDelete").addEventListener("click", deleteSelectedCoinShopProduct);
  document.querySelector("#coinShopDeleteDialog").addEventListener("close", () => {
    selectedCoinShopProductId = null;
  });
  document.querySelector("#cancelCoinShopPurchase").addEventListener("click", () => document.querySelector("#coinShopPurchaseDialog").close());
  document.querySelector("#confirmCoinShopPurchase").addEventListener("click", purchaseSelectedCoinShopProduct);
  document.querySelector("#coinShopPurchaseDialog").addEventListener("close", () => {
    selectedCoinShopPurchaseId = null;
  });
  document.querySelector("#closeStudentChallenge").addEventListener("click", showScheduleView);
  document.querySelector("#closeChallengeRecords").addEventListener("click", showAdminHub);
  document.querySelector("#refreshChallengeRecords").addEventListener("click", loadAdminChallengeRecords);
  document.querySelector("#closeQuestionBank").addEventListener("click", showAdminHub);
  document.querySelector("#refreshQuestionBank").addEventListener("click", () => loadQuestionBank());
  document.querySelector("#closeQuestionReview").addEventListener("click", showQuestionBank);
  document.querySelector("#cancelQuestionImport").addEventListener("click", () => {
    importedQuestions = [];
    document.querySelector("#questionBankFile").value = "";
    document.querySelector("#importQuestionPreview").disabled = true;
    showQuestionBank();
  });
  document.querySelector("#applyReviewBank").addEventListener("click", () => {
    const bankId = document.querySelector("#questionReviewBank").value;
    if (!bankId) return showStatus("请选择要应用的子题库");
    importedQuestions.forEach((question) => { question.bank_id = bankId; });
    renderImportedQuestionPreview();
  });
  document.querySelector("#createReviewBank").addEventListener("click", async () => {
    const nameInput = document.querySelector("#questionReviewNewBankName");
    const name = nameInput.value.trim();
    if (!name) return showStatus("请输入子题库名称");
    const { data, error } = await supabaseClient.rpc("create_pet_challenge_bank", { p_name: name, p_challenge_type: "mixed" });
    if (error) return showStatus("子题库创建失败，请重试");
    const bankId = Array.isArray(data) ? data[0] : data;
    await loadQuestionBank({ quiet: true });
    importedQuestions.forEach((question) => { if (!question.bank_id) question.bank_id = bankId; });
    nameInput.value = ""; renderImportedQuestionPreview(); showStatus(`已创建子题库“${name}”并应用`);
  });
  document.querySelector("#questionBankCreateForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const nameInput = document.querySelector("#newQuestionBankName");
    const name = nameInput.value.trim();
    if (!name) return;
    const { error } = await supabaseClient.rpc("create_pet_challenge_bank", { p_name: name, p_challenge_type: "mixed" });
    if (error) { showStatus("子题库创建失败，请检查名称是否重复"); return; }
    nameInput.value = ""; await loadQuestionBank({ quiet: true }); showStatus(`子题库“${name}”已创建`);
  });
  ["#questionTypeFilter", "#questionBankFilter", "#questionSearchInput"].forEach((selector) => {
    document.querySelector(selector).addEventListener("input", renderQuestionBank);
    document.querySelector(selector).addEventListener("change", renderQuestionBank);
  });
  document.querySelector("#questionBankFile").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    document.querySelector("#importQuestionPreview").disabled = !file;
    document.querySelector("#questionImportStatus").textContent = file ? `${file.name} · 准备识别` : "等待选择 Word、PDF 或图片文件";
  });
  document.querySelector("#importQuestionPreview").addEventListener("click", previewQuestionDocument);
  document.querySelector("#saveImportedQuestions").addEventListener("click", saveImportedQuestions);
  document.querySelector("#showChoiceChallenge").addEventListener("click", () => setChallengeType("choice"));
  document.querySelector("#showWordChallenge").addEventListener("click", () => setChallengeType("word"));
  document.querySelector("#showListenChallenge").addEventListener("click", () => setChallengeType("listen"));
  ["#challengeSpeakPrompt", "#challengeSpeakAnswer", "#challengeListenButton"].forEach((id) => {
    document.querySelector(id).addEventListener("click", (event) => {
      event.currentTarget.classList.remove("needs-tap");
      void playChallengeWord(event.currentTarget.dataset.word);
    });
  });
  document.querySelector("#showPetRanking").addEventListener("click", () => setLeaderboardTab("pet"));
  document.querySelector("#showWeeklyAnswerRanking").addEventListener("click", () => setLeaderboardTab("weekly"));
  document.querySelector("#challengeProgressForm").addEventListener("submit", (event) => { event.preventDefault(); void saveChallengeProgress(false); });
  document.querySelector("#clearChallengeProgress").addEventListener("click", () => {
    if (window.confirm("清除后这个学生只能整级闯关，确定清除？")) void saveChallengeProgress(true);
  });
  document.querySelector("#cancelChallengeProgress").addEventListener("click", () => document.querySelector("#challengeProgressDialog").close());
  document.querySelector("#studentChallengeBank").addEventListener("change", (event) => {
    challengeState.bankId = event.target.value;
  });
  document.querySelector("#startChallengeSession").addEventListener("click", startChallengeSession);
  document.querySelector("#nextChallengeQuestion").addEventListener("click", loadNextChallengeQuestion);
  document.querySelector("#finishChallengeSession").addEventListener("click", () => {
    challengeState.sessionId = null;
    document.querySelector("#challengeQuestionCard").hidden = true;
    document.querySelector("#challengeStartPanel").hidden = false;
    document.querySelector("#challengeWeekBoard").hidden = false;
    loadChallengeSummary(); loadAvailableChallengeBanks(); loadChallengeWeekBoard("challenge");
  });
  document.querySelector("#wordChallengeForm").addEventListener("submit", (event) => {
    event.preventDefault();
    submitChallengeAnswer(document.querySelector("#wordChallengeAnswer").value);
  });
  visitorPet.addEventListener("click", showPetDetail);
  document.querySelector("#closePetDetail").addEventListener("click", () => {
    if (petDetailReturnView === "admin") showAdminHub();
    else showScheduleView();
  });
  document.querySelector("#petNameForm").addEventListener("submit", saveCurrentPetName);
  document.querySelector("#petCheckinButton").addEventListener("click", checkInCurrentPet);
  document.querySelector("#matchPetBattle").addEventListener("click", matchCurrentPetBattle);
  document.querySelector("#studentSortMode").addEventListener("change", (event) => {
    setStudentSortMode(event.target.value);
    window.localStorage.setItem("student-sort-mode", studentSortMode);
  });
  document.querySelector("#studentSearchInput").addEventListener("input", renderStudentList);
  document.querySelector("#petSortMode").addEventListener("change", (event) => {
    setPetSortMode(event.target.value);
    window.localStorage.setItem("pet-sort-mode", petSortMode);
  });
  document.querySelector("#markAllPresent").addEventListener("click", () => markAllStudentsPresent());
  document.querySelector("#attendanceDatePicker").addEventListener("change", (event) => selectAttendanceDate(event.target.value));
  document.querySelector("#showTodayAttendance").addEventListener("click", () => selectAttendanceDate(toISODate(getScheduleToday())));
  document.querySelector("#refreshAttendanceHistory").addEventListener("click", () => Promise.all([loadAttendance(), loadAttendanceHistory()]));
  document.querySelector("#studentUsernameInput").addEventListener("input", updateStudentPasswordPreview);
  document.querySelector("#studentUsernameInput").addEventListener("focus", () => loadVendorScript("pinyin").catch(() => {}), { once: true });
  studentForm.addEventListener("submit", handleStudentSubmit);
  document.querySelector("#cancelDeleteStudent").addEventListener("click", () => deleteStudentDialog.close());
  confirmDeleteStudentButton.addEventListener("click", deleteSelectedStudent);
  deleteStudentDialog.addEventListener("close", () => {
    selectedStudentId = null;
  });
  loginForm.addEventListener("submit", handleLoginSubmit);
}

async function initializeApp() {
  populateDurationOptions();
  setPageFontSize(window.localStorage.getItem(pageFontSizeStorageKey) ?? defaultPageFontSize, { persist: false });
  const savedStudentSortMode = window.localStorage.getItem("student-sort-mode");
  studentSortMode = studentSortModes.has(savedStudentSortMode) ? savedStudentSortMode : "manual";
  petSortMode = ["level", "surname"].includes(window.localStorage.getItem("pet-sort-mode"))
    ? window.localStorage.getItem("pet-sort-mode")
    : "manual";
  document.querySelector("#studentSortMode").value = studentSortMode;
  document.querySelector("#studentDragHint").hidden = studentSortMode !== "manual";
  document.querySelector("#petSortMode").value = petSortMode;
  document.querySelector("#petDragHint").hidden = petSortMode !== "manual";
  startDateAutoRefresh();
  bindEvents();
  bindStudentTabbar();
  renderSchedule();
  if (window.lucide) window.lucide.createIcons();

  const { data: { session }, error } = await supabaseClient.auth.getSession();
  if (error) loginError.textContent = "登录状态读取失败，请刷新页面重试";
  await applySession(session);

  supabaseClient.auth.onAuthStateChange((_event, nextSession) => {
    // Token refreshes and tab re-focus re-announce the same account; rebuilding the whole
    // page for those made every return to the app slow. Only a different account re-initializes.
    if ((nextSession?.user?.id || null) === appliedSessionUserId) return;
    window.setTimeout(() => applySession(nextSession), 0);
  });
  let hiddenSince = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hiddenSince = Date.now(); return; }
    if (!currentUser || !hiddenSince || Date.now() - hiddenSince < 60 * 1000) return;
    hiddenSince = 0;
    void loadSchedule({ quiet: true });
    if (canEdit) { void loadStudents(); refreshScheduleAttendance(); }
  });
}

initializeApp().catch(() => {
  setSyncState("offline", "初始化失败");
  showStatus("页面初始化失败，请刷新后重试");
});
