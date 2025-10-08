// Word Bank for Empathy Blaster
// Empathetic words (+3 points) and Trigger words (-2 points)

const WORD_BANK = {
    empathy: [
        "Choices",
        "Update",
        "Organize",
        "Ensure",
        "Share",
        "Follow up",
        "Priority / Prioritize",
        "Recommend",
        "Can do",
        "To help you",
        "Yes",
        "I will",
        "Options",
        "Important",
        "Progress",
        "Thank you",
        "Prefer / Preference",
        "The best way"
    ],
    trigger: [
        "Negative",
        "Unfortunately",
        "Process",
        "Policy",
        "Procedure",
        "Sorry",
        "Chase up",
        "I think",
        "I am not sure",
        "I don't know",
        "Try to",
        "No",
        "ASAP",
        "Don't worry",
        "No problems",
        "Trust me",
        "Frankly speaking",
        "To be honest",
        "But"
    ]
};

// Function to get random words for gameplay
function getRandomWords(count = 5) {
    const empathyWords = [...WORD_BANK.empathy];
    const triggerWords = [...WORD_BANK.trigger];
    const allWords = [];

    // Shuffle arrays
    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    const shuffledEmpathy = shuffleArray(empathyWords);
    const shuffledTrigger = shuffleArray(triggerWords);

    // Create balanced mix of empathy and trigger words
    const empathyCount = Math.ceil(count / 2);
    const triggerCount = count - empathyCount;

    for (let i = 0; i < empathyCount && i < shuffledEmpathy.length; i++) {
        allWords.push({
            text: shuffledEmpathy[i],
            type: 'empathy',
            points: 3
        });
    }

    for (let i = 0; i < triggerCount && i < shuffledTrigger.length; i++) {
        allWords.push({
            text: shuffledTrigger[i],
            type: 'trigger',
            points: -2
        });
    }

    // Final shuffle to randomize order
    return shuffleArray(allWords);
}
