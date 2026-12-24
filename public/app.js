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
  getButton.disabled = true;

  try {
    const response = await fetch(url);

    const { ok, status, redirected } = response;
    const extra =
      `GET ${url} → итоговый URL: ${response.url} | ` +
      `status: ${status}, ok: ${ok}, redirected: ${redirected}`;

    let payload;
    if (status === 204) {
      payload = "204 No Content: сервер успешно выполнил запрос, тело ответа отсутствует.";
    } else {
      payload = await response.json();
    }

    showResult(status, payload, ok, extra);
  } catch (error) {
    showResult("ERR", `Сетевая ошибка: ${error.message}`, false, `GET ${url}`);
  } finally {
    getButton.disabled = false;
  }
});

postButton.addEventListener("click", async () => {
  postButton.disabled = true;

  try {
    // Используйте method, headers и body: JSON.stringify(...).
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: itemName.value }),
    });

    const data = await response.json();
    const extra = `POST /api/items → status: ${response.status}, ok: ${response.ok}`;
    showResult(response.status, data, response.ok, extra);

    if (response.ok) {
      itemName.value = "";
    }
  } catch (error) {
    showResult("ERR", `Сетевая ошибка: ${error.message}`, false, "POST /api/items");
  } finally {
    postButton.disabled = false;
  }
});
