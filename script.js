const COMPLETION_HISTORY_KEY = "completionHistory";
const LEGACY_HISTORY_KEY = "choreTaskCompletionHistory";
const CURRENT_ASSIGNMENTS_KEY = "currentAssignments";
const ASSIGNEE_NAMES_KEY = "choreTaskAssigneeNames";
const HANDICAP_KEY = "choreTaskTodayHandicapSettings";
const SHARED_STATE_SCHEMA_VERSION = 1;

const ICON_PATHS = {
  hero: "./assets/icons/kajimate-hero.png",
  complete: "./assets/icons/icon-complete.png",
  undo: "./assets/icons/icon-undo.png",
  add: "./assets/icons/icon-add.png",
  reroll: "./assets/icons/icon-reroll.png",
  teamComplete: "./assets/icons/icon-team-complete.png",
  resetHistory: "./assets/icons/icon-reset-history.png",
  handicapNone: "./assets/icons/icon-handicap-none.png",
};

const BUTTON_ICONS = ICON_PATHS;

const pointsByLevel = {
  "★": 1,
  "★★": 2,
  "★★★": 3,
  "★★★★": 4,
};

const cooldownByLevel = {
  "★": 1,
  "★★": 2,
  "★★★": 4,
  "★★★★": 30,
};

const JAPAN_HOLIDAYS = {
  "2026-01-01": "元日",
  "2026-01-12": "成人の日",
  "2026-02-11": "建国記念の日",
  "2026-02-23": "天皇誕生日",
  "2026-03-20": "春分の日",
  "2026-04-29": "昭和の日",
  "2026-05-03": "憲法記念日",
  "2026-05-04": "みどりの日",
  "2026-05-05": "こどもの日",
  "2026-05-06": "休日",
  "2026-07-20": "海の日",
  "2026-08-11": "山の日",
  "2026-09-21": "敬老の日",
  "2026-09-22": "休日",
  "2026-09-23": "秋分の日",
  "2026-10-12": "スポーツの日",
  "2026-11-03": "文化の日",
  "2026-11-23": "勤労感謝の日",
  "2027-01-01": "元日",
  "2027-01-11": "成人の日",
  "2027-02-11": "建国記念の日",
  "2027-02-23": "天皇誕生日",
  "2027-03-21": "春分の日",
  "2027-03-22": "休日",
  "2027-04-29": "昭和の日",
  "2027-05-03": "憲法記念日",
  "2027-05-04": "みどりの日",
  "2027-05-05": "こどもの日",
  "2027-07-19": "海の日",
  "2027-08-11": "山の日",
  "2027-09-20": "敬老の日",
  "2027-09-23": "秋分の日",
  "2027-10-11": "スポーツの日",
  "2027-11-03": "文化の日",
  "2027-11-23": "勤労感謝の日",
};

const defaultAssigneeNames = {
  A: "担当者A",
  B: "担当者B",
};

const handicapOptions = {
  none: "ハンデなし",
  easy: "★ 初級を優先",
  medium: "★★ 中級を優先",
  hard: "★★★ 上級を優先",
};

const handicapMultiplier = {
  none: { "★": 1, "★★": 1, "★★★": 1, "★★★★": 1 },
  easy: { "★": 2, "★★": 1, "★★★": 0.6, "★★★★": 0.3 },
  medium: { "★": 0.9, "★★": 2, "★★★": 0.9, "★★★★": 0.5 },
  hard: { "★": 0.6, "★★": 1, "★★★": 2, "★★★★": 0.8 },
};

const tasks = [
  { id: "wipe_table", name: "テーブルを拭く", level: "★", label: "初級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "collect_trash", name: "ゴミをまとめる", level: "★", label: "初級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "set_trash_bag", name: "ゴミ袋をセットする", level: "★", label: "初級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "pick_floor_trash", name: "床の目立つゴミを拾う", level: "★", label: "初級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "sort_shoes", name: "玄関の靴をそろえる", level: "★", label: "初級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "arrange_cushions", name: "クッション・椅子を整える", level: "★", label: "初級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "sort_mail", name: "郵便物やチラシを仕分ける", level: "★", label: "初級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "dust_small_area", name: "ハンディワイパーでホコリを取る", level: "★", label: "初級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "vacuum", name: "掃除機をかける", level: "★★", label: "中級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "wash_dishes", name: "食器を洗う", level: "★★", label: "中級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "put_away_dishes", name: "食器をしまう", level: "★★", label: "中級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "cook", name: "料理をする", level: "★★", label: "中級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "cook_side_dish", name: "簡単な副菜を作る", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "cook_rice", name: "ご飯を炊く", level: "★★", label: "中級", frequency: "daily", weight: 5, cooldownDays: 1 },
  { id: "start_laundry", name: "洗濯機を回す", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "hang_laundry", name: "洗濯物を干す", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "fold_laundry", name: "洗濯物をたたむ", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "put_away_laundry", name: "洗濯物をしまう", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "make_shopping_list", name: "買い物リストを作る", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "take_out_trash", name: "ゴミ出しをする", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "pet_grooming", name: "ペットの毛づくろい", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "tidy_room", name: "部屋全体の片付けをする", level: "★★★", label: "上級", frequency: "regular", weight: 3, cooldownDays: 4 },
  { id: "sort_unneeded_items", name: "不用品を仕分ける", level: "★★★", label: "上級", frequency: "occasional", weight: 1, cooldownDays: 4 },
  { id: "clean_bathroom", name: "お風呂掃除をする", level: "★★", label: "中級", frequency: "regular", weight: 3, cooldownDays: 2 },
  { id: "clean_toilet", name: "トイレ掃除をする", level: "★★★", label: "上級", frequency: "regular", weight: 3, cooldownDays: 4 },
  { id: "clean_washstand", name: "洗面台を掃除する", level: "★★★", label: "上級", frequency: "regular", weight: 3, cooldownDays: 4 },
  { id: "clean_sink", name: "キッチンのシンクを掃除する", level: "★★★", label: "上級", frequency: "daily", weight: 5, cooldownDays: 4 },
  { id: "clean_stove", name: "コンロ周りを掃除する", level: "★★★", label: "上級", frequency: "regular", weight: 3, cooldownDays: 4 },
  { id: "clean_drain", name: "排水口を掃除する", level: "★★★", label: "上級", frequency: "regular", weight: 3, cooldownDays: 4 },
  { id: "organize_fridge", name: "冷蔵庫の中を整理する", level: "★★★", label: "上級", frequency: "occasional", weight: 1, cooldownDays: 4 },
  { id: "change_sheets", name: "シーツ・枕カバーを交換する", level: "★★★", label: "上級", frequency: "regular", weight: 3, cooldownDays: 5 },
  { id: "organize_storage", name: "収納スペースを整理する", level: "★★★★", label: "最上級", frequency: "monthly", weight: 1, cooldownDays: 30 },
  { id: "clean_windows", name: "窓・サッシを掃除する", level: "★★★★", label: "最上級", frequency: "monthly", weight: 1, cooldownDays: 30 },
  { id: "clean_balcony", name: "ベランダを掃除する", level: "★★★★", label: "最上級", frequency: "monthly", weight: 1, cooldownDays: 30 },
];

