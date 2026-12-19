
// ==========================================
// OPEN WHEN... — A LITTLE PIECE OF MY HEART
// COMPLETE JAVASCRIPT — UPDATED CHORUS MUSIC
// ==========================================


// ==========================================
// SCREEN NAVIGATION
// ==========================================

const navButtons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    navButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.screen === screenId
        );
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
    }

    // Stop music when leaving Memories
    if (screenId !== "memoriesSection") {
        stopMusic();
    }
}

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.screen);
    });
});


// ==========================================
// MEMORY MUSIC PLAYER — CHORUS ONLY
// ==========================================

const songs = {
    beginning: {
        src: "music/music1.mp3",
        sections: [[58, 95], [151, 185]]
    },

    favorite: {
        src: "music/music2.mp3",
        sections: [[62, 81]]
    },

    adventures: {
        src: "music/music3.mp3",
        sections: [[233, 262]]
    },

    forever: {
        src: "music/music4.mp3",
        sections: [[106, 134]]
    }
};

const audioPlayer = new Audio();

audioPlayer.loop = false;

let currentSong = null;
let currentSectionIndex = 0;
let isPaused = false;
let isChangingSection = false;


// Play or pause a memory song
function playMemorySong(songKey) {
    const song = songs[songKey];

    if (!song) return;

    // If the same photo is clicked, pause or resume
    if (currentSong === songKey) {

        if (isPaused) {
            audioPlayer.play()
                .then(() => {
                    isPaused = false;
                    updateMusicStatus();
                })
                .catch(error => {
                    console.error("Playback error:", error);
                });

        } else {
            audioPlayer.pause();
            isPaused = true;
            updateMusicStatus();
        }

        return;
    }

    // Stop previous song before switching
    audioPlayer.pause();

    currentSong = songKey;
    currentSectionIndex = 0;
    isPaused = false;
    isChangingSection = false;

    audioPlayer.src = song.src;
    audioPlayer.load();

    // Wait until the MP3 is ready
    audioPlayer.addEventListener("loadedmetadata", function startSong() {

        audioPlayer.removeEventListener("loadedmetadata", startSong);

        playCurrentChorus();

    });

}


// Play the current chorus section
function playCurrentChorus() {
    if (!currentSong) return;

    const song = songs[currentSong];
    const section = song.sections[currentSectionIndex];

    if (!section) {
        stopMusic();
        return;
    }

    isChangingSection = true;

    // Jump to the chorus starting timestamp
    audioPlayer.currentTime = section[0];

    audioPlayer.play()
        .then(() => {
            isChangingSection = false;
            isPaused = false;
            updateMusicStatus();
        })
        .catch(error => {
            console.error("Chorus playback error:", error);

            isChangingSection = false;
            isPaused = true;
            updateMusicStatus();
        });
}


// Automatically move to the next chorus section
audioPlayer.addEventListener("timeupdate", () => {

    if (!currentSong || isPaused || isChangingSection) return;

    const song = songs[currentSong];
    const section = song.sections[currentSectionIndex];

    if (section && audioPlayer.currentTime >= section[1]) {

        currentSectionIndex++;

        if (currentSectionIndex < song.sections.length) {
            playCurrentChorus();
        } else {
            stopMusic();
        }
    }

});


// Stop music completely
function stopMusic() {
    audioPlayer.pause();

    audioPlayer.currentTime = 0;

    currentSong = null;
    currentSectionIndex = 0;
    isPaused = false;
    isChangingSection = false;

    updateMusicStatus();
}


// Update music status
function updateMusicStatus() {
    const indicator = document.getElementById("musicStatus");

    if (!indicator) return;

    if (!currentSong) {
        indicator.textContent = "♫ No music playing";

    } else if (isPaused) {
        indicator.textContent = "♫ Music paused";

    } else {
        indicator.textContent = "♫ Playing your memory song";
    }
}


// Connect music to memory cards
document.querySelectorAll(".memory-card").forEach(card => {

    card.addEventListener("click", () => {
        playMemorySong(card.dataset.song);
    });

    // Keyboard support
    card.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            playMemorySong(card.dataset.song);
        }

    });

});


// Stop when the MP3 finishes
audioPlayer.addEventListener("ended", () => {
    stopMusic();
});


// Stop music when the website is closed
window.addEventListener("beforeunload", () => {
    audioPlayer.pause();
});


// ==========================================
// OPEN WHEN LETTERS
// ==========================================

// These messages are stored in JavaScript.
// Cards will be automatically created inside lettersGrid.

