// Word Bank for The Infinite Ascent
// Human Innovation words (+3 points) and Robotic Barriers (-2 points)

const WORD_BANK = {
    human: [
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
    robot: [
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
    const humanWords = [...WORD_BANK.human];
    const robotWords = [...WORD_BANK.robot];
    const allWords = [];

    // Shuffle arrays
    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    const shuffledHuman = shuffleArray(humanWords);
    const shuffledRobot = shuffleArray(robotWords);

    // Create balanced mix of human and robot words
    const humanCount = Math.ceil(count / 2);
    const robotCount = count - humanCount;

    for (let i = 0; i < humanCount && i < shuffledHuman.length; i++) {
        allWords.push({
            text: shuffledHuman[i],
            type: 'human',
            points: 3
        });
    }

    for (let i = 0; i < robotCount && i < shuffledRobot.length; i++) {
        allWords.push({
            text: shuffledRobot[i],
            type: 'robot',
            points: -2
        });
    }

    // Final shuffle to randomize order
    return shuffleArray(allWords);
}
