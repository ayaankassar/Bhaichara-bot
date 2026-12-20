const mineflayer = require('mineflayer')
const express = require('express')
const app = express()
app.get('/', (req, res) => res.send('Bot is Alive!'))
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('Keep-Alive Server Chal Raha Hai'))

function createBot() {
  const bot = mineflayer.createBot({
    host: 'bhaichara01.falixsrv.me',
    port: 27866,
    username: 'devil_4yaan',
    version: false,
    auth: 'offline',
  })
  bot.on('spawn', () => {
    console.log('Bot joined the server!')
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })
  bot.on('end', () => {
    console.log('Bot disconnected, reconnecting...')
    setTimeout(createBot, 10000)
  })
  bot.on('kicked', () => {
    console.log('Kick hua, wapas aa raha hu...')
    setTimeout(createBot, 10000)
  })
  bot.on('error', (err) => console.log(err))
}
createBot()
