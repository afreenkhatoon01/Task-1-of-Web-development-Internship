const quotes=["Believe you can and you're halfway there.",

    "Every day is a second chance.",

    "Do something today that your future self will thank you for.",

    "Difficult roads often lead to beautiful destinations.",

     "Happiness is not by chance, but by choice.",

    "The secret of getting ahead is getting started.",

    "Dream big and dare to fail.",

     "Don’t watch the clock; do what it does. Keep going.",

    "Great things never come from comfort zones.",

    "Your limitation—it’s only your imagination."
];

function generateQuote(){
    const randomIndex=Math.floor(Math.random()*quotes.length);
    alert (quotes [randomIndex]);
}
   
