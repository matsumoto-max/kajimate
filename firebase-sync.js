import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {
  doc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDXsIZ66EuFV1IbFkhCU_wWn6gfaSD_N-Q",
  authDomain: "blue-green-s.firebaseapp.com",
  projectId: "blue-green-s",
  storageBucket: "blue-green-s.firebasestorage.app",
  messagingSenderId: "817033696430",
  appId: "1:817033696430:web:4f833aa2ac7369c8ff493f",
  measurementId: "G-PM3S3ETSD7",
};

const SHARE_MODE_KEY = "kajimateShareMode";
const ROOM_ID_KEY = "kajimateRoomId";
const INVITE_CODE_KEY = "kajimateInviteCode";
const CLIENT_ID_KEY = "kajimateClientId";
const LAST_KNOWN_STATE_KEY = "kajimateLastKnownState";
const SYNC_DEBOUNCE_MS = 700;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let activeRoomId = localStorage.getItem(ROOM_ID_KEY) || "";
let activeInviteCode = localStorage.getItem(INVITE_CODE_KEY) || "";
let unsubscribeRoom = null;
let isApplyingRemoteState = false;
let isFirebaseReady = false;
let syncTimer = null;
let lastSyncDate = null;

const elements = {
  statusBadge: document.getElementById("share-status-badge"),
  message: document.getElementById("share-message"),
  createButton: document.getElementById("share-create-button"),
  roomInput: document.getElementById("share-room-id-input"),
  inviteInput: document.getElementById("share-invite-code-input"),
  joinButton: document.getElementById("share-join-button"),
  currentRoom: document.getElementById("share-current-room"),
  currentRoomId: document.getElementById("share-current-room-id"),
  currentInviteCode: document.getElementById("share-current-invite-code"),
  lastSync: document.getElementById("share-last-sync"),
  copyRoomButton: document.getElementById("share-copy-room-button"),
  copyCodeButton: document.getElementById("share-copy-code-button"),
  leaveButton: document.getElementById("share-leave-button"),
};

function setStatus(type, text, detail = "") {
  if (elements.statusBadge) {
    elements.statusBadge.className = "share-status-badge is-" + type;
    elements.statusBadge.textContent = text;
  }
  if (elements.message) elements.message.textContent = detail || text;
}

function renderCurrentRoom() {
  const isSharing = Boolean(activeRoomId && activeInviteCode);
  if (elements.currentRoom) elements.currentRoom.classList.toggle("is-hidden", !isSharing);
  if (elements.currentRoomId) elements.currentRoomId.textContent = activeRoomId || "-";
  if (elements.currentInviteCode) elements.currentInviteCode.textContent = activeInviteCode || "-";
  if (elements.lastSync) elements.lastSync.textContent = lastSyncDate ? formatDateTime(lastSyncDate) : "未同期";
}

function formatDateTime(date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function normalizeRoomId(value) {
  return value.trim().toLowerCase();
}

function normalizeInviteCode(value) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/(.{2})(.{4})(.{4})(.{0,4}).*/, (_, a, b, c, d) => {
    return [a, b, c, d].filter(Boolean).join("-");
  });
}

function generateRoomId() {
  if (crypto.randomUUID) return "kajimate-" + crypto.randomUUID().slice(0, 8);
  const values = new Uint32Array(2);
  crypto.getRandomValues(values);
  return "kajimate-" + Array.from(values).map((value) => value.toString(36)).join("").slice(0, 8);
}

function generateInviteCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const values = new Uint8Array(12);
  crypto.getRandomValues(values);
  const raw = Array.from(values, (value) => alphabet[value % alphabet.length]).join("");
  return "KJ-" + raw.slice(0, 4) + "-" + raw.slice(4, 8) + "-" + raw.slice(8, 12);
}

function getClientId() {
  let clientId = localStorage.getItem(CLIENT_ID_KEY);
  if (!clientId) {
    clientId = crypto.randomUUID ? crypto.randomUUID() : "client-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    localStorage.setItem(CLIENT_ID_KEY, clientId);
  }
  return clientId;
}

function getRoomRef(roomId) {
  return doc(db, "rooms", roomId);
}

function getMemberRef(roomId, uid) {
  return doc(db, "rooms", roomId, "members", uid);
}

function getStateRef(roomId) {
  return doc(db, "rooms", roomId, "state", "main");
}

function saveShareKeys(roomId, inviteCode) {
  activeRoomId = roomId;
  activeInviteCode = inviteCode;
  localStorage.setItem(SHARE_MODE_KEY, "true");
  localStorage.setItem(ROOM_ID_KEY, roomId);
  localStorage.setItem(INVITE_CODE_KEY, inviteCode);
  renderCurrentRoom();
}

