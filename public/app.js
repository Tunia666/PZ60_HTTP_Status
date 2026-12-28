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
    // TODO 1: выполняем GET-запрос
    const response = await fetch(endpoint.value);

    // TODO 2: проверяем response.ok, status и redirected
    const ok = response.ok;
    const status = response.status;
    const redirected = response.redirected;

    // TODO 3: 204 — без тела, иначе читаем JSON
    let payload;
    if (status === 204) {
      payload = "(204 No Content — тела нет)";
    } else {
      const text = await response.text();
      try {
        payload = text ? JSON.parse(text) : "(пустое тело)";
      } catch {
        payload = text; // не JSON — показываем как строку
      }
    }

    // TODO 4: показываем результат
    const extra = `URL: ${response.url} | status: ${status} | ok: ${ok} | redirected: ${redirected}`;
    showResult(status, payload, ok, extra);
  } catch (err) {
    showResult("ERR", String(err), false, "Сетевая ошибка или некорректный URL");
  }
});

postButton.addEventListener("click", async () => {
  try {
    // TODO 5: POST /api/items с JSON {name: itemName.value}
    const response = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: itemName.value })
    });

    // TODO 6: 201 при успехе, 400 при ошибке
    const status = response.status;
    const ok = response.ok;

    let payload;
    if (status === 204) {
      payload = "(204 No Content — тела нет)";
    } else {
      const text = await response.text();
      try {
        payload = text ? JSON.parse(text) : "(пустое тело)";
      } catch {
        payload = text;
      }
    }

    const extra = `POST /api/items | status: ${status} | ok: ${ok}`;
    showResult(status, payload, ok, extra);
  } catch (err) {
    showResult("ERR", String(err), false, "Сетевая ошибка при POST");
  }
});