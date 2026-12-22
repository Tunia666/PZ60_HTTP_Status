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
function setLoading(button, isLoading, defaultLabel) {
  button.disabled = isLoading;
  button.textContent = isLoading ? "Загрузка..." : defaultLabel;
  if (isLoading) {
    statusText.textContent = "Загрузка...";
  }
}
getButton.addEventListener("click", async () => {
  const url = endpoint.value;
  const originalLabel = getButton.textContent;
  setLoading(getButton, true, originalLabel);
  try {
    const response = await fetch(url);
    const { status, ok, redirected } = response;
    const redirectInfo = redirected
      ? `Выполнено перенаправление (redirected = true, итоговый URL: ${response.url})`
      : "Прямой ответ без перенаправления (redirected = false)";
    let payload;
    if (status === 204) {
      payload = "Ответ 204 No Content: тело ответа отсутствует.";
    } else {
      payload = await response.json();
    }
    showResult(status, payload, ok, `GET ${url} | ${redirectInfo}`);
  } catch (error) {
    showResult("ERR", { error: error.message }, false, `Сетевая ошибка при GET ${url}`);
  } finally {
    setLoading(getButton, false, originalLabel);
  }
});
postButton.addEventListener("click", async () => {
  const originalLabel = postButton.textContent;
  setLoading(postButton, true, originalLabel);
  try {
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: itemName.value })
    });
    const data = await response.json();
    const extra = response.ok
      ? "POST /api/items | Ресурс успешно создан (201 Created)"
      : "POST /api/items | Ошибка валидации данных (400 Bad Request)";

    showResult(response.status, data, response.ok, extra);
  } catch (error) {
    showResult("ERR", { error: error.message }, false, "Сетевая ошибка при POST /api/items");
  } finally {
    setLoading(postButton, false, originalLabel);
  }
});