const nameAInput = document.getElementById("name-a");
const nameBInput = document.getElementById("name-b");
const difficultySelect = document.getElementById("difficulty");
const teamAvailabilityNote = document.getElementById("team-availability-note");
const countASelect = document.getElementById("count-a");
const countBSelect = document.getElementById("count-b");
const countALabel = document.getElementById("count-a-label");
const countBLabel = document.getElementById("count-b-label");
const drawButton = document.getElementById("draw-button");
const redrawButton = document.getElementById("redraw-button");
const resetHistoryButton = document.getElementById("reset-history-button");
const errorMessage = document.getElementById("error-message");
const resultA = document.getElementById("result-a");
const resultB = document.getElementById("result-b");
const resultTeam = document.getElementById("result-team");
const teamCard = document.getElementById("team-card");
const summaryTeam = document.getElementById("summary-team");
const headingA = document.getElementById("heading-a");
const headingB = document.getElementById("heading-b");
const summaryA = document.getElementById("summary-a");
const summaryB = document.getElementById("summary-b");
const historyList = document.getElementById("history-list");
const teamMessage = document.getElementById("team-message");
const teamTotalPoints = document.getElementById("team-total-points");
const teamTaskCount = document.getElementById("team-task-count");
const levelCountEasy = document.getElementById("level-count-easy");
const levelCountMedium = document.getElementById("level-count-medium");
const levelCountHard = document.getElementById("level-count-hard");
const levelCountSuper = document.getElementById("level-count-super");
const dailyPointsList = document.getElementById("daily-points-list");
const lastDoneList = document.getElementById("last-done-list");
const handicapButtons = document.querySelectorAll(".handicap-button");
const customAssigneeSelect = document.getElementById("custom-assignee");
const customTaskNameInput = document.getElementById("custom-task-name");
const customTaskLevelSelect = document.getElementById("custom-task-level");
const customTaskAddButton = document.getElementById("custom-task-add-button");
const customTaskError = document.getElementById("custom-task-error");

let assigneeNames = loadAssigneeNames();
let todayHandicapSettings = loadTodayHandicapSettings();
let completionHistory = loadCompletionHistory();
let currentAssignments = loadCurrentAssignments();
let isApplyingRemoteState = false;
let previousSignature = "";

function loadAssigneeNames() {
  try {
    const savedNames = localStorage.getItem(ASSIGNEE_NAMES_KEY);
    return { ...defaultAssigneeNames, ...(savedNames ? JSON.parse(savedNames) : {}) };
  } catch (error) {
    return { ...defaultAssigneeNames };
  }
}

function saveAssigneeNames() {
  localStorage.setItem(ASSIGNEE_NAMES_KEY, JSON.stringify(assigneeNames));
  notifyKajiMateStateChanged("assigneeNames");
}

function getAssigneeName(assigneeId) {
  if (assigneeId === "TEAM") return "協力タスク";
  const savedName = assigneeNames[assigneeId]?.trim();
  return savedName || defaultAssigneeNames[assigneeId];
}

function loadTodayHandicapSettings() {
  const defaults = { date: getLocalDateKey(), A: "none", B: "none" };

  try {
    const savedSettings = localStorage.getItem(HANDICAP_KEY);
    if (!savedSettings) return defaults;
    const parsedSettings = JSON.parse(savedSettings);
    return parsedSettings.date === getLocalDateKey() ? { ...defaults, ...parsedSettings } : defaults;
  } catch (error) {
    return defaults;
  }
}

function saveTodayHandicapSettings() {
  todayHandicapSettings.date = getLocalDateKey();
  localStorage.setItem(HANDICAP_KEY, JSON.stringify(todayHandicapSettings));
  notifyKajiMateStateChanged("handicapSettings");
}

function getHandicapMultiplier(handicapType, level) {
  return handicapMultiplier[handicapType]?.[level] ?? 1;
}

function getAdjustedTaskWeight(task, assigneeId) {
  const handicapType = todayHandicapSettings[assigneeId] || "none";
  return Math.max(0.1, task.weight * getHandicapMultiplier(handicapType, task.level));
}

function loadCompletionHistory() {
  try {
    const primaryHistory = localStorage.getItem(COMPLETION_HISTORY_KEY);
    const legacyHistory = localStorage.getItem(LEGACY_HISTORY_KEY);
    const history = primaryHistory ? JSON.parse(primaryHistory) : legacyHistory ? JSON.parse(legacyHistory) : [];
    return history.map((record) => normalizeHistoryRecord(record)).filter((record) => record.completedDate || record.completedAt);
  } catch (error) {
    return [];
  }
}

function normalizeHistoryRecord(record) {
  const assigneeId = record.assigneeId || record.assignee || "A";
  const completedDate = getDateKeyFromRecord(record);
  return {
    ...record,
    assigneeId,
    completedDate,
    assigneeName: record.assigneeName || getAssigneeName(assigneeId),
    points: record.points || pointsByLevel[record.level] || 0,
  };
}

function saveCompletionHistory(history = completionHistory) {
  completionHistory = history;
  localStorage.setItem(COMPLETION_HISTORY_KEY, JSON.stringify(completionHistory));
  localStorage.setItem(LEGACY_HISTORY_KEY, JSON.stringify(completionHistory));
  notifyKajiMateStateChanged("completionHistory");
}

