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
  statusText.textContent = ok ? "Запрос выполнен" : "Ошибка HTTP";
  if (status === "—") statusText.textContent = "Сетевая ошибка";
  responseBody.textContent =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
  requestInfo.textContent = extra;
}

function setLoading(loading) {
  getButton.disabled = loading;
  postButton.disabled = loading;
  if (loading) {
    badge.className = "badge";
    badge.textContent = "Загрузка";
    statusText.textContent = "";
    responseBody.textContent = "";
    requestInfo.textContent = "";
  }
}

getButton.addEventListener("click", async () => {
  setLoading(true);
  try {
    // TODO 1: выполните fetch(endpoint.value) и получите объект Response.
    const response = await fetch(endpoint.value);
    // TODO 2: проверьте response.ok, status и redirected.
    const info = "ok = " + response.ok + ", redirected = " + response.redirected;

    // TODO 3: для 204 не вызывайте response.json(); для остальных прочитайте JSON.
    const data = response.status === 204 ? "Тела ответа нет. Тишина в эфире." : await response.json();

    // TODO 4: покажите результат через showResult, обработайте исключение try/catch.
    showResult(response.status, data, response.ok, info);
  } catch (error) {
    showResult("—", error.message, false);
  } finally {
    setLoading(false);
  }
});

postButton.addEventListener("click", async () => {
  setLoading(true);
  try {
    // TODO 5: выполните POST /api/items с JSON {name: itemName.value}.
    // Используйте method, headers и body: JSON.stringify(...).
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name: itemName.value})
    });

    // TODO 6: покажите 201 при успехе и 400 при ошибке.
    const data = await response.json();
    const info = "ok = " + response.ok + ", redirected = " + response.redirected;
    showResult(response.status, data, response.ok, info);
  } catch (error) {
    showResult("—", error.message, false);
  } finally {
    setLoading(false);
  }
});
