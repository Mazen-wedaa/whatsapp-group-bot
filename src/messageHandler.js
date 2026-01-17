const config = require('./config');

function isMessageInappropriate(text) {
    const { inappropriateKeywords } = config;
    return inappropriateKeywords.some(keyword => text.toLowerCase().includes(keyword));
}

function generateResponse(messageText) {
    const lowerCaseMessage = messageText.toLowerCase();
    const langResponses = config.responses[config.language === "Sudanese Arabic" ? "sudanese_arabic" : "english"];

    if (lowerCaseMessage.includes('how') || lowerCaseMessage.includes('what') || lowerCaseMessage.includes('why') || lowerCaseMessage.includes('?') || lowerCaseMessage.includes('explain')) {
        return langResponses.question;
    }
    if (lowerCaseMessage.startsWith('hello') || lowerCaseMessage.startsWith('hi') || lowerCaseMessage.includes('salam')) {
        return langResponses.greeting;
    }
    if (lowerCaseMessage.includes('lol') || lowerCaseMessage.includes('haha') || lowerCaseMessage.includes('😂')) {
        return langResponses.laugh;
    }
    if (lowerCaseMessage.includes('thank you') || lowerCaseMessage.includes('shukran')) {
        return langResponses.thanks;
    }
    return null;
}

async function handleMessage(msg) {
    try {
        const chat = await msg.getChat();
        if (chat.isGroup) {
            console.log(`Message received in group: "${chat.name}" from ${msg.from}: "${msg.body}"`);

            if (isMessageInappropriate(msg.body)) {
                console.log("Ignoring potentially inappropriate message.");
                return;
            }

            const response = generateResponse(msg.body);
            if (response) {
                console.log(`Replying in ${config.language}: "${response}"`);
                await msg.reply(response);
            } else {
                console.log("No appropriate response generated or message unclear. Remaining silent.");
            }
        }
    } catch (error) {
        console.error('Error processing message:', error);
    }
}

module.exports = {
    handleMessage,
    isMessageInappropriate,
    generateResponse
};
