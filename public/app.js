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
    const response = await fetch(endpoint.value);
    const extra =
      "GET " +
      endpoint.value +
      " · response.ok=" +
      response.ok +
      " · redirected=" +
      response.redirected;
    const payload =
      response.status === 204 ? "(пустое тело, 204 No Content)" : await response.json();
    showResult(response.status, payload, response.ok, extra);
  } catch (error) {
    showResult("Сеть", { error: error.message }, false, "GET " + endpoint.value);
  }
});

postButton.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: itemName.value }),
    });
    const payload = await response.json();
    showResult(
      response.status,
      payload,
      response.ok,
      "POST /api/items · name=\"" + itemName.value + "\" · response.ok=" + response.ok,
    );
  } catch (error) {
    showResult("Сеть", { error: error.message }, false, "POST /api/items");
  }
});
