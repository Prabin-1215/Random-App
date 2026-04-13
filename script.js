const linkBtn = document.getElementById("link-btn");
const challengeBtn = document.getElementById("challenge-btn");
const challengeText = document.getElementById("challenge-text");

linkBtn.addEventListener("click", generateRandomLinks);
challengeBtn.addEventListener("click", generateRandomChallenge);

let lastIndex = -1;

function generateRandomLinks() {
  let randomIndex;

  const myLinks = [

    // 🌐 Your original links
    "https://wouldyourather.app",
    "https://www.youtube.com/@nampex",
    "https://www.youtube.com/@nampax",
    "https://quickdraw.withgoogle.com",
    "https://www.bored.com",

    // 🎨 Fun / Interactive
    "https://neal.fun",
    "https://weavesilk.com",
    "https://thisissand.com",
    "https://radio.garden",

    // 😂 Funny / Weird
    "https://pointerpointer.com",
    "https://cat-bounce.com",
    "https://heeeeeeeey.com",
    "https://thatsthefinger.com",
    "https://www.staggeringbeauty.com",

    // 🧠 Brain / Puzzle
    "https://www.sudoku.com",
    "https://play2048.co",
    "https://www.chess.com/play/computer",
    "https://littlealchemy2.com",
    "https://www.geoguessr.com/free",

    // 🎮 Mini Games
    "https://agar.io",
    "https://slither.io",
    "https://paper-io.com",
    "https://diep.io",
    "https://tetr.io",

    // 📺 Chill / Relax
    "https://asoftmurmur.com",
    "https://rainymood.com",
    "https://pixelthoughts.co",
    "https://noisli.com",

    // 🎲 Random Generators
    "https://randomwordgenerator.com",
    "https://randomcolour.com",
    "https://www.random.org",
    "https://perchance.org",

    // 🌍 Explore
    "https://www.window-swap.com",
    "https://earth.nullschool.net",
    "https://zoomquilt.org",
    "https://www.mapcrunch.com",

    // 🧩 Oddly Satisfying
    "https://lines.chromeexperiments.com",
    "https://mondrianandme.com",
    "https://checkboxrace.com",
    "https://clicking.toys/flip",

    // 🤯 Mind-Blowing / Random
    "https://theuselessweb.com",
    "https://longdogechallenge.com",
    "https://boredbutton.com",
    "https://hackertyper.net",

    // 🐶🐱 Random Cute
    "https://cataas.com/cat",
    "https://random.dog"
  ];

  do {
    randomIndex = Math.floor(Math.random() * myLinks.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;
  window.open(myLinks[randomIndex], "_blank");
}

function generateRandomChallenge() {
  const myChallenges = [

    // 💪 Physical
    "💪 Do 15 jumping jacks",
    "💪 Do 10 push-ups",
    "💪 Hold a plank for 30 seconds",
    "💪 Do 20 squats",
    "💪 Run in place for 1 minute",
    "💪 Stretch your body for 2 minutes",
    "💪 Balance on one foot for 30 seconds",
    "💪 Do 20 high knees",
    "💪 Wall sit for 30 seconds",
    "💪 Do 10 lunges each leg",

    // 🧠 Brain
    "🧠 Name 5 countries in 10 seconds",
    "🧠 Spell 'extraordinary' backwards",
    "🧠 Solve 12 × 8 in your head",
    "🧠 Recall what you ate yesterday",
    "🧠 Think of 3 things you're grateful for",
    "🧠 Count backwards from 50",
    "🧠 Name 5 cities",
    "🧠 Say months in reverse order",
    "🧠 Name 5 animals starting with 'C'",
    "🧠 Think of 3 programming languages",

    // 🎨 Creative
    "🎨 Draw something using only circles",
    "🎨 Write a 2-line poem",
    "🎨 Invent a fake brand name",
    "🎨 Describe your day in 3 emojis",
    "🎨 Create a superhero name",
    "🎨 Imagine a new app idea",
    "🎨 Draw your mood right now",
    "🎨 Write a funny caption",
    "🎨 Describe your life as a movie",
    "🎨 Design a logo idea",

    // 😂 Funny / Weird
    "😂 Talk like a robot for 1 minute",
    "😂 Act like you're in slow motion",
    "😂 Make a weird face for 10 seconds",
    "😂 Try to lick your elbow (good luck)",
    "😂 Walk like a penguin for 30 seconds",
    "😂 Speak without opening your lips",
    "😂 Pretend you're a YouTuber intro",
    "😂 Laugh continuously for 20 seconds",
    "😂 Talk in a fake accent",
    "😂 Act like you're invisible",

    // 📱 Digital / Productive
    "📱 Delete 5 useless photos",
    "📱 Close unnecessary tabs",
    "📱 Organize your desktop",
    "📱 Uninstall one useless app",
    "📱 Clear your downloads folder",
    "📱 Mute notifications for 15 minutes",
    "📱 Click a random picture of something you like",
    "📱 Rename messy files",
    "📱 Clean your gallery for 2 minutes",
    "📱 Remove duplicate files",

    // 🧍 Social
    "🧍 Send 'hello' to a random friend",
    "🧍 Compliment someone",
    "🧍 Reply to an old message",
    "🧍 Call a friend for 2 minutes",
    "🧍 Say thank you to someone",
    "🧍 Upload your clicked picture with a caption",
    "🧍 Text someone you haven't talked to in a while",
    "🧍 Ask someone how their day is",

    // 🧘 Chill
    "🧘 Close your eyes for 1 minute",
    "🧘 Take 10 deep breaths",
    "🧘 Sit quietly for 2 minutes",
    "🧘 Listen to a song fully",
    "🧘 Relax your shoulders consciously",
    "🧘 Do nothing for 60 seconds",
    "🧘 Stretch your neck slowly",

    // 🧩 Random Fun
    "🧩 Write with your non-dominant hand",
    "🧩 Say the alphabet fast",
    "🧩 Clap 20 times quickly",
    "🧩 Spin around 5 times",
    "🧩 Touch your toes without bending knees",
    "🧩 Try to balance something on your head",
    "🧩 Snap your fingers 10 times",

    // 🧠 Mini Challenges
    "🧠 Name 5 animals",
    "🧠 Think of 3 movie names",
    "🧠 Name 5 fruits",
    "🧠 List 3 goals you have",
    "🧠 Think of your favorite place",
    "🧠 Name 3 apps you use daily",

    // 🔥 Slightly Harder
    "🔥 Do 20 push-ups without stopping",
    "🔥 Hold a plank for 1 minute",
    "🔥 Stay silent for 2 minutes",
    "🔥 No phone for 15 minutes",
    "🔥 Clean your room for 5 minutes",
    "🔥 Study something for 10 minutes",

    // 😈 Chaos Mode
    "😈 Talk to yourself like a villain",
    "😈 Pretend you're giving a speech",
    "😈 Act like you're invisible",
    "😈 Dance with no music for 30 seconds",
    "😈 Say random words for 20 seconds",
    "😈 Narrate everything you're doing",
    "😈 Pretend you're in a movie scene",

    "Text your favourite person and tell them you love them",
    "Send regards to the creator of this website @nampex on YouTube",
    "Listen to your favourite song and vibe out for a bit",
    "Dance like no one's watching for 30 seconds",
    "Watch a random YouTube video and enjoy the surprise",
    "Scroll through your photo gallery and reminisce on a random memory"
  ];

  const randomIndex = Math.floor(Math.random() * myChallenges.length);
  const randomChallenge = myChallenges[randomIndex];

  challengeText.innerText = randomChallenge;
}