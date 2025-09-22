const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.8361861997:AAEv3aACm15bGrMHK1Zx13dxMqjlON5-OIk;
const VERCEL_URL = process.env.VERCEL_URL;

const bot = new TelegramBot(TOKEN);

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Привет! Я успешно запустился и готов к работе.');
});

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  try {
    const update = req.body;
    bot.processUpdate(update);
    res.status(200).send('ok');
  } catch (err) {
    console.error('Ошибка обработки обновления:', err);
    res.status(500).send('Internal Server Error');
  }
};