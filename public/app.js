"use strict";
const endpoint = document.querySelector("#endpoint");
const getButton = document.querySelector("#send-get");
const postButton = document.querySelector("#send-post");
const itemName = document.querySelector("#item-name");
const badge = document.querySelector("#badge");
const statusText = document.querySelector("#status-text");
const responseBody = document.querySelector("#response-body");
const requestInfo = document.querySelector("#request-info");

function showResult(status, payload, ok, extra = "") {
  badge.textContent = String(status);
  badge.className = "badge " + (ok ? "ok" : "error");
  statusText.textContent = ok ? "Запрос выполнен" : "Ошибка HTTP или сети";
  responseBody.textContent =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
  requestInfo.textContent = extra;
}

async function request(url, options = {}) {
  getButton.disabled = postButton.disabled = true;
  statusText.textContent = "Загрузка…";
  try {
    const response = await fetch(url, options);
    const payload = response.status === 204 ? "Тело ответа отсутствует." : await response.json();
    const method = options.method || "GET";
    showResult(response.status, payload, response.ok,
      `${method} ${url} · redirected: ${response.redirected} · ${response.url}`);
  } catch (error) {
    showResult("Сеть", error.message, false, "Запрос или чтение ответа не удалось.");
    statusText.textContent = "Ошибка запроса или чтения ответа";
  } finally {
    getButton.disabled = postButton.disabled = false;
  }
}

getButton.addEventListener("click", () => request(endpoint.value));
postButton.addEventListener("click", () => request("/api/items", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: itemName.value }),
}));
