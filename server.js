const tmi = require('tmi.js');
const fetch = require('node-fetch');
const http = require('http');

// --- НАСТРОЙКИ ---
const CHANNELS = ['#voodoosh', '#vorobe1ch'];
const IGNORED_USERS = ['nightbot', 'streamelements', 'moobot', 'voodooshbot', 'justinfan'];

// ВСТАВЬ ТВОЙ URL ИЗ GOOGLE APPS SCRIPT:
const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzZiaQVo1LAvo6NSev5if1LgaerWBqUBvfH4X8O3T9-rAjCw_0ezx0UfHGCo4unk9C7/exec';

// -----------------

// 1. Подключение к чату Twitch (IRC)
const client = new tmi.Client({
  options: { debug: false },
  connection: { reconnect: true, secure: true },
  channels: CHANNELS
});

client.connect().then(() => {
  console.log('✅ Бот подключен к Twitch и слушает каналы:', CHANNELS.join(', '));
}).catch(console.error);

client.on('message', (channel, tags, message, self) => {
  if (!message) return;
  const cleanMsg = message.toLowerCase().trim();

  if (cleanMsg.startsWith('!сейв') || cleanMsg.startsWith('!save')) {
    const username = tags['display-name'] || tags.username;
    if (!username || IGNORED_USERS.includes(username.toLowerCase())) return;

    console.log(`[${channel}] Поймали команду от: ${username}`);

    if (GOOGLE_SHEET_WEBAPP_URL && GOOGLE_SHEET_WEBAPP_URL.startsWith('http')) {
      const sendUrl = GOOGLE_SHEET_WEBAPP_URL + '?username=' + encodeURIComponent(username);
      fetch(sendUrl).catch(err => console.error('Ошибка отправки в таблицу:', err.message));
    }
  }
});

// 2. Простой HTTP-сервер для бесплатного тарифа Render Web Service
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Twitch Save Bot активен и работает 24/7');
});

server.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
});
