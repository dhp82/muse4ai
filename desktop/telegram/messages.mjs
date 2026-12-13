const fold = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");

const POLITE = /^(?:(?:ban|cau|anh|chi)\s+)?(?:(?:co the|hay|vui long)\s+)?/;
const ASSIGN = /^(?:giao (?:viec )?cho|nho nhan vien)\s+/;
const MEDIA = /^(?:tao|lam|ve|sinh|dung|cho)\s+(?:(?:giup|cho|toi|minh|em|mot|tam|buc|hinh|chiec|doan|clip)\s+){0,6}(anh|hinh anh|hinh|video|phim|clip)(?=\s|[:,.!?]|$)/;

export function classifyMessage(text) {
  const prompt = text.trim().normalize("NFC");
  // Keep existing shortcuts working for chats that already use them.
  const legacy = /^\/(start|status|hoi|anh|video|giao)(?:@\w+)?(?:\s+([\s\S]*))?$/i.exec(prompt);
  if (legacy) {
    const name = legacy[1].toLowerCase();
    const args = legacy[2]?.trim();
    if (name === "start" || name === "status") return { kind: name };
    if (!args) return { kind: "start" };
    if (name === "giao") return { kind: "assign", prompt: args };
    const kind = { hoi: "chat", anh: "image", video: "video" }[name];
    return { kind, body: { kind, prompt: args } };
  }

  const normalized = fold(prompt).replace(/[.!?]+$/, "").trim();
  if (/^(?:bat dau|mo|tao|cho minh bat dau) (?:mot )?(?:cuoc )?(?:tro chuyen|hoi thoai) moi(?: nhe)?$/.test(normalized)) return { kind: "reset" };
  if (/^(?:trang thai muse4ai|(?:muse4ai|bot) (?:dang )?(?:hoat dong|chay|san sang) (?:khong|chua|khong vay))$/.test(normalized)) return { kind: "status" };

  const polite = POLITE.exec(normalized)[0];
  const action = normalized.slice(polite.length);
  const assignment = ASSIGN.exec(action);
  if (assignment) return { kind: "assign", prompt: prompt.slice(polite.length + assignment[0].length) };
  const mention = /^nho\s+(?!(?:ban|cau|minh|toi|em)\b)/.exec(action);
  if (mention) return { kind: "mention", nameAndPrompt: prompt.slice(polite.length + mention[0].length), prompt };
  const media = MEDIA.exec(action);
  const description = media ? action.slice(media[0].length).replace(/^[\s:,]+/, "") : "";
  if (description && !/^(?:bang cach nao|nhu the nao|the nao|la gi|co nghia la gi)\b|^(?:duoc khong|khong|nhe)$/.test(description)) {
    const kind = ["video", "phim", "clip"].includes(media[1]) ? "video" : "image";
    return { kind, body: { kind, prompt } };
  }
  return { kind: "chat", body: { kind: "chat", prompt } };
}

export function findAssignment(prompt, employees) {
  const normalized = fold(prompt);
  const matches = employees.flatMap(({ id, name, handle }) =>
    [id, name, handle].filter(Boolean).flatMap((alias) => {
      const normalizedAlias = fold(alias);
      if (!normalized.startsWith(normalizedAlias)) return [];
      const suffix = prompt.slice(alias.normalize("NFC").length);
      if (!/^\s|^[:,]|^$/.test(suffix)) return [];
      return [{ employee: handle, length: normalizedAlias.length, prompt: suffix.replace(/^[\s:,]+/, "").trim() }];
    }),
  ).sort((a, b) => b.length - a.length);
  const best = matches[0];
  if (!best?.prompt || matches.some((match) => match.length === best.length && match.employee !== best.employee)) return null;
  return { employee: best.employee, prompt: best.prompt };
}