const letters = {

    miss: {
        icon: "🥺",
        subtitle: "A little reminder that I'm always here.",
        title: "When You Miss Me 🥺",
        content: `
Babab, if you're reading this because you miss me, I want you to know nga I miss you too. More than you probably realize.

I know there are times nga dili ta magkuyog, and I wish I could just be beside you, hug you, hold your hand, and tell you everything is okay.

I may not always be physically there, but please remember nga naa ra ko diri. Even when we're busy, even when we don't talk every second, my love for you doesn't change.

I hope you never doubt how much you mean to me. You're someone I always want to come home to.

I love you so much, babab. Hangtod sa sunod nato nga pagkita, imagine nga gihatagan tika og tight hug. ❤️
`
    },

    sad: {
        icon: "😢",
        subtitle: "You don't have to be okay all the time.",
        title: "When You're Sad 😢",
        content: `
Babab, I wish I could take away whatever is making you sad right now.

I know I can't fix everything, and I know there are problems nga even I cannot solve for you. But please remember nga you don't have to face everything alone.

It's okay to cry. It's okay to feel tired. It's okay if today isn't your best day. You don't have to pretend nga okay ra ka when you're really not.

I want you to feel safe telling me what you're feeling. I will listen, even if you repeat the same story many times. I won't get tired of understanding you.

Please be gentle with yourself, babab. You're doing better than you think.

I love you, especially on the days when you find it difficult to love yourself. ❤️
`
    },

    happy: {
        icon: "🌷",
        subtitle: "Your happiness makes me happy too.",
        title: "When You're Happy 🌷",
        content: `
Babab, I hope you're smiling while reading this!

I love seeing you happy. Even the smallest things that make you smile make me happy too.

I hope you never stop enjoying the little things in life. You deserve every beautiful moment, every good news, every achievement, and every reason to smile.

I want to celebrate with you, whether it's something big or something simple. I want to hear your stories, your random thoughts, and all the things that made your day.

Please don't ever think that your happiness is something small to me. Your happiness matters to me.

Keep smiling, babab. I hope I can be one of the reasons behind that smile for a very long time.

I love seeing you happy. Always. ❤️
`
    },

    hug: {
        icon: "🤗",
        subtitle: "Imagine my arms around you.",
        title: "When You Need a Hug 🤗",
        content: `
Come here, babab. If I could, I would hug you right now and hold you for as long as you need.

No explanations needed. No need to say anything. Just rest for a while and let yourself breathe.

I know life can be overwhelming sometimes. There are days when everything feels heavy, and all you want is someone who will make you feel that you're not alone.

I may not always know the perfect words to say, but I will always try to make you feel loved and appreciated.

I hope this little letter reminds you that someone loves you very much.

Imagine me hugging you tightly and whispering, "It's okay, babab. I'm here." ❤️
`
    },

    sleep: {
        icon: "🌙",
        subtitle: "Rest your mind and heart tonight.",
        title: "When You Can't Sleep 🌙",
        content: `
Babab, why are you still awake? HAHAHA.

I hope you're not overthinking too much tonight. Whatever happened today, you can rest now.

You don't need to figure everything out before sleeping. Tomorrow is another day, and you can take things one step at a time.

I wish I could be beside you, holding your hand until you fall asleep.

I hope your mind becomes peaceful and your heart feels lighter tonight.

Always remember nga you're loved, you're important, and you're never a burden to me.

Good night, babab. Sleep well and dream sweetly. I love you. ❤️
`
    },

    overthink: {
        icon: "❤️",
        subtitle: "Let's choose understanding over worrying.",
        title: "When You Overthink ❤️",
        content: `
Babab, please take a deep breath first.

I know sometimes your mind makes you think about things that haven't even happened. Sometimes you worry about small things, and sometimes you question yourself.

But I want you to remember nga you don't have to overthink everything when it comes to us.

If something bothers you, tell me. If something makes you uncomfortable, let's talk about it. I would rather understand what you're feeling than let you keep everything to yourself.

I won't promise that we'll never have misunderstandings. We're both human, and we'll have days nga dili ta magkasinabot.

But I want us to keep choosing communication, understanding, and patience.

Babab, I choose you. Not only on easy days, but also on difficult ones.

You are loved. Please never forget that. ❤️
`
    },

    anniversary: {
        icon: "💍",
        subtitle: "A little letter for our special day.",
        title: "Our Anniversary 💍",
        content: `
Happy anniversary, babab! ❤️

Another beautiful chapter with you, and honestly, I'm still thankful nga ikaw akong kauban ani nga journey.

Thank you for staying, for understanding me, for loving me, and for making ordinary days feel special.

I know we're not perfect. We have our own differences, mistakes, and misunderstandings. But despite all of that, I'm still happy that I get to experience life with you.

I love our random conversations, our little jokes, our memories, and even the simple moments nga kita ra duha.

I don't know exactly what the future holds, but I hope we continue growing together. I hope we achieve our dreams, support each other, and create more memories.

Thank you for being my person, babab.

If I could choose again, I would still choose you.

Happy anniversary. I love you so much. ❤️
`
    },

    enough: {
        icon: "🥺",
        subtitle: "You are already worthy of love.",
        title: "When You Feel You're Not Enough 🥺",
        content: `
Babab, I hope you see yourself the way I see you.

I know there are times when you compare yourself to others or feel like you're not doing enough.

But please don't be too hard on yourself.

You don't need to be perfect to deserve love. You don't need to have everything figured out. You don't need to change yourself just to prove that you're worthy.

I love you as a person, not because of what you can do or what you can give me.

Even on your tired days, even when you make mistakes, even when you feel lost, you are still someone worth loving and appreciating.

I hope you never forget how special you are to me.

You're enough, babab. More than enough.

I love you, always. ❤️
`
    }

};


