const { generateResponse, isMessageInappropriate } = require('../messageHandler');
const config = require('../config');

jest.mock('../config', () => ({
    "language": "Sudanese Arabic",
    "inappropriateKeywords": ["badword", "offensive"],
    "responses": {
        "sudanese_arabic": {
            "question": "سؤال وجيه",
            "greeting": "سلام",
            "laugh": "هههههه",
            "thanks": "عفواً"
        },
        "english": {
            "question": "Good question",
            "greeting": "Hello",
            "laugh": "Haha",
            "thanks": "You're welcome"
        }
    }
}));

describe('messageHandler', () => {
    describe('isMessageInappropriate', () => {
        it('should return true for inappropriate messages', () => {
            expect(isMessageInappropriate('this is a badword')).toBe(true);
        });

        it('should return false for appropriate messages', () => {
            expect(isMessageInappropriate('this is a clean message')).toBe(false);
        });
    });

    describe('generateResponse', () => {
        it('should generate a question response in Sudanese Arabic', () => {
            expect(generateResponse('how are you?')).toBe('سؤال وجيه');
        });

        it('should generate a greeting response in Sudanese Arabic', () => {
            expect(generateResponse('salam')).toBe('سلام');
        });

        it('should generate a laugh response in Sudanese Arabic', () => {
            expect(generateResponse('lol')).toBe('هههههه');
        });

        it('should generate a thanks response in Sudanese Arabic', () => {
            expect(generateResponse('shukran')).toBe('عفواً');
        });

        it('should return null for unhandled messages', () => {
            expect(generateResponse('unhandled message')).toBeNull();
        });
    });
});
