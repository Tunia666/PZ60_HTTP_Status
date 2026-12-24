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
  if (ok) {
    statusText.textContent = "Запрос выполнен";
  } else {
    statusText.textContent = typeof status === "number" ? "Ошибка HTTP" : "Сетевая ошибка";
  }
  responseBody.textContent =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
  requestInfo.textContent = extra;
}

async function sendRequest(path, options = {}) {
  const method = options.method || "GET";
  let response;
  getButton.disabled = true;
  postButton.disabled = true;
  badge.textContent = "Загрузка";
  badge.className = "badge";
  statusText.textContent = "Ждём ответ сервера…";
  responseBody.textContent = "";
  requestInfo.textContent = `${method} ${path}`;

  try {
    // TODO 1: выполните fetch(endpoint.value) и получите объект Response.
    response = await fetch(path, options);
    // TODO 2: проверьте response.ok, status и redirected.
    const { ok, status, redirected } = response;
    // TODO 3: для 204 не вызывайте response.json(); для остальных прочитайте JSON.
    const payload = status === 204 ? "Ответ без тела" : await response.json();
    // TODO 4: покажите результат через showResult, обработайте исключение try/catch.
    const redirectInfo = redirected ? ` → ${response.url}, перенаправление` : "";
    showResult(status, payload, ok, `${method} ${path}${redirectInfo}`);
  } catch (error) {
    if (response) {
      showResult(response.status, error.message, response.ok, `${method} ${path}`);
      statusText.textContent = "Не удалось прочитать ответ сервера";
    } else {
      showResult(
        "Сеть",
        "Сервер не ответил, проверьте соединение и попробуйте ещё раз",
        false,
        `${method} ${path}`,
      );
    }
  } finally {
    getButton.disabled = false;
    postButton.disabled = false;
  }
}

getButton.addEventListener("click", () => {
  sendRequest(endpoint.value);
});

postButton.addEventListener("click", () => {
  // TODO 5: выполните POST /api/items с JSON {name: itemName.value}.
  // Используйте method, headers и body: JSON.stringify(...).
  // TODO 6: покажите 201 при успехе и 400 при ошибке.
  sendRequest("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: itemName.value }),
  });
});
