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
    // TODO 1: выполните fetch(endpoint.value) и получите объект Response
    const response = await fetch(endpoint.value);

    // TODO 2: проверьте response.ok, status и redirected
    const { ok, status, redirected } = response;
    const extra = `GET ${endpoint.value} • redirected: ${redirected ? "да" : "нет"}`;

    // TODO 3: для 204 не вызывайте response.json(); для остальных прочитайте JSON
    const payload = status === 204 ? "" : await response.json();

    // TODO 4: покажите результат через showResult
    showResult(status, payload, ok, extra);
  } catch (error) {
    showResult("ERR", error.message, false, `GET ${endpoint.value}`);
  }
});

postButton.addEventListener("click", async () => {
  try {
    // TODO 5: выполните POST /api/items с JSON {name: itemName.value}
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: itemName.value }),
    });

    // TODO 6: покажите 201 при успехе и 400 при ошибке
    const payload = response.status === 204 ? "" : await response.json();
    const extra = `POST /api/items • redirected: ${response.redirected ? "да" : "нет"}`;
    showResult(response.status, payload, response.ok, extra);
  } catch (error) {
    showResult("ERR", error.message, false, "POST /api/items");
  }
});
