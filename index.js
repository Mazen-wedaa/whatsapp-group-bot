const client = require('./src/client');
const { handleMessage } = require('./src/messageHandler');

console.log("Initializing WhatsApp Bot...");

client.on('message', handleMessage);

client.initialize().catch(err => {
    console.error("FATAL: Client initialization failed:", err);
    process.exit(1);
});

process.on('SIGINT', async () => {
    console.log('\nGracefully shutting down from SIGINT (Ctrl+C)...');
    await client.destroy();
    console.log('Client destroyed.');
    process.exit(0);
});
