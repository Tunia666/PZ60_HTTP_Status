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
    const payload =
      response.status === 204 ? "Тело ответа отсутствует (204 No Content)" : await response.json();
    const extra = `GET ${url} -> ${response.status}${response.redirected ? " (redirected -> " + response.url + ")" : ""}`;
    showResult(response.status, payload, response.ok, extra);
  } catch (error) {
    showResult("ERR", error.message, false, `GET ${url} -> Сетевая ошибка`);
  }
});

postButton.addEventListener("click", async () => {
  const url = "/api/items";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: itemName.value }),
    });
    const payload =
      response.status === 204 ? "" : await response.json();
    const extra = `POST ${url} -> ${response.status}`;
    showResult(response.status, payload, response.ok, extra);
  } catch (error) {
    showResult("ERR", error.message, false, `POST ${url} -> Сетевая ошибка`);
  }
});

