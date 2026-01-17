# WhatsApp Bot Deployment Guide

This guide provides instructions for deploying the WhatsApp group chat bot.

## 🔴 Security Warning

**Your bot's security is your responsibility.** The files and directories listed below contain sensitive information. **Never share them or commit them to version control.**

*   `.wwebjs_auth/`: This directory contains your WhatsApp session credentials. Anyone with access to this folder can take over your WhatsApp account.
*   `config.json`: This file may contain sensitive keywords or other configurable data.

Protect these files as you would protect your password.

---

This guide provides instructions for deploying the WhatsApp group chat bot you requested. As discussed, running this type of bot 24/7 reliably on a completely free platform is challenging due to its technical requirements (persistent browser session).

Here are the recommended options:

## Option 1: Running Locally (Simplest, Requires Dedicated Computer)

This is the easiest way to get started, but it requires a computer that is always on and connected to the internet.

**Prerequisites:**
*   Node.js (version 18 or higher) installed on your computer. You can download it from [https://nodejs.org/](https://nodejs.org/).
*   NPM (usually included with Node.js).

**Steps:**
1.  **Download the Code:** You will receive a zip file containing the bot code (`index.js`, `package.json`, `config.json`). Extract it to a folder on your computer (e.g., `whatsapp-bot`).
2.  **Open Terminal/Command Prompt:** Navigate to the folder where you extracted the code (e.g., `cd path/to/whatsapp-bot`).
3.  **Install Dependencies:** Run the command: `npm install`
4.  **Run the Bot:** Start the bot using the command: `node index.js`
5.  **Scan QR Code:** The first time you run it, a QR code will appear in your terminal. Open WhatsApp on your phone, go to Settings > Linked Devices > Link a Device, and scan the QR code.
6.  **Session Persistence:** The bot uses `LocalAuth` to save your session information in a folder named `.wwebjs_auth`. This means you usually won't need to scan the QR code every time you restart the bot, unless the session becomes invalid.
7.  **Keep it Running:** Leave the terminal window open. The bot will run as long as the terminal session is active and the computer is on.

## Option 2: Deploying to Cloud Platforms (e.g., Railway, Fly.io)

Platforms like Railway.app or Fly.io offer free tiers or initial credits that might be sufficient for running the bot, at least initially. They are more complex than running locally but provide a server environment.

**Note:** These platforms might still have limitations (like inactivity timeouts) on free tiers that could affect the bot's 24/7 operation. Costs may arise if you exceed the free limits.

**How I Can Help:**
Since you mentioned you are okay with providing account access, I can help you deploy the bot to one of these platforms using your account. This would involve:
1.  You creating an account on a platform like Railway.app.
2.  Connecting your GitHub account (if required by the platform).
3.  Providing me with the necessary access or guidance to set up the project, configure the environment (including necessary dependencies like `libgbm-dev`, `libnss3`, etc., often needed for Puppeteer on Linux), and deploy the code.
4.  You would still need to scan the QR code initially (likely via logs provided by the platform).

**If you choose this option, please let me know which platform you prefer, and we can coordinate the setup.**

## Option 3: Deploying to a Virtual Private Server (VPS) (Most Reliable, Has Cost)

A VPS (from providers like DigitalOcean, Linode, Vultr, Hetzner, etc.) gives you a dedicated virtual server in the cloud. This is the most reliable way to run the bot 24/7 but involves a monthly cost (typically starting around $5-$6).

**General Steps:**
1.  **Rent a VPS:** Choose a provider and set up a small Linux VPS (e.g., Ubuntu 22.04).
2.  **Connect via SSH:** Access your VPS using SSH.
3.  **Install Node.js:** Install Node.js (version 18+) and npm.
4.  **Install Browser Dependencies:** `whatsapp-web.js` uses Puppeteer, which requires certain browser dependencies. On Ubuntu/Debian, you might need to install them: `sudo apt-get update && sudo apt-get install -y gconf-service libasound2 libatk1.0-0 libc6 libcairo2 libcups2 libdbus-1-3 libexpat1 libfontconfig1 libgcc1 libgconf-2-4 libgdk-pixbuf2.0-0 libglib2.0-0 libgtk-3-0 libnspr4 libpango-1.0-0 libpangocairo-1.0-0 libstdc++6 libx11-6 libx11-xcb1 libxcb1 libxcomposite1 libxcursor1 libxdamage1 libxext6 libxfixes3 libxi6 libxrandr2 libxrender1 libxss1 libxtst6 ca-certificates fonts-liberation libappindicator1 libnss3 lsb-release xdg-utils wget libgbm-dev`
5.  **Upload Code:** Transfer the bot code files to your VPS (using `scp` or Git).
6.  **Install Dependencies:** Navigate to the bot's directory and run `npm install`.
7.  **Run the Bot (Persistently):** Use a process manager like `pm2` to keep the bot running even if you disconnect from SSH or if it crashes.
    *   Install pm2: `sudo npm install pm2 -g`
    *   Start the bot: `pm2 start index.js --name whatsapp-bot`
    *   View logs (for QR code): `pm2 logs whatsapp-bot`
8.  **Scan QR Code:** Scan the QR code shown in the logs.
9.  **Save PM2 state:** `pm2 save`

---

Please review these options and let me know if you have a preference or need assistance with Option 2. I will provide the bot code files shortly.

