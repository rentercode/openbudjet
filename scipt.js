const TelegramBot = require('node-telegram-bot-api');
const admin = require('firebase-admin');

console.log("🚀 Tizim ishga tushmoqda...");

// 1. Firebase Admin sozlash
const serviceAccount = {
  "project_id": "marketshop-4d990",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC5iSaofOQ+fKOC\n5LhRkDyNNH8AI8rtLgtk+gCeyyuP4dHLWkggi2jTHMdjPCsDALoDXZb7AN2z1Dgi\nXfZdBb4pRewVeXqaq+w6zvbbNPJAlumZTjz4Ikot9HRiq0tuLk+wZ90KAfqpRKfM\nByjXe3OpXLxRqmiTq2PA9Za0v3Nr88/B1yrxdK/+ru6mkG4SPgA5SJe9grHb43R/\nNeZPhTT/xzyk+yFhIBc+VyAAAXQyUWtduMBNBD4c8gS6elXgzvWewwvhpfSOmYXk\nnXOYywY78zJjg7lS3Wf4e83ZsVObEE9k8/Qz+VkRdtZ3I84TQq2lDKkS48RYyK+0\nIvQ01u6VAgMBAAECggEABSWcHcfxkZcyqdHcMbnZdPklsPraAtVIafAMHnUx6FJ1\nV+Z3zw+2/aytp+yjH9JZ43gc7sOIViUD72+7KVT2Giro2lnanOa6JxGw11Kc1s31\nvU1zLQoC4OTINsJPbyDLQ3BG+XBZHdZI/MS4RuDTZYZSthKok7iJMnDnRTl1A2O9\nwe0+oaAmLg6Y3ZtDHJxGVwYgm4qLuLho4uNdualufqtChRT9CP8bwukEsBNC+ZUB\n1jtao14IQJg+QkB7z+KMPG4DtcH7eFNVk8KbDGN8lzAX+p7tbt8wsPyTefwVbbTx\nMDsD5VnN6HDMxweI/arrYHBP5l4s4YZP22DzZPbOwQKBgQDdm8NyuuUrBOduPM8j\nea7lUGyJIdE57TCSlUvp9Si2vkhoKRFwl3/mKGkJcsQkb80nQfjCQyQagJGJPzNt\nPjsqd+wZodrc6H1OOl0Uggm9MatNgcmVrh0y2eCI7xyxM12rKEsz/h60M6FD3unY\nXdBQM9Xndd14R0sYo3OnOQ8UwQKBgQDWVEMxTptRjQq21CW29Af9maMog797/hW8\nwuGObr4b4sApFX5OaaS0Hvrd7QEttK1zS6I+TSUOTzwRfpDjcY9Vfm44Wv+6+TkM\nRnDH4XJFyLNhETiy6wTUWdtkb2fKoPvJPRorcvyeypIAl2hubMtUZq0CpHEWeAst\Zwrmy6Mq1QKBgQCYVG7IGZJXvNo8m44jK4y+UkcZCGbis5k02W1CV+PxoeDxwHEd\nfPZMxjBVb09GYJebyaxuFGrn0MK5nfkCuck/ywk/IVPpj+I6eMHsy+pX46GF+JYR\nzoqBnuTKG9sUL2POuDbheWevpOHQXpVNxkbgKpF5tjpTaGZFfG2OYBluwQKBgDRa\nEK+Si823rc5Ks4ukv+7qADh9NeCLh7O7xmyMEFOvZ1Cht2Bf3aNBjfV3VrpbT6LB\n7rdZEJwWLo33ZFyp+GDhqPqK/7wj9BNTgWjRYKA7DdW/5yGM1nkoGbbGn4uXFulo\ny2OhiqMex9rtIM0YNfI/wjLLB/R9Df3hFYCabRihAoGBAJDka0+86xP26YRa+8TH\n0AJR8ysGGLwJ/A5YY4EZJyuljHwSmEaR9ESXBS3w5T3ufFEjNDyY4BO0HJZR97G6\ngXY1yTXhuimLyq+++Ip/mW6PMggnI9liv/FhAyOjjqJT5TZi/k66XKxA36L1PDpZ\n903P013Y02sY4LeUQXCAmWbt\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-fbsvc@marketshop-4d990.iam.gserviceaccount.com"
};

try {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: "https://marketshop-4d990-default-rtdb.firebaseio.com/"
    });
    console.log("✅ Firebase muvaffaqiyatli ulandi!");
} catch (e) {
    console.log("❌ Firebase ulanishda xato:", e.message);
}

const db = admin.database();
const bot = new TelegramBot('8628101850:AAE4bqk4IP-ncpHJSkmOD94byvcrhSO9Zvo', {polling: true});

// Bot holatini tekshirish
bot.getMe().then((me) => {
    console.log(`🤖 Bot tayyor! Nomi: @${me.username}`);
}).catch((err) => {
    console.log("❌ Bot Token xato yoki internet yo'q:", err.message);
});

// Xabarlarni qabul qilish
bot.on('message', async (msg) => {
    const text = msg.text;
    const chatId = msg.chat.id;

    console.log(`📩 Xabar keldi: "${text}" | Chat ID: ${chatId}`);

    if (text && text.startsWith('/') && text.includes(' ')) {
        const parts = text.split(' ');
        const siteId = parts[0].replace('/', '');
        const command = parts[1];

        console.log(`⚙️ Buyruq aniqlandi: ID=${siteId}, Buyruq=${command}`);

        try {
            if (command === 'start') {
                await db.ref('sessions/' + siteId).update({ status: 'start_ok' });
                bot.sendMessage(chatId, `✅ #${siteId} uchun SMS oynasi ochildi!`);
                console.log(`✨ Firebase yangilandi: sessions/${siteId} -> start_ok`);
            } 
            else if (command === 'mufaqiyatli') {
                await db.ref('sessions/' + siteId).update({ status: 'mufaqiyatli_ok' });
                bot.sendMessage(chatId, `✅ #${siteId} uchun Karta oynasi ochildi!`);
                console.log(`✨ Firebase yangilandi: sessions/${siteId} -> mufaqiyatli_ok`);
            }
        } catch (error) {
            console.log("❌ Firebase yangilashda xato:", error.message);
        }
    }
});

// Polling xatolarini ushlash
bot.on('polling_error', (error) => {
    console.log("⚠️ Telegram Polling Error:", error.code);
});