function clearShareKeys() {
  activeRoomId = "";
  activeInviteCode = "";
  localStorage.removeItem(SHARE_MODE_KEY);
  localStorage.removeItem(ROOM_ID_KEY);
  localStorage.removeItem(INVITE_CODE_KEY);
  renderCurrentRoom();
}

function getLocalState() {
  if (!window.KajiMate?.getState) throw new Error("KajiMateの状態を取得できませんでした。");
  return window.KajiMate.getState();
}

function persistLastKnownState(state) {
  localStorage.setItem(LAST_KNOWN_STATE_KEY, JSON.stringify({ ...state, cachedAt: new Date().toISOString() }));
}

async function ensureSignedIn() {
  if (currentUser) return currentUser;
  setStatus("syncing", "Firebase接続中", "Firebaseに接続しています...");
  await signInAnonymously(auth);
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error("Firebase認証の確認がタイムアウトしました。")), 12000);
    const stop = onAuthStateChanged(auth, (user) => {
      if (!user) return;
      window.clearTimeout(timeout);
      stop();
      currentUser = user;
      resolve(user);
    }, reject);
  });
}

function mapFirebaseError(error) {
  const code = error?.code || "";
  if (code.includes("permission-denied")) {
    return "Firestoreの権限設定により読み書きできません。Security Rulesと招待コードを確認してください。";
  }
  if (code.includes("auth")) {
    return "Firebase認証に失敗しました。Firebase Authenticationの許可済みドメインに matsumoto-max.github.io が登録されているか確認してください。";
  }
  if (code.includes("unavailable") || code.includes("network")) {
    return "通信できません。ネットワーク接続を確認してください。";
  }
  return error?.message || "Firebase連携でエラーが発生しました。";
}

function setBusy(isBusy) {
  [elements.createButton, elements.joinButton, elements.leaveButton].forEach((button) => {
    if (button) button.disabled = isBusy;
  });
}

async function createRoom() {
  try {
    setBusy(true);
    const user = await ensureSignedIn();
    const roomId = generateRoomId();
    const inviteCode = generateInviteCode();
    const state = getLocalState();

    setStatus("syncing", "同期中", "共有ルームを作成しています...");
    await setDoc(getRoomRef(roomId), {
      roomId,
      roomName: "KajiMate共有ルーム",
      inviteCode,
      createdBy: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      version: 1,
    });
    await setDoc(getMemberRef(roomId, user.uid), {
      uid: user.uid,
      role: "owner",
      displayName: "端末1",
      joinedAt: serverTimestamp(),
      lastSeenAt: serverTimestamp(),
      clientId: getClientId(),
    });
    await setDoc(getStateRef(roomId), {
      ...state,
      lastUpdatedAt: serverTimestamp(),
      lastUpdatedBy: user.uid,
      schemaVersion: 1,
    });

    saveShareKeys(roomId, inviteCode);
    connectToRoom(roomId, inviteCode);
    setStatus("shared", "共有中", "共有ルームを作成しました。別端末でルームIDと招待コードを入力してください。");
  } catch (error) {
    console.error(error);
    setStatus("error", "エラー", mapFirebaseError(error));
  } finally {
    setBusy(false);
  }
}

async function joinRoom() {
  const roomId = normalizeRoomId(elements.roomInput?.value || "");
  const inviteCode = normalizeInviteCode(elements.inviteInput?.value || "");
  if (!roomId || !inviteCode) {
    setStatus("error", "入力不足", "共有ルームIDと招待コードを入力してください。");
    return;
  }
  const confirmed = window.confirm("共有ルームのデータを読み込みます。この端末だけに保存されている現在のKajiMateデータは、共有ルームの内容で上書きされます。よろしいですか？");
  if (!confirmed) return;

  try {
    setBusy(true);
    const user = await ensureSignedIn();
    setStatus("syncing", "同期中", "共有ルームに参加しています...");
    await setDoc(getMemberRef(roomId, user.uid), {
      uid: user.uid,
      role: "member",
      inviteCode,
      displayName: "参加端末",
      joinedAt: serverTimestamp(),
      lastSeenAt: serverTimestamp(),
      clientId: getClientId(),
    });
    await setDoc(getMemberRef(roomId, user.uid), {
      inviteCode: null,
      lastSeenAt: serverTimestamp(),
    }, { merge: true });

    saveShareKeys(roomId, inviteCode);
    connectToRoom(roomId, inviteCode);
    setStatus("shared", "共有中", "共有ルームに参加しました。同期を開始します。");
  } catch (error) {
    console.error(error);
    setStatus("error", "参加できません", mapFirebaseError(error));
  } finally {
    setBusy(false);
  }
}

