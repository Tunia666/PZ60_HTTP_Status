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
  statusText.textContent = "Загрузка...";

  try {
    // TODO 1: GET-запрос и получение Response
    const response = await fetch(url);
    // TODO 2: ok, status и redirected
    const { ok, status, redirected } = response;
    const extra = `GET ${url} | redirected: ${redirected ? "да" : "нет"} | итоговый URL: ${response.url}`;

    // TODO 3: для 204 не вызывать response.json()
    if (status === 204) {
      showResult(status, "Тело ответа отсутствует (204 No Content)", ok, extra);
      return;
    }

    const data = await response.json();
    // TODO 4: вывод результата через showResult
    showResult(status, data, ok, extra);
  } catch (error) {
    showResult("ERR", error.message, false, `GET ${url}`);
  } finally {
    getButton.disabled = false;
  }
});

postButton.addEventListener("click", async () => {
  postButton.disabled = true;
  statusText.textContent = "Загрузка...";

  try {
    // TODO 5: POST /api/items с JSON { name: itemName.value }
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: itemName.value }),
    });

    const data = await response.json();
    // TODO 6: отображение 201 при успехе и 400 при ошибке
    showResult(
      response.status,
      data,
      response.ok,
      `POST /api/items | ok: ${response.ok}`,
    );
  } catch (error) {
    showResult("ERR", error.message, false, "POST /api/items");
  } finally {
    postButton.disabled = false;
  }
});
