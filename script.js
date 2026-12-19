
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
        subtitle: "No matter how far we are, my heart stays with you.",
        title: "When You Miss Me 🥺",
        content: `
Hiiii, babab. 🥺

Mingaw na pud ka nako? If you're reading this because you miss me, I want you to know nga mingaw pud kaayo ko nimo. I wish I could be beside you right now, hold your hands, and give you the longest hug. If only I could magically appear beside you, dugay na unta tika gi-hug. HAHAHA.

Kabalo ka, usahay makahuna-huna ko kung unsa kaha ka nice kung pwede lang ta magkuyog whenever we want. Kanang dili na kinahanglan maghulat nga free ta pareho, dili na kinahanglan magpaabot sa sunod nga pagkita, ug dili na kinahanglan mag-goodbye after spending time together. Gusto ko nga naa lang ko sa imong tapad, even during the most ordinary days.

I miss the little things about you. I miss talking to you about random things, hearing your stories, laughing with you, and even those moments nga wala tay klarong topic pero padayon gihapon ta og storya. Sometimes it's not even about doing something special. Sometimes, I just want to be with you. Kanang magtapad lang ta, magtan-aw og something, or magstorya hangtod dili na nato mabantayan ang oras.

I know there are days nga dili ta magkuyog. Naa tay kaugalingong responsibilities, things to do, and moments nga busy ta. But please, never think nga kung dili ta magkausap every minute, nag-usab na akong feelings para nimo. Dili man kinahanglan nga pirmi ta magstorya para lang mahibaw-an nato nga naa gihapon ang love.

Even on the quiet days, ikaw gihapon akong person. Even when I'm doing something else, naa gihapon moments nga kalit lang tika mahunahunaan. Makakita kog something nga murag ganahan ka, unya ikaw dayon akong mahinumduman. Makadungog kog kanta, unya ikaw dayon akong ma-associate. It's funny how even the smallest things remind me of you.

Babab, I hope you never feel nga ikaw ra ang mingawon. I wish you could see how much I look forward to seeing you again. Kanang excitement nga hapit na ta magkita, kanang feeling nga finally, makita na pud nako akong favorite person. I want more of those moments with you.

If ever you're having a lonely day, please don't hesitate to tell me. Dili kinahanglan nga magpaka-strong ka pirmi. You can tell me that you miss me. You can tell me that you want my attention. You can tell me that you just need someone to talk to. I don't want you to feel nga kinahanglan nimo taguon imong feelings.

I want to keep making you feel nga naa kay someone nga willing maminaw ug mohatag og time para nimo. Someone you can run to when you need comfort, someone you can share your happiness with, and someone nga pwede nimo storyahan bisan unsa pa na ka-random.

Someday, I hope we won't have to miss each other from a distance as often. I hope we'll have more time together, more dates, more pictures, more hugs, and more memories nga atong balik-balikon og kataw-an. I look forward to those days, babab.

For now, imagine nga naa ko sa imong tapad. Gi-hug tika og hugot, akong kamot naa sa imong likod, unya dili sa tika buhian. HAHAHA.

If I could whisper something to you right now, it would be this:

"Mingaw pud ko nimo, love. Please don't forget nga naa ra ko diri. I love you, and I'm looking forward to the next time nga magkita ta."

I love you so much, babab. Amping pirmi ha? Hangtod sa sunod nato nga pagkita, dala-dala lang akong hug.

Always yours. ❤️
`
    },

    sad: {
        icon: "😢",
        subtitle: "You can always be honest about how you feel with me.",
        title: "When You're Sad 😢",
        content: `
Babab, come here sa. 🥺

I don't know exactly what happened or unsay nakapabug-at sa imong heart karon, pero gusto nako nga makahibaw ka nga dili ka nag-inusara. I wish I could be beside you right now, hold your hands, wipe your tears, and give you the longest hug nga akong mahatag.

Una sa tanan, please don't force yourself to be okay immediately. Dili kinahanglan nga pirmi ka happy. Dili kinahanglan nga every day productive ka, every day strong ka, or every day naa kay energy para sa tanan. You're human, babab. Kapoyon pud ka, masakitan pud ka, ma-disappoint pud ka, and sometimes you'll have days nga dili gyud nimo feel ang tanan.

And that's okay.

If you feel like crying, then cry. Ayaw pugngi imong luha just because you think you need to be strong. If you want to rest, then rest. If you don't want to talk for a while, okay ra. You don't have to explain every little thing just to deserve understanding.

I want you to know nga safe ka nga mahimong honest sa akoa. You don't need to pretend nga okay ra ka just because you don't want me to worry. I would rather know what you're really feeling than see you silently struggling while telling me nga okay ra ang tanan.

Babab, if you have a problem, you can share it with me. Even if I don't have the perfect solution, I can listen. Even if I don't fully understand it at first, I can try. Even if you need to repeat the same story many times, I won't make you feel bad for expressing yourself.

Dili ko gusto nga mahadlok ka mahimong vulnerable sa akoa. I don't want you to think nga less lovable ka when you're sad, emotional, or having a difficult time. You don't have to show me only your best side. I want to know the real you, including the days when you feel weak.

And please, babab, don't be too hard on yourself. Kabalo ko nga usahay daghan kaayo kag expectations sa imong kaugalingon. You want to do well, you want to make things right, and you want to make everyone happy. But remember nga dili nimo responsibility nga ma-please ang tanan.

You are allowed to make mistakes. You are allowed to learn slowly. You are allowed to change your mind. You are allowed to choose yourself sometimes. Dili pasabot nga selfish ka kung magpahulay ka or kung unahon nimo imong peace.

I hope you give yourself the same kindness nga imong ginahatag sa ubang tawo. Kung ang imong friend masakitan, surely comforton nimo siya. Kung naay tawo nga kapoy na, surely ingnon nimo nga pahuway sa. So please, do those things for yourself too.

I want you to remember how proud I am of you. Maybe there are things nga wala pa nimo na-achieve, maybe naa kay mga plano nga wala pa nahitabo, or maybe feel nimo nga napag-iwanan ka sa uban. But babab, your journey is your own. Dili kinahanglan nga magdali ka para lang makasabay sa tanan.

And about us, please don't ever think nga kinahanglan nimo taguon imong sadness para lang dili ko ma-bother. I want to be part of your life, not only during the exciting moments but also during the days when everything feels heavy. I want us to learn how to comfort each other and understand each other better.

I can't promise nga mawala dayon tanan nimong problema. I can't promise nga naa koy answer sa tanan. But I can promise nga maningkamot ko nga paminawon ka, sabton ka, ug dili i-invalidate imong feelings. I want to love you with patience, not only with sweet words.

So for now, take your time, babab. Drink some water, breathe slowly, and give yourself a little rest. Dili kinahanglan masulbad tanan karon. One step at a time lang sa.

And if nobody has reminded you today, let me be the one to say this:

Proud kaayo ko nimo. Thank you for continuing even when things are difficult. Thank you for trying, even on days nga wala kay gana. You are doing better than you think.

I love you, babab. Not only when you're smiling, but also when you're crying. Not only when you're confident, but also when you're doubting yourself.

You're allowed to have bad days. I'll still love you through them.

Come here, another hug sa. ❤️
`
    },

    happy: {
        icon: "🌷",
        subtitle: "Your happiness will always matter to me.",
        title: "When You're Happy 🌷",
        content: `
HIIII, MY HAPPY BABAB! 🌷❤️

I hope nag-smile ka karon while reading this. HAHAHA. If you're having a really good day, then I want you to enjoy every second of it. I hope you know nga malipay pud kaayo ko whenever I know nga happy ka.

You know what, babab? One of my favorite things is seeing you genuinely happy. Kanang makita nako nga excited ka sa usa ka butang, kanang mag-share ka sa imong mga stories, kanang magkatawa ka tungod sa something nga para sa uban simple ra pero para nimo special kaayo. Those little moments mean a lot to me.

I hope you never lose that happiness. I hope you never stop being excited about the little things. I hope you continue finding reasons to smile, even in ordinary days. You deserve beautiful moments, good news, achievements, and opportunities that make you feel proud of yourself.

And please, don't feel guilty for being happy. You deserve to enjoy life. You deserve to celebrate your achievements. You deserve to treat yourself, rest, laugh loudly, take pictures, explore new things, and create memories that make your heart full.

If something good happened today, I want to hear about it. Tell me everything, babab! Even the smallest details. I want to know what made you smile, what made you excited, and what happened that made your day special. I don't care if you tell the story many times. If it makes you happy, then I would love to hear it.

I want to be someone you can share your good news with. Kanang first person nga imong ganahan storyahan when something exciting happens. I want to celebrate your wins, no matter how big or small they are.

If you achieved something today, I'm proud of you. If someone appreciated you, I'm happy that you received the recognition you deserve. If you finally did something you've been wanting to do for a long time, then congratulations, my love! You deserve that moment.

And babab, I hope you continue believing in yourself. Ayaw hunong sa imong mga dreams just because things become difficult sometimes. I want to see you grow into the person you've always wanted to become. I want to see you reach your goals, discover your strengths, and experience the things you've always dreamed about.

I also hope nga dili nimo kalimtan ang pag-enjoy sa present while working for your future. Sometimes, we're so focused on what's next that we forget to appreciate what's already happening. So please, take pictures, keep memories, laugh with the people you love, and enjoy the little moments.

And selfishly, I hope I get to be part of many of those moments. Gusto ko nga naa koy memories with you nga someday atong balikan unya magkatawa ta. I want more random dates, spontaneous pictures, silly conversations, and simple days nga mahimong special just because we're together.

I hope you know nga dili lang imong sad moments akong gusto ma-share. I want your happiness too. I want to know when you're excited, when you're proud, when you're nervous about something good, and when you're having the best day ever.

You don't have to tone down your happiness around me. Be excited. Be talkative. Be silly. Share your little victories. I love seeing that side of you.

If I were beside you right now, I would probably tease you first, then give you a kiss and tell you how pretty your smile is. HAHAHA. And then I would ask you to tell me again what made you so happy.

So enjoy today, babab. Keep smiling. Keep being yourself. Never think that your happiness is too small or unimportant to share with me.

I hope life gives you more reasons to smile, and I hope I get to witness many of them.

I'm so happy that you're in my life. I'm proud of you, I'm thankful for you, and I'm always cheering for you.

I love you, my favorite person. Keep that beautiful smile. 🌷❤️
`
    },

    hug: {
        icon: "🤗",
        subtitle: "If I were there, I would hold you until you felt better.",
        title: "When You Need a Hug 🤗",
        content: `
Babab, come here. HUG SA TA. 🤗❤️

If you're reading this because you need a hug, I wish I could be beside you right now. Gusto kaayo tika i-hug og hugot, kanang dili sa tika buhian. I would let you rest your head on my shoulder, wrap my arms around you, and stay there for as long as you need.

Sometimes, words aren't enough. Usahay dili nato kinahanglan og advice, explanation, or solution. Sometimes, we just need someone nga naa ra sa atong tapad. Someone who makes us feel safe, someone who listens without judging, and someone who reminds us nga dili ta nag-inusara.

And I want to be that kind of person for you, babab.

Kabalo ko nga naa gyud mga adlaw nga murag kapoy na kaayo ang tanan. Daghan kag gihunahuna, daghan kag buhaton, and sometimes you don't even know how to explain what you're feeling. Basin gusto lang nimo mohilak, magpuyo sa hilom, or magpahuway sa kadali from everything happening around you.

If that's how you feel right now, it's okay. You don't need to force yourself to smile. You don't need to act like everything is fine. You can just be yourself with me.

I want you to feel nga dili ka kinahanglan magpakitang-tao sa akoa. Dili kinahanglan nga pirmi ka cheerful or sweet. You can be quiet. You can be tired. You can have a bad mood. You can tell me that you need some time. I want us to understand each other even during those moments.

If I were there, basin akong kuptan imong kamot and ask you, "Okay ra ka, love?" Then I would listen to whatever you want to tell me. If you want to talk, I'll listen. If you want to cry, I'll hold you. If you don't want to say anything, I'll stay beside you.

I don't want you to feel that your emotions are too much for me. Dili ka burden tungod kay naa kay bad days. Dili ka samok tungod kay nanginahanglan ka og attention. And you don't have to apologize for needing comfort.

Babab, you deserve to be loved gently. Deserve nimo nga paminawon ka, respetuhon imong feelings, ug sabton ka. I hope I can keep learning how to give you the kind of love nga makapafeel nimo og security and peace.

And if ever naa koy nabuhat nga nakapasakit nimo, I hope you can tell me. I don't want to ignore your feelings or make you think nga wala koy pake. I want to understand what hurt you and learn from it. I know I won't always get everything right, but I want to keep trying.

Please remember nga dili nimo kinahanglan sulbaron tanan karong adlawa. Pahuway sa, babab. You can take a break. You can breathe. You can slow down. Your worth is not measured by how much you accomplish in one day.

I hope this little letter feels like a warm hug. Imagine nga naa ko sa imong tapad, akong arms wrapped around you, unya gi-whisperan tika:

"Okay ra, babab. Pahuway sa. Naa ra ko diri. You don't have to carry everything alone. I'm proud of you, and I love you so much."

I wish I could make that hug real right now. Until then, please accept this very, very tight virtual hug.

One more hug before you go. And another kiss on your forehead. HAHAHA.

I love you, babab. Always remember nga deserve nimo ang love nga gentle, patient, and sincere.

Sending you the biggest hug. 🤗❤️
`
    },

    sleep: {
        icon: "🌙",
        subtitle: "Let the worries wait. You deserve some rest.",
        title: "When You Can't Sleep 🌙",
        content: `
Hiiii, my babab. 🌙

Why are you still awake, hmm? HAHAHA. Is your mind busy again? Daghan na pud kag gihunahuna? Or dili lang gyud ka katulog? Whatever the reason is, I hope this little letter can make your night feel a little lighter.

First, take a deep breath, love. Hinay-hinay lang. Relax your shoulders, close your eyes for a moment, and let yourself rest. You don't need to figure everything out tonight. Dili kinahanglan nga makakita kag answer sa tanan nimong questions before ka matulog.

Kabalo ko nga usahay lisod kaayo katulog kung daghan kaayo kag gihunahuna. Kanang naa kay madumduman nga nahitabo earlier, naa kay gikabalak-an for tomorrow, or naa kay mga thoughts nga balik-balik sa imong mind. And sometimes, the more you try to sleep, the more ka magmata.

But babab, please remember nga you deserve rest. Dili nimo kinahanglan magpabiling awake just because naa kay wala pa nahuman. You can continue tomorrow. You can think about those things when you have more energy. Tonight, give yourself permission to pause.

I wish I could be beside you right now. Maybe I would ask you to put your phone down, then I would hold you close until you feel sleepy. Basin magstorya ta gamay, share some random thoughts, or magkatawa sa mga silly things until your eyes start closing. HAHAHA.

And if you were already sleepy, I would probably tell you to stop scrolling and sleep na gyud. But since this is a letter, at least let me remind you to take care of yourself.

I hope you know nga proud ko nimo for everything you've been doing. Even if you don't notice your progress, even if you feel like you're not doing enough, I see someone who keeps trying. Someone who has dreams, responsibilities, and a heart that deserves a peaceful night.

Ayaw kaayo kabalaka sa ugma, babab. We can't control everything that will happen, and that's okay. What matters is that we do our best with what we have today. Tomorrow is another chance to try again.

If something went wrong today, it doesn't mean your whole life is going wrong. If you made a mistake, it doesn't mean you're a failure. If you didn't finish everything, it doesn't mean you're lazy. You're allowed to have unfinished days. You're allowed to rest.

And please don't use the quietness of the night to doubt how loved you are. Just because I'm not physically beside you doesn't mean you're forgotten. I hope you always feel secure knowing that you matter to me.

I want us to have many peaceful nights together someday. Kanang magtapad ta, magstorya about our day, share our little plans, and eventually fall asleep without worrying about anything for a while. I look forward to those simple moments more than you know.

For now, imagine nga gi-hug tika from behind, akong chin naa sa imong shoulder, then I whisper:

"Good night, babab. You did enough today. You deserve to rest. Tomorrow, we'll try again. For now, close your eyes and let yourself sleep. I love you."

So please, drink a little water if you need to, make yourself comfortable, and get some rest.

Good night, my favorite person. Sweet dreams, babab. I hope your sleep is peaceful and your heart feels safe.

I love you. Sleep well, my love. 🌙❤️
`
    },

    overthink: {
        icon: "❤️",
        subtitle: "Please don't let your fears convince you that you're unloved.",
        title: "When You Overthink ❤️",
        content: `
Babab, please read this slowly, okay? ❤️

I know sometimes your mind can become too noisy. Kanang bisan wala pa nahitabo, daghan na kaayo kag gihunahuna. You start asking yourself questions, remembering little details, and wondering if something is wrong. Sometimes, even the smallest things can make you worry.

If that's happening right now, I want you to pause for a moment.

Take a breath, babab. You don't have to believe every negative thought that enters your mind. Sometimes, our fears make situations look worse than they really are. Sometimes, we assume things without knowing the full story. And sometimes, we hurt ourselves by imagining problems that haven't even happened.

Please don't be too hard on yourself.

I want you to know nga dili nimo kinahanglan mag-guess pirmi kung unsa akong gibati. If something is bothering me, I want us to learn to communicate about it. I don't want you to spend the whole day worrying and creating different possibilities in your head when you can simply talk to me.

You can ask me questions. You can tell me when something makes you uncomfortable. You can tell me when you need reassurance. I don't want you to feel embarrassed for needing clarity. Being in a relationship doesn't mean nga kinahanglan nato basahon ang hunahuna sa usag usa. We need to communicate, listen, and understand.

And babab, please remember that my love shouldn't make you feel like you have to compete for attention or prove that you're worth choosing. You don't need to become someone else just to be loved. I want you to feel comfortable being yourself.

I know I am not perfect. There may be times nga dili nako ma-express akong feelings properly, times nga busy ko, or times nga dili nako dayon mahibaw-an unsay imong gina-feel. But I want you to know nga willing ko makigstorya and listen. I want us to fix misunderstandings instead of allowing silence and assumptions to make them bigger.

If ever something I do makes you doubt yourself, please tell me. I don't want to dismiss your feelings. I want to understand why something hurts you and what we can do better. Your feelings matter, even when we see things differently.

But I also want you to remember nga you have a life outside our relationship, and I want you to enjoy it. Spend time with your friends, focus on your dreams, do the things that make you happy, and keep growing as your own person. You don't have to lose yourself just to maintain a relationship.

You are still you, babab. You have your own goals, interests, strengths, and beautiful qualities. I hope you never forget those things whenever insecurity tries to make you feel small.

Please don't compare yourself to other girls. Dili nimo kinahanglan mahimong parehas nila. You have your own beauty, your own personality, and your own way of making people feel special. I fell in love with you as you are, and I want you to keep appreciating yourself too.

And if your mind starts telling you that you're not enough, remember this: you don't need to be perfect to deserve love. You don't need to look perfect every day. You don't need to have everything figured out. You don't need to be happy all the time.

You are allowed to grow while being loved.

I hope we continue building a relationship where we can talk honestly, apologize when needed, understand each other, and choose to improve together. I don't want us to be perfect. I want us to be genuine.

So whenever you start overthinking, remember nga pwede ra ta magstorya. You don't have to fight every thought alone. Let's understand things together, one conversation at a time.

I love you, babab. Please be gentle with yourself. You're more than enough as the person you are.

Now stop overthinking for a little while and accept this virtual forehead kiss. MWA! ❤️
`
    },

    anniversary: {
        icon: "💍",
        subtitle: "Another chapter with my favorite person.",
        title: "Our Anniversary 💍",
        content: `
HAPPY ANNIVERSARY, MY BABAB! 💙🥺

Look at us. Another chapter, another set of memories, another reason to be thankful that we found each other. I honestly don't know how to put everything I feel into words, but I want to try because you deserve to hear how much you mean to me.

Babab, thank you. Thank you for being part of my life. Thank you for the time, effort, patience, understanding, and love that you give me. Thank you for the random conversations, the laughs, the little updates, the sweet moments, and even the ordinary days that become special because you're there.

Sometimes, I think about how beautiful it is that out of all the people we could have met, somehow our paths crossed. We started creating our own memories, learning about each other, discovering each other's habits, and building something that is ours. And honestly, I'm grateful for that.

I know our relationship isn't always going to be perfect. We are two different people with different thoughts, feelings, and experiences. There will be misunderstandings, disagreements, and days when things won't go exactly how we want them to. But I hope we never forget that we're on the same team.

I don't want us to fight against each other. I want us to work through things together. I want us to learn how to listen even when it's difficult, understand each other even when we disagree, and apologize when we make mistakes. I want us to grow, not just as individuals, but also as partners.

Thank you for staying patient with me, especially during moments when I don't know how to explain myself properly. Thank you for accepting my silly side, my random thoughts, and my corny jokes. HAHAHA. I hope I also make you feel loved, appreciated, and understood.

If there is one thing I want you to remember today, it's that I don't take you for granted. I appreciate the little things you do, even those things nga basin para nimo normal ra. I notice the effort you give, the way you care, and the little ways you show your love.

I hope we never get tired of making each other feel special. Dili kinahanglan mahal nga gifts or grand surprises every time. Sometimes, a simple message, a sincere apology, a thoughtful question, or a few minutes spent together can mean so much.

I want more memories with you. More pictures nga atong balik-balikon, more dates nga dili nato gusto mahuman, more random adventures, more late-night conversations, more laughter, and more moments nga makapahinumdom nato kung nganong special atong relationship.

I want to support you as you chase your dreams. I want to celebrate your achievements and encourage you when things become difficult. I want to see you become the person you dream of becoming, and I hope I can be someone who adds happiness and support to your journey.

And I hope you do the same for me. Let's keep encouraging each other. Let's keep learning. Let's keep making room for each other's growth. I want a relationship where we can both become better without feeling that we need to stop being ourselves.

Babab, thank you for choosing to share your time and heart with me. I may not always have the perfect words, and I may not always know the perfect thing to do, but I want my actions to show you that I genuinely care.

If I could go back to the beginning, knowing everything we would experience together, I would still want to get to know you. I would still want to hear your stories, make you laugh, and create these memories with you.

Happy anniversary, my love. I hope this is not the last chapter of our story but another beginning of many beautiful ones.

More memories, more laughter, more understanding, and more love for us.

I love you so much, babab. Thank you for being you. Always remember that you are one of the most special parts of my life.

Happy anniversary to us. 💍💙
`
    },

    enough: {
        icon: "🥺",
        subtitle: "You never have to be perfect to be loved.",
        title: "When You Feel You're Not Enough 🥺",
        content: `
Hi, my babab. ❤️

If you're reading this because you're feeling like you're not enough, I want you to stop for a moment and listen to me.

You are enough.

I know that sometimes you might look at yourself and notice all the things you wish you could change. Maybe you compare yourself to other people. Maybe you feel like you're behind, or maybe you think you should be doing more, looking better, or becoming someone different.

But babab, please don't let those thoughts make you forget your worth.

You are not a competition. You don't have to be better than someone else to be valuable. You don't have to look like someone else to be beautiful. You don't have to achieve everything immediately to be successful. And you don't have to become perfect just to deserve love.

I wish you could see yourself through my eyes sometimes. Not because I think you're flawless, but because I hope you could appreciate the things about yourself that you sometimes overlook.

I hope you notice your kindness, your effort, your personality, your little habits, and the way you make ordinary moments feel special. I hope you recognize that you have qualities that cannot simply be measured by appearance, achievements, or other people's opinions.

Babab, please don't be cruel to yourself. Dili nimo deserve nga ikaw mismo ang pirming mag-down sa imong kaugalingon. I know you have things you want to improve, and that's okay. We all do. But improving yourself should come from wanting to grow, not from believing that you're unworthy as you are.

You can grow and still appreciate yourself today. You can have goals and still be proud of your current progress. You can make mistakes and still be someone deserving of kindness.

And when it comes to us, I don't want you to feel nga kinahanglan nimo i-prove imong worth para lang higugmaon tika. You don't have to compete with anyone. You don't have to change your entire personality just to keep me interested. You don't have to hide your imperfections because you're afraid I might see them.

I want us to be honest with each other. I want us to talk about our insecurities, our fears, and the things that make us feel uncomfortable. I want us to help each other feel secure through our words and actions.

I know I also have things to improve. I'm not perfect, babab. There will be moments when I make mistakes or fail to express myself the way I should. But I want to keep learning how to love you better. I want to be more understanding, more patient, and more mindful of your feelings.

Please remember that your value doesn't disappear on days when you feel unattractive, unproductive, or unsure of yourself. You are still the same person worthy of respect and love.

If you don't feel confident today, that's okay. I'll remind you until you start believing it yourself. If you feel like you're falling behind, I'll remind you that your journey has its own pace. If you feel like you haven't accomplished enough, I'll remind you of how far you've already come.

I want you to become someone you're proud of, but I also want you to enjoy being who you are right now. Don't spend your whole life waiting for a future version of yourself before allowing yourself to feel beautiful, happy, and loved.

And babab, please never think nga ang imong value nakadepende sa akong attention alone. You are already a whole person with your own dreams, strengths, and identity. I want to be part of your life while you continue discovering and appreciating yourself.

You deserve love that respects you. You deserve patience. You deserve reassurance. You deserve to feel comfortable being yourself.

So whenever you doubt yourself, come back to this letter. Read it slowly. Remember that you don't need to be perfect to be loved, and you don't need to be someone else to be special.

I'm proud of you, babab. I'm thankful for you. And I hope you learn to be proud of yourself too.

I love you, exactly as the person you are today, while cheering for the person you're still becoming.

You're enough, babab. Always remember that. ❤️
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

/* ==========================================
   DARK MODE + BLUE FLOWER GARDEN
========================================== */

const themeToggle = document.getElementById("themeToggle");
const darkFlowers = document.getElementById("darkFlowers");

// Create the flower decorations
function createDarkFlowers() {
    if (!darkFlowers || darkFlowers.children.length > 0) return;

    const flowerTypes = ["🌷", "🌹", "🌷", "🌹", "🌷", "🌹"];

    for (let i = 0; i < 35; i++) {
        const flower = document.createElement("span");

        flower.className = "dark-flower";
        flower.textContent = flowerTypes[i % flowerTypes.length];

        flower.style.left = Math.random() * 100 + "%";
        flower.style.animationDuration = (12 + Math.random() * 15) + "s";
        flower.style.animationDelay = (Math.random() * 15) + "s";

        darkFlowers.appendChild(flower);
    }
}

// Change theme
function updateThemeButton() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

// Restore saved theme
const savedTheme = localStorage.getItem("babab_theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    createDarkFlowers();
}

updateThemeButton();

// Toggle dark and light mode
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem("babab_theme", isDark ? "dark" : "light");

        if (isDark) {
            createDarkFlowers();
        }

        updateThemeButton();
    });
}