function createEmptyAssignments() {
  return {
    generatedAt: null,
    assignments: { A: [], B: [], team: [] },
  };
}

function loadCurrentAssignments() {
  try {
    const savedAssignments = localStorage.getItem(CURRENT_ASSIGNMENTS_KEY);
    if (!savedAssignments) return createEmptyAssignments();
    const parsed = JSON.parse(savedAssignments);
    const assignments = parsed.assignments || {};
    return {
      generatedAt: parsed.generatedAt || null,
      assignments: {
        A: (assignments.A || []).map((item) => normalizeAssignment(item, "A")),
        B: (assignments.B || []).map((item) => normalizeAssignment(item, "B")),
        team: (assignments.team || []).map((item) => normalizeAssignment(item, "TEAM")),
      },
    };
  } catch (error) {
    return createEmptyAssignments();
  }
}

function saveCurrentAssignments(assignments = currentAssignments) {
  localStorage.setItem(CURRENT_ASSIGNMENTS_KEY, JSON.stringify(assignments));
  notifyKajiMateStateChanged("currentAssignments");
}

function getTaskDefinitionById(taskId) {
  return tasks.find((task) => task.id === taskId);
}

function normalizeAssignmentTaskDefinition(assignment) {
  if (assignment.isCustom) return { ...assignment };
  const definition = getTaskDefinitionById(assignment.taskId || assignment.id);
  if (!definition) return { ...assignment };
  return {
    ...assignment,
    taskId: definition.id,
    taskName: definition.name,
    level: definition.level,
    label: definition.label,
    points: pointsByLevel[definition.level] || assignment.points || 0,
    frequency: definition.frequency,
    weight: definition.weight,
    cooldownDays: definition.cooldownDays,
  };
}

function normalizeAssignment(item, fallbackAssigneeId) {
  const normalized = normalizeAssignmentTaskDefinition(item);
  const assigneeId = normalized.assigneeId || fallbackAssigneeId;
  const level = normalized.level || "★";
  return {
    assignmentId: normalized.assignmentId || createAssignmentId(assigneeId, normalized.taskId || "task", new Date()),
    taskId: normalized.taskId,
    taskName: normalized.taskName || "タスク",
    level,
    label: normalized.label || "初級",
    assigneeId,
    assigneeName: assigneeId === "TEAM" ? "協力タスク" : normalized.assigneeName || getAssigneeName(assigneeId),
    completed: Boolean(normalized.completed),
    completedAt: normalized.completedAt || null,
    points: normalized.points || pointsByLevel[level] || 0,
    isCustom: Boolean(normalized.isCustom),
    frequency: normalized.frequency,
    weight: normalized.weight,
    cooldownDays: normalized.cooldownDays,
  };
}

function createAssignmentId(assigneeId, taskId, date = new Date()) {
  const stamp = date.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  return assigneeId + "_" + taskId + "_" + stamp + "_" + Math.random().toString(36).slice(2, 7);
}

function buildAssignment(task, assigneeId, generatedAt) {
  return {
    assignmentId: createAssignmentId(assigneeId, task.id, generatedAt),
    taskId: task.id,
    taskName: task.name,
    level: task.level,
    label: task.label,
    assigneeId,
    assigneeName: getAssigneeName(assigneeId),
    completed: false,
    completedAt: null,
    points: pointsByLevel[task.level] || 0,
  };
}

function isTeamTask(task) {
  return task.level === "★★★★";
}

function formatLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function getLocalDateKey(date = new Date()) {
  return formatLocalDateKey(date);
}

function isWeekend(date = new Date()) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function isJapanHoliday(date = new Date()) {
  const key = formatLocalDateKey(date);
  return Object.prototype.hasOwnProperty.call(JAPAN_HOLIDAYS, key);
}

function getJapanHolidayName(date = new Date()) {
  const key = formatLocalDateKey(date);
  return JAPAN_HOLIDAYS[key] || "";
}

function isTeamTaskAvailableDay(date = new Date()) {
  return isWeekend(date) || isJapanHoliday(date);
}

function getTeamAvailabilityMessage(date = new Date()) {
  const holidayName = getJapanHolidayName(date);
  if (holidayName) return "今日は祝日のため、協力タスクを抽選できます：" + holidayName;
  if (isWeekend(date)) return "今日は週末のため、協力タスクを抽選できます。";
  return "今日は平日のため、★★★★協力タスクは抽選されません。";
}

function getDateFromKey(dateKey) {
  return new Date(dateKey + "T00:00:00");
}

function getDateKeyFromRecord(record) {
  if (record.completedAt) return getLocalDateKey(new Date(record.completedAt));
  if (record.completedDate) return record.completedDate;
  return "";
}

function formatLocalDateTime(isoString) {
  const date = new Date(isoString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");
  return year + "/" + month + "/" + day + " " + hour + ":" + minute;
}

function formatRecordDateTime(record) {
  if (record.completedAt) return formatLocalDateTime(record.completedAt);
  return getDateKeyFromRecord(record).replace(/-/g, "/");
}

function formatShortDate(dateKey) {
  const date = getDateFromKey(dateKey);
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  return (date.getMonth() + 1) + "/" + date.getDate() + "（" + weekdays[date.getDay()] + "）";
}

function daysSinceCompleted(completedDate) {
  const today = getDateFromKey(getLocalDateKey());
  const completed = getDateFromKey(completedDate);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.floor((today - completed) / msPerDay);
}

function getLast7DateKeys() {
  const today = getDateFromKey(getLocalDateKey());
  const dateKeys = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    dateKeys.push(getLocalDateKey(date));
  }
  return dateKeys;
}

function getFilteredTasks(level) {
  return level === "all" ? [...tasks] : tasks.filter((task) => task.level === level);
}

function getPersonalTaskPool(level) {
  return getFilteredTasks(level).filter((task) => !isTeamTask(task));
}

function getTeamTaskPool(level, date = new Date()) {
  if (level !== "all" && level !== "★★★★") return [];
  if (!isTeamTaskAvailableDay(date)) return [];
  return getFilteredTasks(level).filter((task) => isTeamTask(task));
}

function isTaskUnavailable(task) {
  const records = completionHistory.filter((record) => record.taskId === task.id);
  return records.some((record) => {
    if (!record.completedDate) return false;
    if (record.completedDate === getLocalDateKey()) return true;
    return daysSinceCompleted(record.completedDate) < (task.cooldownDays || cooldownByLevel[task.level] || 1);
  });
}

