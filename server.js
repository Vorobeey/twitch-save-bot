const tmi = require('tmi.js');
const fetch = require('node-fetch');

// --- НАСТРОЙКИ ---
const CHANNELS = ['#voodoosh', '#vorobe1ch'];
const IGNORED_USERS = ['nightbot', 'streamelements', 'moobot', 'voodooshbot', 'justinfan'];

// ВСТАВЬ ТВОЙ URL ИЗ APPS SCRIPT:
const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/.../exec';

// -----------------

const client = new tmi.Client({
  options: { debug: false },
  connection: { reconnect: true, secure: true },
  channels: CHANNELS
});

client.connect().then(() => {
  console.log('✅ Бот слушает чаты Twitch 24/7:', CHANNELS);
}).catch(console.error);

client.on('message', (channel, tags, message, self) => {
  if (!message) return;
  const cleanMsg = message.toLowerCase().trim();

  if (cleanMsg.startsWith('!сейв') || cleanMsg.startsWith('!save')) {
    const username = tags['display-name'] || tags.username;
    if (!username || IGNORED_USERS.includes(username.toLowerCase())) return;

    console.log(`[${channel}] Сообщение от: ${username}`);

    if (GOOGLE_SHEET_WEBAPP_URL && GOOGLE_SHEET_WEBAPP_URL.startsWith('http')) {
      const sendUrl = GOOGLE_SHEET_WEBAPP_URL + '?username=' + encodeURIComponent(username);
      fetch(sendUrl).catch(err => console.error('Ошибка записи:', err.message));
    }
  }
});
