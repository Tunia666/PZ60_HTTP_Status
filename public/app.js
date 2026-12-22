'use strict';

const endpoint = document.querySelector('#endpoint');
const getButton = document.querySelector('#send-get');
const postButton = document.querySelector('#send-post');
const itemName = document.querySelector('#item-name');
const badge = document.querySelector('#badge');
const statusText = document.querySelector('#status-text');
const responseBody = document.querySelector('#response-body');
const requestInfo = document.querySelector('#request-info');

function showResult(status, payload, ok, extra = '') {
  badge.textContent = String(status);
  badge.className = 'badge ' + (ok ? 'ok' : 'error');
  statusText.textContent = ok ? 'Запрос выполнен' : 'Ошибка HTTP или сети';
  responseBody.textContent =
    typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  requestInfo.textContent = extra;
}

getButton.addEventListener('click', async () => {
  try {
    const response = await fetch(endpoint.value);
    const extraInfo = `GET ${response.url} | status: ${response.status} | ok: ${response.ok} | redirected: ${response.redirected}`;
    const payload =
      response.status === 204 ? '204 No Content (тело ответа пустое)' : await response.json();

    showResult(response.status, payload, response.ok, extraInfo);
  } catch (error) {
    showResult('ERR', error.message, false, `Ошибка сети при GET ${endpoint.value}`);
  }
});

postButton.addEventListener('click', async () => {
  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: itemName.value }),
    });
    const payload = response.status === 204 ? '' : await response.json();
    const extraInfo = `POST /api/items | status: ${response.status} | redirected: ${response.redirected}`;
    showResult(response.status, payload, response.ok, extraInfo);
  } catch (error) {
    showResult('ERR', error.message, false, 'Ошибка сети при POST /api/items');
  }
});