function getDrawableTasks(level) {
  return getFilteredTasks(level).filter((task) => !isTaskUnavailable(task));
}

function getLastCompletedRecordByAssignee(assigneeId) {
  return completionHistory
    .filter((record) => record.assigneeId === assigneeId)
    .sort((a, b) => new Date(b.completedAt || b.completedDate) - new Date(a.completedAt || a.completedDate))[0];
}

function isHeavyLevel(level) {
  return level === "★★★";
}

function shouldAvoidHeavyTask(assigneeId) {
  const latestRecord = getLastCompletedRecordByAssignee(assigneeId);
  return isHeavyLevel(latestRecord?.level);
}

function getSelectablePoolForAssignee(sourceTasks, count, assigneeId) {
  if (!shouldAvoidHeavyTask(assigneeId)) return sourceTasks;
  const lighterTasks = sourceTasks.filter((task) => !isHeavyLevel(task.level));
  return lighterTasks.length >= count ? lighterTasks : sourceTasks;
}

function weightedRandomSelect(sourceTasks, count, assigneeId) {
  const pool = [...getSelectablePoolForAssignee(sourceTasks, count, assigneeId)];
  const selected = [];
  while (selected.length < count && pool.length > 0) {
    const totalWeight = pool.reduce((sum, task) => sum + getAdjustedTaskWeight(task, assigneeId), 0);
    let randomValue = Math.random() * totalWeight;
    let pickedIndex = 0;
    for (let index = 0; index < pool.length; index += 1) {
      randomValue -= getAdjustedTaskWeight(pool[index], assigneeId);
      if (randomValue <= 0) {
        pickedIndex = index;
        break;
      }
    }
    selected.push(pool[pickedIndex]);
    pool.splice(pickedIndex, 1);
  }
  return selected;
}

function pickTeamTask(sourceTasks) {
  if (sourceTasks.length === 0) return [];
  const index = Math.floor(Math.random() * sourceTasks.length);
  return [sourceTasks[index]];
}

function createAssignment(personalTasks, teamTasks, countA, countB) {
  let personA = weightedRandomSelect(personalTasks, countA, "A");
  let remainingTasks = personalTasks.filter((task) => !personA.some((selected) => selected.id === task.id));
  let personB = weightedRandomSelect(remainingTasks, countB, "B");
  let team = pickTeamTask(teamTasks);
  let signature = [...personA, ...personB, ...team].map((task) => task.id).join("|");

  for (let attempt = 0; attempt < 6 && signature === previousSignature; attempt += 1) {
    personA = weightedRandomSelect(personalTasks, countA, "A");
    remainingTasks = personalTasks.filter((task) => !personA.some((selected) => selected.id === task.id));
    personB = weightedRandomSelect(remainingTasks, countB, "B");
    team = pickTeamTask(teamTasks);
    signature = [...personA, ...personB, ...team].map((task) => task.id).join("|");
  }

  previousSignature = signature;
  return { personA, personB, team };
}

function hasIncompleteAssignments(assignments = currentAssignments) {
  return ["A", "B", "team"].some((assigneeId) => (assignments.assignments[assigneeId] || []).some((item) => !item.completed));
}

function getDifficultyClass(task) {
  if (task.label === "初級") return "difficulty-beginner";
  if (task.label === "中級") return "difficulty-middle";
  if (task.label === "最上級") return "difficulty-super";
  return "difficulty-advanced";
}

function getFrequencyLabel(task) {
  if (task.frequency === "daily") return "毎日";
  if (task.frequency === "regular") return "定期";
  if (task.frequency === "monthly") return "月1";
  return "時々";
}

function getHandicapLabel(assigneeId) {
  const type = todayHandicapSettings[assigneeId] || "none";
  return handicapOptions[type] || handicapOptions.none;
}

function getTaskById(taskId) {
  return getTaskDefinitionById(taskId);
}

function calculateDailyTeamPoints(history) {
  return history.reduce((dailyPoints, rawRecord) => {
    const record = normalizeHistoryRecord(rawRecord);
    if (!record.completedDate) return dailyPoints;
    if (!dailyPoints[record.completedDate]) {
      dailyPoints[record.completedDate] = {
        date: record.completedDate,
        points: 0,
        count: 0,
        levels: { "★": 0, "★★": 0, "★★★": 0, "★★★★": 0 },
      };
    }
    dailyPoints[record.completedDate].points += record.points || pointsByLevel[record.level] || 0;
    dailyPoints[record.completedDate].count += 1;
    if (dailyPoints[record.completedDate].levels[record.level] !== undefined) {
      dailyPoints[record.completedDate].levels[record.level] += 1;
    }
    return dailyPoints;
  }, {});
}

function calculateLast7DaysTeamPoints(history) {
  const dailyPoints = calculateDailyTeamPoints(history);
  return getLast7DateKeys().reduce((summary, dateKey) => {
    const day = dailyPoints[dateKey] || { points: 0, count: 0, levels: { "★": 0, "★★": 0, "★★★": 0, "★★★★": 0 } };
    summary.totalPoints += day.points;
    summary.completedCount += day.count;
    Object.keys(summary.levelCounts).forEach((level) => {
      summary.levelCounts[level] += day.levels[level] || 0;
    });
    return summary;
  }, { totalPoints: 0, completedCount: 0, levelCounts: { "★": 0, "★★": 0, "★★★": 0, "★★★★": 0 } });
}

function getTeamMessage(weeklyTotalPoints) {
  if (weeklyTotalPoints >= 30) return "今週はかなり進んでいます。無理せず維持しましょう。";
  if (weeklyTotalPoints >= 15) return "いいペースで家事が進んでいます。";
  if (weeklyTotalPoints > 0) return "今日も2人で家事を進めています。";
  return "できるところから少しずつ進めましょう。";
}

function renderTeamWeeklyPoints() {
  const summary = calculateLast7DaysTeamPoints(completionHistory);
  teamTotalPoints.textContent = summary.totalPoints + "点";
  teamTaskCount.textContent = "完了：" + summary.completedCount + "件";
  levelCountEasy.textContent = "★：" + summary.levelCounts["★"] + "件";
  levelCountMedium.textContent = "★★：" + summary.levelCounts["★★"] + "件";
  levelCountHard.textContent = "★★★：" + summary.levelCounts["★★★"] + "件";
  if (levelCountSuper) levelCountSuper.textContent = "★★★★：" + summary.levelCounts["★★★★"] + "件";
  teamMessage.textContent = getTeamMessage(summary.totalPoints);
}

