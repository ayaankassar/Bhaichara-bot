const mineflayer = require('mineflayer')

function startBot() {
  const bot = mineflayer.createBot({
    host: 'bhaicharaserver.falixsrv.me',
    port: 25565,
    username: 'devil_4yaan',
    version: false,
    auth: 'offline'
  })

  bot.on('spawn', () => {
    console.log('Bot joined the server!')
  })

  bot.on('end', () => {
    console.log('Bot disconnected, retrying in 10s...')
    setTimeout(startBot, 10000)
  })

  bot.on('error', (err) => console.log(err))
}

startBot()
