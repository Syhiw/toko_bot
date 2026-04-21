const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const app = express();
app.use(express.json());

const TOKEN = '8115987715:AAFlnNwhcBH5Ixim_G7FjGs_BADEvexXKjw';
const bot = new TelegramBot(TOKEN);

app.post(`/bot${TOKEN}`, (req, res) => {
  bot.processUpdate(req.body);
  res.sendStatus(200);
});

app.get('/', (req, res) => res.send('Bot OK!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  const url = `https://${process.env.RENDER_EXTERNAL_HOSTNAME}/bot${TOKEN}`;
  bot.setWebHook(url);
  console.log('Bot live:', url);
});