function renderDailyTeamPoints() {
  const dailyPoints = calculateDailyTeamPoints(completionHistory);
  dailyPointsList.innerHTML = "";
  getLast7DateKeys().forEach((dateKey) => {
    const day = dailyPoints[dateKey] || { points: 0, count: 0 };
    const row = document.createElement("div");
    row.className = "daily-point-row";
    const date = document.createElement("span");
    date.className = "daily-date";
    date.textContent = formatShortDate(dateKey);
    const points = document.createElement("strong");
    points.className = "daily-points";
    points.textContent = day.points + "点";
    const count = document.createElement("span");
    count.className = "daily-count";
    count.textContent = day.count + "件完了";
    row.append(date, points, count);
    dailyPointsList.appendChild(row);
  });
}

function getLatestRecordForTask(taskId) {
  return completionHistory
    .filter((record) => record.taskId === taskId)
    .sort((a, b) => new Date(b.completedAt || b.completedDate) - new Date(a.completedAt || a.completedDate))[0];
}

function renderLastDoneDates() {
  lastDoneList.innerHTML = "";
  tasks.forEach((task) => {
    const latestRecord = getLatestRecordForTask(task.id);
    const row = document.createElement("div");
    row.className = "last-done-row";
    const name = document.createElement("span");
    name.className = "last-task-name";
    name.textContent = task.name;
    const difficulty = document.createElement("span");
    difficulty.className = "difficulty-badge " + getDifficultyClass(task);
    difficulty.textContent = task.level + " " + task.label;
    const date = document.createElement("span");
    date.className = "last-date";
    if (!latestRecord) {
      date.textContent = "最後に実施：まだ実施なし / 次回抽選対象：抽選対象";
    } else {
      const elapsedDays = daysSinceCompleted(latestRecord.completedDate);
      const remainingDays = Math.max(0, (task.cooldownDays || cooldownByLevel[task.level] || 1) - elapsedDays);
      date.textContent = "最後に実施：" + elapsedDays + "日前 / 次回抽選対象：" + (remainingDays > 0 ? "あと" + remainingDays + "日" : "抽選対象");
    }
    const type = document.createElement("span");
    type.className = isTeamTask(task) ? "task-type-badge team-type" : "task-type-badge";
    type.textContent = isTeamTask(task) ? "種別：協力タスク" : "種別：個人タスク";
    row.append(name, difficulty, date, type);
    lastDoneList.appendChild(row);
  });
}

function renderTeamAvailabilityNote() {
  if (!teamAvailabilityNote) return;
  teamAvailabilityNote.textContent = getTeamAvailabilityMessage();
}

function renderTeamStats() {
  renderTeamWeeklyPoints();
  renderDailyTeamPoints();
  renderLastDoneDates();
}

