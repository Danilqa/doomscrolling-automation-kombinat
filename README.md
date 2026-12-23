# 📱 Doomscrolling, automated

I like X. I don't like losing an hour to it. So every day at 10:00 an AI agent picks up a real Android phone, scrolls my feed for me and posts only the good stuff to Telegram: [@ohmyxtrends](https://t.me/ohmyxtrends).

No X API, no scraping service. It's one markdown file, [`routines/x-digest.md`](routines/x-digest.md), run by [Kombinat](https://github.com/Danilqa/kombinat).

## How it works

1. **Kombinat** starts the routine at 10:00.
2. **Claude Sonnet 5.6** (high effort) opens X through **mobile-mcp**, scrolls and reads.
3. It writes a digest of the last 24 hours. Good vibes only.
4. [A tiny script](scripts/post-to-telegram.mjs) posts it to Telegram.

One run takes about 4 minutes and runs on a Claude subscription, no API key. On the phone, the agent can only look, tap, swipe and press buttons, and the Telegram token stays out of its reach.

## Run your own

You need Node 24, pnpm, [Claude Code](https://code.claude.com/docs), [adb](https://developer.android.com/tools/adb) and an Android phone with X signed in, plugged in with USB debugging on and no screen lock.

```bash
git clone https://github.com/Danilqa/doomscrolling-automation-kombinat ~/Projects/doomscrolling-automation-kombinat
cd ~/Projects/doomscrolling-automation-kombinat
pnpm install
cp .env.example .env              # your bot token and channel, the bot must be an admin there
claude                            # once: trust the folder, or the phone tools stay blocked, then exit
pnpm kombinat run x-digest        # try it now, it posts for real
pnpm kombinat install             # every day at 10:00, dashboard on http://localhost:7433
```

Cloned it somewhere else? Change `cwd` in the routine. Already running Kombinat? Skip `install`, it would replace your daemon: copy the routine into your own `routines/` instead.

## Phone tips

The agent reads these too.

- Read the screen with `mobile_list_elements_on_screen`. It's faster and more exact than screenshots.
- The app is `com.twitter.android`. Tabs are at the top. If they're hidden, swipe down a little.
- Black screen, or only `com.android.systemui` elements? The phone is asleep: press `POWER` once, then look again. `POWER` is a toggle, so never press it twice in a row.
- Swipe from the left edge, so a swipe never turns into a tap on a post.

## Links

- [Kombinat](https://github.com/Danilqa/kombinat): runs AI agents on a schedule from markdown files. [Docs](https://kombinat.tech/docs), [live demo](https://kombinat.tech/)
- [mobile-mcp](https://github.com/mobile-next/mobile-mcp): the MCP server that drives the phone, set up in [`.mcp.json`](.mcp.json)
- [Telegram bots](https://core.telegram.org/bots#how-do-i-create-a-bot): get a token from BotFather