function connectToRoom(roomId, inviteCode) {
  if (!roomId || !inviteCode || !currentUser) return;
  if (unsubscribeRoom) unsubscribeRoom();
  setStatus(navigator.onLine ? "shared" : "offline", navigator.onLine ? "共有中" : "オフライン", navigator.onLine ? "共有ルームに接続しています。" : "オフラインです。再接続後に同期します。");
  renderCurrentRoom();

  unsubscribeRoom = onSnapshot(getStateRef(roomId), (snapshot) => {
    if (!snapshot.exists()) return;
    const remoteState = snapshot.data();
    lastSyncDate = new Date();
    renderCurrentRoom();
    if (remoteState.lastUpdatedBy === currentUser.uid) {
      setStatus("shared", "同期済み", "この端末の変更を共有しました。");
      return;
    }
    isApplyingRemoteState = true;
    try {
      window.KajiMate.applyState(remoteState);
      persistLastKnownState(remoteState);
      setStatus("shared", "同期済み", "共有ルームの最新データを反映しました。");
    } finally {
      isApplyingRemoteState = false;
    }
  }, (error) => {
    console.error(error);
    setStatus("error", "同期エラー", mapFirebaseError(error));
  });
}

function scheduleUpload(reason = "localChange") {
  if (isApplyingRemoteState || !activeRoomId || !currentUser) return;
  window.clearTimeout(syncTimer);
  syncTimer = window.setTimeout(() => uploadState(reason), SYNC_DEBOUNCE_MS);
}

async function uploadState(reason = "localChange") {
  if (isApplyingRemoteState || !activeRoomId || !currentUser) return;
  try {
    setStatus("syncing", "同期中", "変更を共有ルームへ保存しています...");
    const state = getLocalState();
    await setDoc(getStateRef(activeRoomId), {
      ...state,
      lastUpdatedAt: serverTimestamp(),
      lastUpdatedBy: currentUser.uid,
      lastReason: reason,
      schemaVersion: 1,
    }, { merge: true });
    persistLastKnownState(state);
    lastSyncDate = new Date();
    renderCurrentRoom();
    setStatus("shared", "同期済み", "変更を共有しました。");
  } catch (error) {
    console.error(error);
    setStatus("error", "同期エラー", mapFirebaseError(error));
  }
}

function leaveRoom() {
  const confirmed = window.confirm("この端末の共有を解除しますか？最後に取得した共有データは、この端末のローカルデータとして残ります。");
  if (!confirmed) return;
  if (unsubscribeRoom) {
    unsubscribeRoom();
    unsubscribeRoom = null;
  }
  window.clearTimeout(syncTimer);
  clearShareKeys();
  setStatus("local", "この端末のみ", "共有を解除しました。今後の変更はこの端末だけに保存されます。");
}

async function copyText(value, successMessage) {
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    setStatus(activeRoomId ? "shared" : "local", activeRoomId ? "共有中" : "この端末のみ", successMessage);
  } catch (error) {
    window.prompt("コピーしてください", value);
  }
}

function bindEvents() {
  elements.createButton?.addEventListener("click", createRoom);
  elements.joinButton?.addEventListener("click", joinRoom);
  elements.leaveButton?.addEventListener("click", leaveRoom);
  elements.copyRoomButton?.addEventListener("click", () => copyText(activeRoomId, "共有ルームIDをコピーしました。"));
  elements.copyCodeButton?.addEventListener("click", () => copyText(activeInviteCode, "招待コードをコピーしました。"));
  elements.inviteInput?.addEventListener("input", () => {
    elements.inviteInput.value = normalizeInviteCode(elements.inviteInput.value);
  });
  window.addEventListener("kajimate:statechange", (event) => scheduleUpload(event.detail?.reason || "localChange"));
  window.addEventListener("online", () => {
    if (activeRoomId) {
      setStatus("syncing", "再接続中", "オンラインに戻りました。同期を再開します...");
      scheduleUpload("online");
    }
  });
  window.addEventListener("offline", () => {
    if (activeRoomId) setStatus("offline", "オフライン", "オフラインです。ローカル保存は続け、オンライン復帰後に同期します。");
  });
}

function startFirebase() {
  bindEvents();
  renderCurrentRoom();
  setStatus("syncing", "Firebase接続中", "Firebaseに接続しています...");
  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    isFirebaseReady = Boolean(user);
    if (user) {
      if (activeRoomId && activeInviteCode) {
        connectToRoom(activeRoomId, activeInviteCode);
      } else {
        setStatus("local", "この端末のみ", "共有ルームに参加していないため、この端末だけに保存されています。");
      }
    }
  });
  signInAnonymously(auth).catch((error) => {
    console.error(error);
    setStatus("error", "認証エラー", mapFirebaseError(error));
  });
}

if (window.KajiMate) {
  startFirebase();
} else {
  setStatus("error", "初期化エラー", "KajiMate本体の読み込み後にFirebase同期を読み込んでください。");
}