function renderAssignmentList(listElement, assignmentList, options = {}) {
  const isTeamList = Boolean(options.isTeamList);
  listElement.innerHTML = "";
  if (assignmentList.length === 0) {
    listElement.innerHTML = '<li class="empty-state">ボタンを押すと、ここにタスクが表示されます。</li>';
    return;
  }
  assignmentList.forEach((assignment) => {
    const task = getTaskById(assignment.taskId) || assignment;
    const item = document.createElement("li");
    item.className = isTeamList ? "task-item team-task-item" : "task-item";
    if (assignment.isCustom) item.classList.add("custom-task-item");

    const taskMain = document.createElement("div");
    taskMain.className = "task-main task-info";

    const taskName = document.createElement("span");
    taskName.className = "task-name";
    taskName.textContent = assignment.taskName;

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const difficulty = document.createElement("span");
    difficulty.className = "difficulty-badge " + getDifficultyClass(assignment);
    difficulty.textContent = assignment.level + " " + assignment.label;

    const frequency = document.createElement("span");
    frequency.className = "frequency-badge";
    if (assignment.isCustom) {
      frequency.textContent = "個別タスク";
    } else {
      frequency.textContent = isTeamList ? getFrequencyLabel(task) + " / 協力タスク" : getFrequencyLabel(task) + " / 重み" + getAdjustedTaskWeight(task, assignment.assigneeId).toFixed(1).replace(".0", "");
    }

    const pointBadge = document.createElement("span");
    pointBadge.className = "point-badge";
    pointBadge.textContent = (pointsByLevel[assignment.level] || 0) + "点";
    meta.append(difficulty, frequency, pointBadge);

    if (!isTeamList && !assignment.isCustom && todayHandicapSettings[assignment.assigneeId] !== "none") {
      const handicap = document.createElement("span");
      handicap.className = "handicap-badge";
      handicap.textContent = getHandicapLabel(assignment.assigneeId);
      meta.appendChild(handicap);
    }

    taskMain.append(taskName, meta);

    if (isTeamList) {
      const description = document.createElement("p");
      description.className = "team-task-description";
      description.textContent = "AとBで一緒に取り組むタスクです。";
      taskMain.appendChild(description);
    }

    if (assignment.completed) {
      const statusRow = document.createElement("div");
      statusRow.className = "task-status-row";
      const status = document.createElement("span");
      status.className = "task-status completed";
      status.textContent = isTeamList ? "✓ 2人で完了済み" : "✓ 完了済み";
      const completedAt = document.createElement("span");
      completedAt.className = "task-completed-at";
      completedAt.textContent = formatRecordDateTime(assignment);
      statusRow.append(status, completedAt);
      taskMain.appendChild(statusRow);
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";

    if (assignment.completed) {
      const undoButton = document.createElement("button");
      undoButton.type = "button";
      undoButton.className = isTeamList ? "task-undo-button team-undo-button" : "task-undo-button";
      setIconButtonContent(undoButton, "取り消す", ICON_PATHS.undo);
      undoButton.addEventListener("click", () => undoCompletion(assignment.assignmentId));
      actions.appendChild(undoButton);
    } else {
      const completeButton = document.createElement("button");
      completeButton.type = "button";
      completeButton.className = isTeamList ? "complete-button team-complete-button" : "complete-button task-complete-button success-button";
      completeButton.dataset.assignmentId = assignment.assignmentId;
      setIconButtonContent(completeButton, isTeamList ? "2人で完了" : "完了", isTeamList ? ICON_PATHS.teamComplete : ICON_PATHS.complete, { wide: isTeamList });
      completeButton.addEventListener("click", () => completeAssignment(assignment.assignmentId));
      actions.appendChild(completeButton);

      if (assignment.isCustom && !isTeamList) {
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "custom-task-delete-button";
        deleteButton.textContent = "削除";
        deleteButton.addEventListener("click", () => deleteCustomTask(assignment.assignmentId));
        actions.appendChild(deleteButton);
      }
    }

    item.append(taskMain, actions);
    listElement.appendChild(item);
  });
}

function setIconButtonContent(button, label, iconSrc, options = {}) {
  button.textContent = "";
  button.classList.add("icon-button");
  if (iconSrc) {
    const icon = document.createElement("img");
    icon.src = iconSrc;
    icon.loading = "lazy";
    icon.alt = "";
    icon.className = options.wide ? "button-icon wide-icon" : "button-icon";
    button.appendChild(icon);
  }
  const text = document.createElement("span");
  text.textContent = label;
  button.appendChild(text);
}

function getCustomTaskLabel(level) {
  if (level === "★★★") return "上級";
  if (level === "★★") return "中級";
  return "初級";
}

function validateCustomTaskInput(taskName) {
  const trimmedName = taskName.trim();
  if (!trimmedName) return { isValid: false, message: "タスク名を入力してください。", taskName: "" };
  if (trimmedName.length > 50) return { isValid: false, message: "タスク名は50文字以内で入力してください。", taskName: trimmedName };
  return { isValid: true, message: "", taskName: trimmedName };
}

function createCustomAssignment(assigneeId, taskName, level) {
  const generatedAt = new Date();
  const stamp = generatedAt.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const suffix = Math.random().toString(36).slice(2, 7);
  const taskId = "custom_" + stamp + "_" + suffix;
  return {
    assignmentId: "CUSTOM_" + assigneeId + "_" + stamp + "_" + suffix,
    taskId,
    taskName,
    level,
    label: getCustomTaskLabel(level),
    assigneeId,
    assigneeName: getAssigneeName(assigneeId),
    completed: false,
    completedAt: null,
    points: pointsByLevel[level] || 0,
    isCustom: true,
  };
}

function addCustomTask() {
  const assigneeId = customAssigneeSelect.value;
  const level = customTaskLevelSelect.value;
  const validation = validateCustomTaskInput(customTaskNameInput.value);
  customTaskError.textContent = "";
  if (!assigneeId || !["★", "★★", "★★★"].includes(level)) {
    customTaskError.textContent = "担当者と難易度を選択してください。";
    return;
  }
  if (!validation.isValid) {
    customTaskError.textContent = validation.message;
    return;
  }
  const assignment = createCustomAssignment(assigneeId, validation.taskName, level);
  currentAssignments.assignments[assigneeId] = currentAssignments.assignments[assigneeId] || [];
  currentAssignments.assignments[assigneeId].push(assignment);
  if (!currentAssignments.generatedAt) currentAssignments.generatedAt = new Date().toISOString();
  saveCurrentAssignments();
  customTaskNameInput.value = "";
  renderAll();
}

function deleteCustomTask(assignmentId) {
  ["A", "B"].forEach((assigneeId) => {
    currentAssignments.assignments[assigneeId] = (currentAssignments.assignments[assigneeId] || []).filter((assignment) => {
      return !(assignment.assignmentId === assignmentId && assignment.isCustom && !assignment.completed);
    });
  });
  saveCurrentAssignments();
  renderAll();
}

function renderCustomTaskForm() {
  if (!customAssigneeSelect) return;
  const selectedValue = customAssigneeSelect.value || "A";
  customAssigneeSelect.innerHTML = "";
  ["A", "B"].forEach((assigneeId) => {
    const option = document.createElement("option");
    option.value = assigneeId;
    option.textContent = getAssigneeName(assigneeId);
    customAssigneeSelect.appendChild(option);
  });
  customAssigneeSelect.value = ["A", "B"].includes(selectedValue) ? selectedValue : "A";
}

function renderAssignments() {
  const teamAssignments = currentAssignments.assignments.team || [];
  renderAssignmentList(resultA, currentAssignments.assignments.A || []);
  renderAssignmentList(resultB, currentAssignments.assignments.B || []);
  renderAssignmentList(resultTeam, teamAssignments, { isTeamList: true });
  teamCard.classList.toggle("is-hidden", teamAssignments.length === 0);
  headingA.textContent = getAssigneeName("A");
  headingB.textContent = getAssigneeName("B");
  summaryA.textContent = currentAssignments.assignments.A.length ? currentAssignments.assignments.A.length + "個 / " + getHandicapLabel("A") : "未抽選";
  summaryB.textContent = currentAssignments.assignments.B.length ? currentAssignments.assignments.B.length + "個 / " + getHandicapLabel("B") : "未抽選";
  summaryTeam.textContent = teamAssignments.length ? teamAssignments.length + "件 / 2人で取り組む" : "2人で取り組む";
}

function renderAll() {
  renderCustomTaskForm();
  updateTaskCountLabels();
  renderAssignments();
  renderTodayHistory();
  renderTeamWeeklyPoints();
  renderDailyTeamPoints();
  renderTeamAvailabilityNote();
  renderLastDoneDates();
}

function drawTasks() {
  if (hasIncompleteAssignments() && !window.confirm("未完了のタスクがあります。新しく抽選すると現在のタスクが上書きされます。\n新しく抽選しますか？")) {
    return;
  }
  const selectedDifficulty = difficultySelect.value;
  const countA = Number(countASelect.value);
  const countB = Number(countBSelect.value);
  const today = new Date();
  const canDrawTeamTask = isTeamTaskAvailableDay(today);
  const drawablePersonalTasks = getPersonalTaskPool(selectedDifficulty).filter((task) => !isTaskUnavailable(task));
  const drawableTeamTasks = getTeamTaskPool(selectedDifficulty, today).filter((task) => !isTaskUnavailable(task));
  const requiredCount = selectedDifficulty === "★★★★" ? 0 : countA + countB;
  errorMessage.textContent = "";
  if (selectedDifficulty === "★★★★" && !canDrawTeamTask) {
    errorMessage.textContent = "★★★★最上級の協力タスクは、土日祝日のみ抽選できます。\n今日は対象日ではありません。";
    return;
  }
  if (requiredCount > drawablePersonalTasks.length) {
    errorMessage.textContent = "選択された条件では、抽選できる個人タスクが不足しています。\n難易度、タスク数、または完了履歴を確認してください。";
    return;
  }
  if (selectedDifficulty === "★★★★" && drawableTeamTasks.length === 0) {
    errorMessage.textContent = "現在抽選できる★★★★協力タスクがありません。\n前回実施から30日経過していない可能性があります。";
    return;
  }
  const generatedAt = new Date();
  const assignment = createAssignment(drawablePersonalTasks, drawableTeamTasks, countA, countB);
  currentAssignments = {
    generatedAt: generatedAt.toISOString(),
    assignments: {
      A: assignment.personA.map((task) => buildAssignment(task, "A", generatedAt)),
      B: assignment.personB.map((task) => buildAssignment(task, "B", generatedAt)),
      team: assignment.team.map((task) => buildAssignment(task, "TEAM", generatedAt)),
    },
  };
  saveCurrentAssignments();
  renderAll();
}

function findAssignmentById(assignments, assignmentId) {
  for (const assigneeId of ["A", "B", "team"]) {
    const item = (assignments.assignments[assigneeId] || []).find((assignment) => assignment.assignmentId === assignmentId);
    if (item) return item;
  }
  return null;
}

function addCompletionHistoryOnce(completedAssignment) {
  if (completionHistory.some((record) => record.assignmentId === completedAssignment.assignmentId)) return;
  completionHistory.unshift({
    assignmentId: completedAssignment.assignmentId,
    taskId: completedAssignment.taskId,
    taskName: completedAssignment.taskName,
    level: completedAssignment.level,
    label: completedAssignment.label,
    assigneeId: completedAssignment.assigneeId,
    assigneeName: completedAssignment.assigneeName,
    completedAt: completedAssignment.completedAt,
    completedDate: getDateKeyFromRecord(completedAssignment),
    points: completedAssignment.points || pointsByLevel[completedAssignment.level] || 0,
    isCustom: Boolean(completedAssignment.isCustom),
  });
  saveCompletionHistory();
}

function completeAssignment(assignmentId) {
  const updatedAssignments = loadCurrentAssignments();
  let completedAssignment = null;
  ["A", "B", "team"].forEach((assigneeId) => {
    updatedAssignments.assignments[assigneeId] = (updatedAssignments.assignments[assigneeId] || []).map((item) => {
      if (item.assignmentId !== assignmentId) return item;
      if (item.completed) {
        completedAssignment = item;
        return item;
      }
      const completedAt = new Date().toISOString();
      completedAssignment = { ...item, completed: true, completedAt, assigneeName: getAssigneeName(item.assigneeId) };
      return completedAssignment;
    });
  });
  if (!completedAssignment) return;
  currentAssignments = updatedAssignments;
  saveCurrentAssignments(currentAssignments);
  addCompletionHistoryOnce(completedAssignment);
  renderAll();
}

function undoCompletion(assignmentId) {
  const confirmed = window.confirm("このタスクの完了を取り消しますか？");
  if (!confirmed) return;

  const updatedAssignments = loadCurrentAssignments();
  let found = false;
  ["A", "B", "team"].forEach((group) => {
    updatedAssignments.assignments[group] = (updatedAssignments.assignments[group] || []).map((item) => {
      if (item.assignmentId !== assignmentId) return item;
      found = true;
      return { ...item, completed: false, completedAt: null };
    });
  });

  if (!found) return;
  currentAssignments = updatedAssignments;
  completionHistory = loadCompletionHistory().filter((item) => item.assignmentId !== assignmentId);
  saveCurrentAssignments(currentAssignments);
  saveCompletionHistory(completionHistory);
  renderAll();
}

function renderTodayHistory() {
  const todayRecords = completionHistory
    .filter((record) => record.completedDate === getLocalDateKey())
    .map((record) => normalizeHistoryRecord(record))
    .sort((a, b) => new Date(b.completedAt || b.completedDate) - new Date(a.completedAt || a.completedDate));
  historyList.innerHTML = "";
  if (todayRecords.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "今日完了したタスクはまだありません。";
    historyList.appendChild(empty);
    return;
  }
  todayRecords.forEach((record) => {
    const row = document.createElement("div");
    row.className = "history-row";
    const time = document.createElement("span");
    time.className = "history-time";
    time.textContent = formatRecordDateTime(record);
    const assignee = document.createElement("span");
    assignee.className = "history-assignee";
    assignee.textContent = record.assigneeName || getAssigneeName(record.assigneeId);
    const taskName = document.createElement("span");
    taskName.className = "history-task";
    taskName.textContent = record.taskName;
    const difficulty = document.createElement("span");
    difficulty.className = "difficulty-badge " + getDifficultyClass(record);
    difficulty.textContent = record.level + " " + record.label;
    const points = document.createElement("span");
    points.className = "point-badge";
    points.textContent = (record.points || pointsByLevel[record.level] || 0) + "点";
    row.append(time, assignee, taskName, difficulty, points);
    historyList.appendChild(row);
  });
}

function resetHistory() {
  const confirmed = window.confirm("完了履歴と現在のタスクをすべて削除しますか？");
  if (!confirmed) return;
  completionHistory = [];
  currentAssignments = createEmptyAssignments();
  localStorage.removeItem(COMPLETION_HISTORY_KEY);
  localStorage.removeItem(LEGACY_HISTORY_KEY);
  localStorage.removeItem(CURRENT_ASSIGNMENTS_KEY);
  errorMessage.textContent = "";
  renderAll();
  notifyKajiMateStateChanged("resetHistory");
}


function handleNameLiveInput(assigneeId, value) {
  assigneeNames[assigneeId] = value.trim() || defaultAssigneeNames[assigneeId];
  saveAssigneeNames();
  updateTaskCountLabels();
}

function handleNameInput(assigneeId, value) {
  assigneeNames[assigneeId] = value.trim() || defaultAssigneeNames[assigneeId];
  saveAssigneeNames();
  currentAssignments.assignments[assigneeId] = (currentAssignments.assignments[assigneeId] || []).map((item) => ({ ...item, assigneeName: getAssigneeName(assigneeId) }));
  saveCurrentAssignments();
  renderAssigneeNames();
  renderAll();
}


function updateTaskCountLabels() {
  const nameA = getAssigneeName("A").trim() || defaultAssigneeNames.A;
  const nameB = getAssigneeName("B").trim() || defaultAssigneeNames.B;

  if (countALabel) countALabel.textContent = nameA + "のタスク数";
  if (countBLabel) countBLabel.textContent = nameB + "のタスク数";
}

function renderAssigneeNames() {
  updateTaskCountLabels();
  nameAInput.value = getAssigneeName("A");
  nameBInput.value = getAssigneeName("B");
  headingA.textContent = getAssigneeName("A");
  headingB.textContent = getAssigneeName("B");
  document.getElementById("handicap-label-a").textContent = getAssigneeName("A") + "のハンデ";
  document.getElementById("handicap-label-b").textContent = getAssigneeName("B") + "のハンデ";
}

function renderHandicapSettings() {
  handicapButtons.forEach((button) => {
    const assigneeId = button.dataset.assignee;
    const handicapType = button.dataset.handicap;
    const isSelected = todayHandicapSettings[assigneeId] === handicapType;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-checked", String(isSelected));
  });
}

function handleHandicapClick(event) {
  const button = event.currentTarget;
  todayHandicapSettings[button.dataset.assignee] = button.dataset.handicap;
  saveTodayHandicapSettings();
  renderHandicapSettings();
  renderAll();
}


function cloneForSharedState(value) {
  return JSON.parse(JSON.stringify(value));
}

function getKajiMateStateSnapshot() {
  return {
    schemaVersion: SHARED_STATE_SCHEMA_VERSION,
    currentAssignments: cloneForSharedState(currentAssignments),
    completionHistory: cloneForSharedState(completionHistory),
    assigneeNames: cloneForSharedState(assigneeNames),
    handicapSettings: cloneForSharedState(todayHandicapSettings),
    appSettings: {
      difficulty: difficultySelect.value,
      countA: countASelect.value,
      countB: countBSelect.value,
    },
    exportedAt: new Date().toISOString(),
  };
}

function applyKajiMateStateSnapshot(sharedState = {}) {
  isApplyingRemoteState = true;
  try {
    if (sharedState.currentAssignments) {
      localStorage.setItem(CURRENT_ASSIGNMENTS_KEY, JSON.stringify(sharedState.currentAssignments));
      currentAssignments = loadCurrentAssignments();
    }

    if (Array.isArray(sharedState.completionHistory)) {
      completionHistory = sharedState.completionHistory.map((record) => normalizeHistoryRecord(record));
      localStorage.setItem(COMPLETION_HISTORY_KEY, JSON.stringify(completionHistory));
      localStorage.setItem(LEGACY_HISTORY_KEY, JSON.stringify(completionHistory));
    }

    if (sharedState.assigneeNames && typeof sharedState.assigneeNames === "object") {
      assigneeNames = { ...defaultAssigneeNames, ...sharedState.assigneeNames };
      localStorage.setItem(ASSIGNEE_NAMES_KEY, JSON.stringify(assigneeNames));
    }

    if (sharedState.handicapSettings && typeof sharedState.handicapSettings === "object") {
      todayHandicapSettings = { date: getLocalDateKey(), A: "none", B: "none", ...sharedState.handicapSettings };
      localStorage.setItem(HANDICAP_KEY, JSON.stringify(todayHandicapSettings));
    }

    if (sharedState.appSettings && typeof sharedState.appSettings === "object") {
      if (sharedState.appSettings.difficulty) difficultySelect.value = sharedState.appSettings.difficulty;
      if (sharedState.appSettings.countA) countASelect.value = sharedState.appSettings.countA;
      if (sharedState.appSettings.countB) countBSelect.value = sharedState.appSettings.countB;
    }

    renderAssigneeNames();
    renderHandicapSettings();
    renderAll();
    window.dispatchEvent(new CustomEvent("kajimate:remoteapplied", { detail: { appliedAt: new Date().toISOString() } }));
  } finally {
    isApplyingRemoteState = false;
  }
}

function notifyKajiMateStateChanged(reason) {
  if (isApplyingRemoteState) return;
  window.dispatchEvent(new CustomEvent("kajimate:statechange", {
    detail: {
      reason,
      state: getKajiMateStateSnapshot(),
      changedAt: new Date().toISOString(),
    },
  }));
}

window.KajiMate = {
  getState: getKajiMateStateSnapshot,
  applyState: applyKajiMateStateSnapshot,
  notifyStateChanged: notifyKajiMateStateChanged,
  getShareKeys() {
    return {
      currentAssignments: CURRENT_ASSIGNMENTS_KEY,
      completionHistory: COMPLETION_HISTORY_KEY,
      legacyCompletionHistory: LEGACY_HISTORY_KEY,
      assigneeNames: ASSIGNEE_NAMES_KEY,
      handicapSettings: HANDICAP_KEY,
    };
  },
};

nameAInput.addEventListener("input", () => handleNameLiveInput("A", nameAInput.value));
nameAInput.addEventListener("change", () => handleNameInput("A", nameAInput.value));
nameBInput.addEventListener("input", () => handleNameLiveInput("B", nameBInput.value));
nameBInput.addEventListener("change", () => handleNameInput("B", nameBInput.value));
nameAInput.addEventListener("blur", () => handleNameInput("A", nameAInput.value));
nameBInput.addEventListener("blur", () => handleNameInput("B", nameBInput.value));
handicapButtons.forEach((button) => button.addEventListener("click", handleHandicapClick));
drawButton.addEventListener("click", drawTasks);
redrawButton.addEventListener("click", drawTasks);
resetHistoryButton.addEventListener("click", resetHistory);
customTaskAddButton.addEventListener("click", addCustomTask);
customTaskNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addCustomTask();
});
renderAssigneeNames();
renderHandicapSettings();
renderAll();


if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((error) => {
        console.warn("Service Worker registration failed:", error);
      });
  });
}
