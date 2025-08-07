const message = {
    intro: [
        "Here is a random thoughtless thought:",
        "Here are some words for you does it make sense?",
        "I'm just going to spill it out!:",
        "Thought scramble!,",
        "Here are some words of utter nonsense:"

    ],
    beginning: [
        "The wizard forgot",
        "A raccoon stole",
        "My grandma once said",
        "Every pineapple dreams of",
        "The clouds whispered",
        "A banana slipped on",
        "Your left sock contains",
        "Nobody expected",
        "The mailbox exploded with",
        "Grandpa danced with",
        "Aliens tuned into",
        "My toaster screamed at",
        "The dog negotiated",
        "Someone Googled",
        "Time travel broke"
  ],
  middle: [
        "a glitter bomb and a kazoo",
        "quantum spaghetti theories",
        "the secret sauce of Mondays",
        "six angry marshmallows",
        "a parade of confused ducks",
        "Wi-Fi powered hamsters",
        "the emotional damage of chairs",
        "a haunted burrito",
        "the algorithm of regret",
        "yesterday’s leftovers",
        "a conspiracy of seagulls",
        "five clones of Nicolas Cage",
        "the sound of awkward silence",
        "a breakdancing potato",
        "a map to Area 52"
  ],
  end: [
        "during karaoke night.",
        "before the apocalypse hit snooze.",
        "on top of Mount Meh.",
        "with zero context.",
        "while screaming 'YOLO!' backwards.",
        "in a llama costume.",
        "without legal consequences.",
        "like a confused ninja turtle.",
        "just to feel something.",
        "under a rain of cheese.",
        "and called it self-care.",
        "as the world politely clapped.",
        "with a mild existential crisis.",
        "and vanished into IKEA.",
        "then blamed it on gravity."
  ]
};


const randomMessage = () => {
    const rIntro = message.intro[Math.floor(Math.random() * message.intro.length)]; 
    const rBeginning = message.beginning[Math.floor(Math.random() * message.beginning.length)];
    const rMiddle = message.middle[Math.floor(Math.random() * message.middle.length)];
    const rEnd = message.end[Math.floor(Math.random() * message.end.length)];

    console.log(rIntro + " " + rBeginning + " " + rMiddle + " " + rEnd); 
};


randomMessage(); 