// index.js for WhatsApp Group Chat Bot

const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

console.log("Initializing WhatsApp Bot...");

// Use LocalAuth strategy to save session and avoid scanning QR code every time
const client = new Client({
    authStrategy: new LocalAuth(),
    // Puppeteer options can be added here if needed, e.g., for specific environments
    puppeteer: {
        headless: true, // Run headless browser
        args: [
            '--no-sandbox', // Necessary for running in some environments like Docker/Linux containers
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process', // May need adjustment based on environment
            '--disable-gpu'
        ],
    }
});

console.log("Client created. Setting up event listeners...");

// Event: QR Code Received
client.on('qr', (qr) => {
    console.log('QR Code Received! Scan this code with your WhatsApp app:');
    qrcode.generate(qr, { small: true });
});

// Event: Authentication Failure
client.on('auth_failure', msg => {
    console.error('AUTHENTICATION FAILURE', msg);
    // Consider adding logic here to delete the .wwebjs_auth folder and restart
});

// Event: Client Ready
client.on('ready', () => {
    console.log('Client is ready! Bot is online.');
    console.log('Listening for messages in group chats...');
});

// Event: Message Received
client.on('message', async msg => {
    try {
        const chat = await msg.getChat();

        // --- Rule: Only respond in group chats ---
        if (chat.isGroup) {
            console.log(`Message received in group: "${chat.name}" from ${msg.from}: "${msg.body}"`);

            // --- Rule: Ignore inappropriate/harmful messages (basic placeholder check) ---
            if (isMessageInappropriate(msg.body)) {
                console.log("Ignoring potentially inappropriate message.");
                return; // Remain silent
            }

            // --- Rule: Use Sudanese Arabic Dialect ---
            // IMPORTANT: This bot is configured to respond in Sudanese Arabic
            // as per user request (assuming it's only added to Sudanese groups).
            // Actual implementation requires translation or pre-defined responses.
            // The following is a placeholder/example.
            const language = "Sudanese Arabic"; // Target language for responses in groups

            // --- Analyze message and respond ---
            const response = generateResponse(msg.body, language);

            if (response) {
                console.log(`Replying in ${language}: "${response}"`);
                await msg.reply(response); // Reply directly to the message
            } else {
                // --- Rule: Remain silent if question unclear or unanswerable ---
                console.log("No appropriate response generated or message unclear. Remaining silent.");
            }
        } else {
            // --- Rule: Avoid responding to private messages ---
            // Optional: Log ignored private messages if needed for debugging
            // console.log(`Ignoring private message from ${msg.from}`);
        }
    } catch (error) {
        console.error('Error processing message:', error);
        // --- Rule: Stay quiet on error ---
    }
});

// --- Helper Functions ---

// Basic placeholder check for inappropriate content
function isMessageInappropriate(text) {
    // Implement more robust checks if needed (e.g., keyword lists, external API)
    const inappropriateKeywords = ['badword_example1', 'offensive_term_example']; // Replace with actual keywords
    return inappropriateKeywords.some(keyword => text.toLowerCase().includes(keyword));
}

// Function to generate response based on message content (placeholder)
function generateResponse(messageText, language) {
    const lowerCaseMessage = messageText.toLowerCase();

    // --- Rule: Respond clearly to technical/factual questions (placeholder) ---
    if (lowerCaseMessage.includes('how') || lowerCaseMessage.includes('what') || lowerCaseMessage.includes('why') || lowerCaseMessage.includes('?') || lowerCaseMessage.includes('explain')) {
        // Placeholder for factual response logic.
        // TODO: Integrate with a knowledge base, search API, or more advanced NLP for real answers.
        if (language === "Sudanese Arabic") {
            // Example: "Your question is good, but I don't have a clear answer right now."
            return "والله سؤالك سمح، لكن حالياً ما عندي ليهو إجابة واضحة.";
        } else {
            return "That's an interesting question! I need more information to answer that accurately.";
        }
    }

    // --- Rule: Add friendly/humorous comments to casual/social discussion (placeholder) ---
    if (lowerCaseMessage.startsWith('hello') || lowerCaseMessage.startsWith('hi') || lowerCaseMessage.includes('salam')) {
         if (language === "Sudanese Arabic") {
            // Example: "Peace be upon you too! How are you?"
            return "عليكم السلام ورحمة الله! كيف الحال والأحوال؟";
        } else {
            return "Hello there! How can I help?";
        }
    }
    if (lowerCaseMessage.includes('lol') || lowerCaseMessage.includes('haha') || lowerCaseMessage.includes('😂')) {
         if (language === "Sudanese Arabic") {
            // Example: "Hahaha you made me laugh!"
            return "هههههه ضحكتني والله! ربنا يديم الضحكة.";
        } else {
            return "Haha! That's funny!";
        }
    }
    if (lowerCaseMessage.includes('thank you') || lowerCaseMessage.includes('shukran')) {
         if (language === "Sudanese Arabic") {
            // Example: "You're welcome!"
            return "عفواً! في الخدمة دايماً.";
        } else {
            return "You're welcome!";
        }
    }

    // --- Rule: Ask for clarification if unclear (handled by returning null/empty) ---
    // If no specific rule matches, return null to remain silent.
    return null;
}


// Start the client initialization
console.log("Initializing client... This might take a moment.");
client.initialize().catch(err => {
    console.error("FATAL: Client initialization failed:", err);
    process.exit(1); // Exit if initialization fails critically
});

console.log("Initialization process started. Waiting for QR code or ready event...");

// Handle graceful shutdown (e.g., Ctrl+C)
process.on('SIGINT', async () => {
    console.log('\nGracefully shutting down from SIGINT (Ctrl+C)...');
    await client.destroy();
    console.log('Client destroyed.');
    process.exit(0);
});

