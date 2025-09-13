import makeWASocket, { useMultiFileAuthState } from 'baileys'
import P from 'pino'
import QRCode from 'qrcode'

export async function connectWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  const sock = makeWASocket({
    auth: state,
    logger: P()
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      
      console.log('Escaneie o QR Code abaixo para autenticar:');
      console.log(await QRCode.toString(qr, { type: 'terminal' }));
    }
    if (connection === 'open') {
      console.log('Conectado ao WhatsApp!');
     
    }
    if (connection === 'close') {
      console.log('Conexão fechada. Tentando reconectar...');
      connectWhatsApp();
    }
  });
}

