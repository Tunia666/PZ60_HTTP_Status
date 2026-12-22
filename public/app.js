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

getButton.addEventListener("click", async () => {
  try {
    // TODO 1: выполните fetch(endpoint.value) и получите объект Response.
    const response = await fetch(endpoint.value);

    // TODO 2: проверьте response.ok, status и redirected.
    const { ok, status, redirected, url } = response;
    const extra = redirected
      ? `Перенаправлено (redirected: true) на ${url}`
      : `GET ${url}`;

    // TODO 3: для 204 не вызывайте response.json(); для остальных прочитайте JSON.
    const payload =
      status === 204 ? "204 No Content (пустое тело ответа)" : await response.json();

    // TODO 4: покажите результат через showResult, обработайте исключение try/catch.
    showResult(status, payload, ok, extra);
  } catch (error) {
    showResult("ERR", error.message, false, "Сетевая ошибка или ошибка парсинга JSON");
  }
});

postButton.addEventListener("click", async () => {
  try {
    // TODO 5: выполните POST /api/items с JSON {name: itemName.value}.
    // Используйте method, headers и body: JSON.stringify(...).
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: itemName.value }),
    });

    // TODO 6: покажите 201 при успехе и 400 при ошибке.
    const payload = await response.json();
    showResult(response.status, payload, response.ok, "POST /api/items");
  } catch (error) {
    showResult("ERR", error.message, false, "Сетевая ошибка при отправке POST");
  }
});
