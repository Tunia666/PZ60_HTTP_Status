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
  const url = endpoint.value;
  try {
    const response = await fetch(url);
    const extra = `GET ${url} | ok: ${response.ok} | redirected: ${response.redirected}`;

    if (response.status === 204) {
      showResult(response.status, "Тело ответа отсутствует (204 No Content)", response.ok, extra);
      return;
    }

    const data = await response.json();
    showResult(response.status, data, response.ok, extra);
  } catch (error) {
    showResult("ERR", "Сетевая ошибка: " + error.message, false, `GET ${url}`);
  }
});

postButton.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: itemName.value })
    });

    const extra = `POST /api/items | ok: ${response.ok} | redirected: ${response.redirected}`;
    const data = await response.json();
    showResult(response.status, data, response.ok, extra);
  } catch (error) {
    showResult("ERR", "Сетевая ошибка: " + error.message, false, "POST /api/items");
  }
});

