const mineflayer = require('mineflayer')

function createBot() {
  const bot = mineflayer.createBot({
    host: 'bhaicharaserver.falixsrv.me',
    port: 25565,
    username: 'devil_4yaan',
    auth: 'offline',
    version: false
  })

  bot.on('spawn', () => {
    console.log('Bot Join ho gaya!')
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('end', () => {
    console.log('Bot disconnect hua, 10 sec me wapas join kar raha...')
    setTimeout(createBot, 10000)
  })
bot.on('kicked', () => {
  console.log('Kick hua, wapas aa raha hu...');
  setTimeout(createBot, 10000)
})
  bot.on('error', (err) => console.log(err))
}

createBot()
