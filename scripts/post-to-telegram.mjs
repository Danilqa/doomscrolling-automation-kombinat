// Kombinat's after hook: gets the finished run on stdin and posts its answer to Telegram.
const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env;

let input = '';
for await (const chunk of process.stdin) input += chunk;
const { status, resultText } = JSON.parse(input);
const markdown = resultText?.trim();

if (status !== 'succeeded' || !markdown || /^(no|nothing)\b/i.test(markdown)) {
  console.log(`Nothing to post, the run ${status}`);
  process.exit(0);
}
if (!token || !chatId) throw new Error('Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env');

const response = await fetch(`https://api.telegram.org/bot${token}/sendRichMessage`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ chat_id: chatId, rich_message: { markdown } }),
});
const body = await response.json();
if (!body.ok) throw new Error(`Telegram refused the message: ${body.description}`);
console.log(`Posted, message ${body.result.message_id}`);
