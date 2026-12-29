export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mibonsai-chat";

export const OPEN_CHAT_EVENT = "mibonsai-open-chat";

export function openChatWithPrompt(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToCalendar() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("calendario");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calendario-cuidados-bonsai/";
  }
}

export function scrollToSelector() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("selector");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/selector-macetas-sustratos/";
  }
}