// ==========================================
// GENERATE THE 8 LETTER CARDS
// ==========================================

const lettersGrid = document.getElementById("lettersGrid");

const openedLettersKey = "open_when_opened_letters";

let openedLetters = [];

try {
    openedLetters = JSON.parse(
        localStorage.getItem(openedLettersKey) || "[]"
    );

    if (!Array.isArray(openedLetters)) {
        openedLetters = [];
    }

} catch (error) {
    openedLetters = [];
}


function createLetterCards() {
    if (!lettersGrid) return;

    lettersGrid.innerHTML = "";

    Object.entries(letters).forEach(([key, letter]) => {

        const card = document.createElement("div");

        card.className = "letter-card";
        card.dataset.letter = key;
        card.tabIndex = 0;
        card.setAttribute("role", "button");

        card.innerHTML = `
            <div class="letter-card-icon">${letter.icon}</div>
            <h3>${letter.title}</h3>
            <p>${letter.subtitle}</p>
            <span class="letter-status">
                ${openedLetters.includes(key) ? "✓ Opened" : "♡ Open me"}
            </span>
        `;

        if (openedLetters.includes(key)) {
            card.classList.add("opened");
        }

        card.addEventListener("click", () => {
            openLetter(key);
        });

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLetter(key);
            }

        });

        lettersGrid.appendChild(card);
    });
}


// ==========================================
// LETTER MODAL
// ==========================================

const letterModal = document.getElementById("letterModal");

const letterTitle = document.getElementById("letterTitle");
const letterBody = document.getElementById("letterBody");
const letterIcon = document.getElementById("letterIcon");
const letterSubtitle = document.getElementById("letterSubtitle");


function openLetter(letterKey) {
    const letter = letters[letterKey];

    if (!letter || !letterModal) return;

    letterTitle.textContent = letter.title;
    letterBody.textContent = letter.content.trim();
    letterIcon.textContent = letter.icon;
    letterSubtitle.textContent = letter.subtitle;

    // Show the modal
    letterModal.classList.add("show");

    // Save opened letter
    if (!openedLetters.includes(letterKey)) {

        openedLetters.push(letterKey);

        localStorage.setItem(
            openedLettersKey,
            JSON.stringify(openedLetters)
        );
    }

    createLetterCards();
    updateLetterProgress();
}


function closeLetter() {
    if (letterModal) {
        letterModal.classList.remove("show");
    }
}


if (letterModal) {

    letterModal.addEventListener("click", event => {

        if (event.target === letterModal) {
            closeLetter();
        }

    });

}


// ==========================================
// LETTER PROGRESS
// ==========================================

function updateLetterProgress() {

    const totalLetters = Object.keys(letters).length;
    const openedCount = openedLetters.length;

    const progressText = document.getElementById("progressText");
    const progressFill = document.getElementById("progressFill");
    const finalSurprise = document.getElementById("finalSurprise");

    if (progressText) {
        progressText.textContent =
            `${openedCount} / ${totalLetters} opened`;
    }

    if (progressFill) {
        progressFill.style.width =
            `${(openedCount / totalLetters) * 100}%`;
    }

    if (finalSurprise) {

        if (openedCount >= totalLetters) {
            finalSurprise.classList.remove("hidden");
        } else {
            finalSurprise.classList.add("hidden");
        }

    }

}


// ==========================================
// FINAL SURPRISE
// ==========================================

const surpriseModal = document.getElementById("surpriseModal");


function openSurprise() {

    if (
        openedLetters.length >= Object.keys(letters).length &&
        surpriseModal
    ) {
        surpriseModal.classList.add("show");
    }

}


function closeSurprise() {

    if (surpriseModal) {
        surpriseModal.classList.remove("show");
    }

}


if (surpriseModal) {

    surpriseModal.addEventListener("click", event => {

        if (event.target === surpriseModal) {
            closeSurprise();
        }

    });

}


// ==========================================
// FLOATING HEARTS
// ==========================================

function createFloatingHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    const heartSymbols = ["♡", "♥", "💕", "💗"];

    heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createFloatingHeart, 1000);


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

createLetterCards();

updateLetterProgress();

updateMusicStatus();

console.log("Open When... website loaded successfully! 💙");
