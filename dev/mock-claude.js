/* 로컬 확인용 가짜 claude 런타임. 게시되는 아티팩트에는 포함하지 않는다.
   ?readonly 로 열면 보기 권한을 흉내낸다. 회의록 추출은 고정된 가짜 답을 돌려준다. */
(() => {
  const KEY = "mockdb";
  const load = () => JSON.parse(localStorage.getItem(KEY) || "{}");
  const listeners = [];
  const readonly = location.search.includes("readonly");
  const notify = () => listeners.forEach((fn) => fn());
  const save = (db) => { localStorage.setItem(KEY, JSON.stringify(db)); queueMicrotask(notify); };
  addEventListener("storage", notify);
  const guard = () => { if (readonly) throw { code: "invalid_argument" }; };

  const doc = (path) => ({
    id: path.split("/").pop(),
    async set(v) { guard(); const db = load(); db[path] = v; save(db); },
    async update(v) { guard(); const db = load(); if (!db[path]) throw { code: "invalid_argument" }; Object.assign(db[path], v); save(db); },
    async delete() { guard(); const db = load(); delete db[path]; save(db); },
  });
  const query = (col, order, max) => ({
    doc: (id = Math.random().toString(36).slice(2, 12)) => doc(`${col}/${id}`),
    orderBy: (f) => query(col, f, max),
    limit: (n) => query(col, order, n),
    onSnapshot(next) {
      const run = () => {
        let docs = Object.entries(load()).filter(([p]) => p.startsWith(col + "/"))
          .map(([p, v]) => ({ id: p.split("/")[1], data: () => v }));
        if (order) docs.sort((a, b) => b.data()[order] - a.data()[order]);
        next({ docs: docs.slice(0, max || 1000), metadata: { fromCache: false } });
      };
      listeners.push(run);
      setTimeout(run, 30);
    },
  });
  const caps = {
    db: { doc, collection: (c) => query(c) },
    user: { can: async () => !readonly },
    sample: Object.assign(async () => ({ text: "" }), {
      /* 일부러 본문에 없는 담당자와 마감을 섞어 검증 로직을 확인한다. */
      json: async () => [
        { title: "로그인 API 에러 처리", assignee: "민수", due: "2026-12-25", dueText: "금요일까지", priority: "high", evidence: "민수: 에러 처리는 금요일까지 할게" },
        { title: "배포 문서 작성", assignee: "지어낸사람", due: "2026-12-31", dueText: "본문에 없는 표현", priority: "normal", evidence: "배포 문서도 필요해" },
      ],
    }),
  };
  window.claude = { use: async (name) => caps[name] || null };
})();
