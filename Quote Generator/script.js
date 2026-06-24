const quotes = [
    "Success comes from continuous learning.",
    "Every expert was once a beginner.",
    "Dream big and work hard.",
    "Stay positive and keep moving forward.",
    "Small progress is still progress.",
    "Your future is created by what you do today.",
    "Discipline beats motivation.",
    "Believe in yourself and never give up.",
    "Code. Learn. Build. Repeat.",
    "Consistency is the key to success."
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[randomIndex];
}

// Show a quote automatically when the page loads
generateQuote();