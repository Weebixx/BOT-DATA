const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth() // Garde la session active
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true }); // Affiche le QR Code
});

client.on('ready', () => {
    console.log('Bot opérationnel !');
});

client.on('message', message => {
    if (message.body.toLowerCase() === 'salut') {
        message.reply('Salut ! Je suis ton bot WhatsApp créé via GitHub.');
    }
});

client.initialize();