const storyNodes = [
  {
    narrator:
      "So you have broken crimson seal and claimed the floor,\n" +
      "Though punctuality was never your forte before.\n" +
      "Yet here you stand, composed in cut and line,\n" +
      "As if the hour itself were told to fall in line.",
    choices: [
      { text: "Fashion takes time; a clock can wait.", next: 1 },
      { text: "Proceed, O pedantic voice—I'm listening.", next: 1 }
    ]
  },
  {
    narrator:
      "A bold defense, I grant—most terribly chic—\n" +
      "Now off we march along the evening's winding streak,\n" +
      "Where sturdy boots keep measured, confident beat,\n" +
      "Claiming every crooked mile beneath your feet.",
    choices: [
      { text: "Good boots are half the argument won.", next: 2 },
      { text: "Where are you leading this parade?", next: 2 }
    ]
  },
  {
    narrator:
      "Through brisker air you draw fine gloves across each hand,\n" +
      "A quiet boundary drawn before the room is spanned;\n" +
      "You hold your thunder close, polite and neatly spaced,\n" +
      "Until a single note is artfully displaced.",
    choices: [
      { text: "No need to show every card at once.", next: 3 },
      { text: "Ah—now we reach the keys.", next: 3 }
    ]
  },
  {
    narrator:
      "For at the piano, sharp precision turns to grace,\n" +
      "And restless thoughts find order in a measured place;\n" +
      "Each chord a verdict spoken clear without a sound,\n" +
      "While ordinary noise grows quiet all around.",
    choices: [
      { text: "Even you can't argue with a good chord.", next: 4 },
      { text: "Is there a lesson hidden in this verse?", next: 4 }
    ]
  },
  {
    narrator:
      "A lesson? Hardly—merely cataloguing what is true:\n" +
      "When evening yields at last, soft pillows welcome you,\n" +
      "A harbor built for dreaming past the day's debate,\n" +
      "Where all these scattered lines converge to celebrate...",
    choices: [
      { text: "Wait... 'all these scattered lines converge'?", next: 5 }
    ]
  },
  {
    narrator:
      "Yes, caught at last—my grand, pedantic ruse laid bare:\n" +
      "No audit or critique was ever waiting there,\n" +
      "Just verse by verse, a roundabout and loving art\n" +
      "To wish a Happy Birthday to a one-of-a-kind heart.",
    reveal: true,
    choices: []
  }
];

const rawFriendsNotes = [
  "L: Happy birthday, Ftxozäri aylrrtok ngaru, Feliz cumpleaños, Alles Gute zum Geburtstag, Ois Guade zum Geburtstag, " +
  "Buon compleanno, Feliz aniversário, Z dnem narodzhennya, La mulți ani, and Felix dies natalis, ma yawnne! You’re" +
  " officially a year older than me now—well, at least for the next ten days. " +
  "It’s wild to think I’ve known you for almost six years (six... to seveeeennn hehahaheha). If you had told the version of me " +
  "from back then that we’d end up this close, or that we’d still be standing by side all these years later, I honestly " +
  "wouldn't have believed you. Yet somehow, through everything, here we are. Looking back, we’ve lived through almost " +
  "every possible chapter two people can share: we’ve been enemies, rivals, lovers, and friends. Every single one of those " +
  "phases shaped me, because it was through you that I first began to understand what love actually means. Even today, the " +
  "way I care for the people in my life—the patience I try to have, the little things I do for them—still carries what you " +
  "taught me. You’ve poured so much wisdom and warmth into my life over the past six years, and I can only hope I’ve " +
  "managed to give back even a fraction of the grace you’ve shown me. I know I haven’t always been the easiest person to " +
  "hold onto. I can be aggressive, painfully oblivious, far too talkative, and weighed down by my own depression. Knowing " +
  "all my rough edges makes me that much more grateful for the time, patience, and quiet effort you’ve spent choosing to " +
  "stay in my corner. Thank you for never giving up on me, and for being my anchor from all those years ago right up to " +
  "today. Even now that you have <i>him</i> beside you, I hope you never forget that you don’t have to carry everything " +
  "on your own—you still have me, and all of us, whenever you need someone to lean on. I loved you through every version " +
  "of who we were back then, and I still love you now. Happy birthday, Mica.",

  "Isha: Happy birthday, Micarrr! I hope you have a wonderful day and enjoy every moment of it. May this new chapter " +
  "bring you closer to the things you’ve been wishing for. I hope life continues to be kind to you, and that you always " +
  "have reasons to be happy. Wishing you all the best, the prettiest memories, and of course, the clearest skin as always! " +
  "Have the best birthday!! 💗",

  "Cyrin: Hyvää Syntymäpäivää Mica!! I hope you have an amazing day. I'll take this as an opportunity to say thank you for " +
  "being an amazing friend! If you ever need help with anything we're here for ya, so please don't be afraid to approach me. " +
  "Never change, I love you just the way you are, and if you do want to change, I hope it's because you want to improve " +
  "yourself for your own good! Again, have a happy happy birthday and also, I'm not letting you forget that on the third of " +
  "December people are supposed to be giving out sweaters.. heh! (⁠ ⁠╹⁠▽⁠╹⁠ ⁠)",

  "Nana: Hey vroski, haphap birdday😛😛 your so old... omg 😢, dont worry vro u aging like fine wine vro, getting tastier " +
  "every year. You know vro, it feels like we've been friends since birth but zamn I only knew you since grade 8, like.. " +
  "zamn that's so short. Now that I think about it, I WAS SO RACIST BACK THEN OMGMGMMGMGMGMG. I remember Louise describing " +
  "you, and the moment she said that you're white, I immediately thought of typical blonde hair with blue eyes; I swear vro " +
  "I was so out of it that time. Usually I'd go awkward or silent when meeting with unfamiliar faces, but vro I swear when " +
  "I met you I had this like idk warm feeling, I just felt light, I immediately felt comfortable with you. Idk why vro, " +
  "maybe because I was too hyper that time. I've got 1 core memory of you; during filipino time, when Maam Kimberly F. " +
  "Zarzoa told us to write something IN THE FIRST DAY OF CLASS and after writing it WE HAD TO RECITE IT. LIKE AINT NO WAY. " +
  "Vro I didn't even understand what we were suppose to write that time. I was literally crying, and my hands were shaking; " +
  "I was just staring at my notebook 'cause my blankass head couldn't think of a word in fil, and besides, I DIDN'T EVEN " +
  "KNOW WHAT TO WRITE 'CAUSE MY ASS DIDN'T UNDERSTAND A WORD THAT CAME OUT OF MAAM'S MOUTH. I was literally panicking " +
  "because it looked like everyone knew what to write and I was the only one clueless. Then you noticed me, you wrote " +
  "something and told me to copy it. My goody two-shoes said no, but vroo I'll be forever grateful for that time vro. Even " +
  "though in the end I copied it, but I didn't submit it 🥲. Like idk if that was the first time someone offered me to " +
  "copy off them; but it felt like it. I was feeling so hopeless that time, to the point when you offered me to copy off " +
  "you, it started playing LIWANAGGG SAA DILIMMMM, it really felt like that vro 🥹. I'm still sorry for those times I " +
  "accidentally injured you. Like I don't know how to give a proper apology vro, and that 'sorry' sounds a bit fake " +
  "because after some time you'd get injured again because of me, so I guess.. Advance sorry😀. Me also thankful to have " +
  "you as me friend.😛 Hey blondey If you ever feel like you wanna vent, or just say something random, don't hold back vro. " +
  "If you feel like it's not the best timing to say it, you can still blabber it out to me. Random x random = random... " +
  "nothing gon happen vro. So.. y e s... And I know that you know, but like just wanna say it, you are your own person. " +
  "Don't go following what others labeled you to be. Just be yourself. Those hate comments? Fart it all out vro, and fan it " +
  "away. Hopefully your luck won't ever betray you, and hopefully you l a s t  l o n g. Bye byers vro haphapy birthday🤯🤯",

  "Euni: Happy is the birthday Jam!!! I would like to thank you for being such an amazing friend, classmate, and one of the " +
  "best seatmates I could ever ask for. I'm so glad that our friendship is back to what it used to be, but this time, it's " +
  "even stronger. Thank you for putting up with all the cliché jokes I tell you, akon mga utang... and basically just " +
  "indulging me in all the bs i do. I actugenuiliterally feel so blessed to have a friend like you. Like I don't think I'll " +
  "ever find another person same as you. Once again, Happy is the birthday Jam!! I wish you nothing but good health, happiness, " +
  "and a super duper ultra mega amazing year ahead 😋",
  
  "Alphasherah: hihhi happy 15th brthday to you jamicaa!!🤤🤤 i hope your upcoming days are filled with positivity always " +
  "and everything that makes you the happiest. i also hope that you never lose your captivating shine and for this year to " +
  "bring you your biggest wins yet",

  "Kili: Happy happy happy happy birthday birthday birthday birthday Jamica Mae Milangco!!!!! It is your 16th birthday " +
  "and it's Jamica's day!! 😳😳 Unfortunately for you tho, it is the day of the exams, but it's ok cause everybody will be " +
  "there spiritually guiding you..🤫🤫 You spend most of your time with your friends at school and it's honestly so cute and " +
  "sweet how you try to make people's day better,, so I really hope all of your efforts n everything recoil back to you 🥺🥺 " +
  "happy birthday mame 🥳🥳🥳🥳🥳🥳🥳",

  "Eliza: Happy birthday mica!!! Ive known you sonce elementary and youve had one of the kindest and most pure hearted person out " +
  "there, youve always offered your help and concern to others, always the first to ask if someones okay, and your someone who I " +
  "know wherever she goes, she'll be a good person, keep growing into a wonderful and an amazing person, keep shining and dont let " +
  "anyone dim your light, happy birthday micaaaa!!!",

  "Clara: Happi birthday Jamica Mae Davocol Milangco!! I hope you ahve atruly blessed and eventful day today because honestly you " +
  "deserve it. You have been nothing but a light in a world filled with darkness, a smile in a world full of frowns. Never stop " +
  "spreading joy, positivity and kindness. Do not let anyone ruin that smile on your face and always believe. again, Happy Birthday " +
  "and may god bless you on your journey in life!",

  "Jose (yes, [sobs] I asked.): Happy Birthday, my love, Jamica Mae Davocol Milangco, I hope you know how much you mean to me and " +
  "how grateful I am to have you. You bring so much happiness into my days, and I'm truly blessed to have someone like you. I wish " +
  "you nothing but genuine happiness, good health, success, and everything your heart and mind and souls desires. Never stop being " +
  "the amazing person you are. I hope I can keep making you smile and create countless beautiful memories with you. Enjoy your special " +
  "day, my love. You deserve the very best, I love you.",

  "Angel: Happii birthday Mica!!!! Even though I can’t say this to you in person, I really hope you have the most " +
  "wonderful day today and that the year ahead brings you lots and lots of happiness. Even if we aren’t as close as we " +
  "used to be and we don’t go to the same school anymore, I’m still super duper grateful to have you as a friend. Looking " +
  "back, I’m really thankful that our paths crossed during our last year of elem, those memories still mean a lot to me " +
  "bisan han times where u just talked about sanji. Wishing you all the best today and always!!",

  "Athena: Happy birthday, Jamica \\(≧∇≦)/ I hope your day is filled with laughter, joy and blessings, I hope that you " +
  "have a wonderful birthday and may many more birthdays to come. Thank you for being such a great friend and here's to " +
  "another amazing year ahead 🥳",

  "Sofia: HAPPIEST BIRTHDAY JAM!!!!! It's been so long talaga since we last talked. I hope that you're doing well and that " +
  "you're very happy. Grade 6 was genuinely such a roller coaster for me. I didn't have any friends during the first quarter " +
  "and I thought it would be like that for the rest of the school year. But you were one of the people who helped me through it. " +
  "Lunches with you guys were the best. Sitting with you was fun. I remember yapping in math and not listening as we sat at the " +
  "front. You were genuinely light during those days. I hope that, even I don't entirely know you now, you are still the " +
  "wonderful person you were, even if in different ways now. I REALLY HOPE WE CAN ALL CATCH UP SOON. MAIHA NA HIN DURO OMG " +
  "I love you, Jam!!! Happiest Brithday!!!",

  "Francis: HAPPY BIRTHDAY MICAAA, I know it's been awhile na but I still remember going out with you and Louise most of the " +
  "time to buy coffee and shit my pants han g7, it was really fun getting to know you guys (thx for getting me into veil) I " +
  "appreciate you, glyzza, jeanie and louise for making me laugh more often 🥳🥳🥳🥳 HPAPY BIRTHDAY ONE PIECE GODS",
];

const storyLog = document.getElementById("storyLog");
const choicesBox = document.getElementById("choicesBox");
const bookCover = document.getElementById("bookCover");
const openBookBtn = document.getElementById("openBookBtn");
const backToPoemBtn = document.getElementById("backToPoemBtn");
const friendsGrid = document.getElementById("friendsGrid");

let typingTimer = null;
let isTyping = false;
let currentFullText = "";
let currentParagraph = null;
let currentNodeCallback = null;

function scrollStoryToBottom() {
  requestAnimationFrame(() => {
    storyLog.scrollTop = storyLog.scrollHeight;
  });
}

function loadFriendsNotes() {
  friendsGrid.innerHTML = "";

  rawFriendsNotes.forEach((entry) => {
    const trimmed = entry.trim();
    if (!trimmed) return;

    const colonIndex = trimmed.indexOf(":");
    const name = colonIndex !== -1 ? trimmed.slice(0, colonIndex).trim() : "A Dear Friend";
    const message = colonIndex !== -1 ? trimmed.slice(colonIndex + 1).trim() : trimmed;

    const card = document.createElement("article");
    card.className = "friend-card";
    card.innerHTML = `
      <p>"${message}"</p>
      <span>— ${name}</span>
    `;
    friendsGrid.appendChild(card);
  });
}

// Typewriter that preserves HTML tags like <i>...</i> and line breaks (\n)
function buildTypedHTML(source, visibleChars) {
  let out = "";
  let i = 0;
  let count = 0;

  while (i < source.length && count < visibleChars) {
    if (source[i] === "<") {
      const closeIdx = source.indexOf(">", i);
      if (closeIdx !== -1) {
        out += source.slice(i, closeIdx + 1);
        i = closeIdx + 1;
        continue;
      }
    }
    out += source[i];
    i++;
    count++;
  }

  // Close any open tags cleanly mid-animation
  const openTags = [...out.matchAll(/<([a-zA-Z0-9]+)[^>]*>/g)].map((m) => m[1]);
  const closedTags = [...out.matchAll(/<\/([a-zA-Z0-9]+)>/g)].map((m) => m[1]);
  for (let t = openTags.length - 1; t >= 0; t--) {
    if (closedTags.length > 0) {
      closedTags.pop();
    } else {
      out += `</${openTags[t]}>`;
    }
  }

  return out;
}

function getPlainLength(source) {
  return source.replace(/<[^>]*>/g, "").length;
}

function typeNarratorText(text, onComplete) {
  clearInterval(typingTimer);
  isTyping = true;
  currentFullText = text;
  currentNodeCallback = onComplete;

  const p = document.createElement("p");
  p.className = "narrator-line";
  storyLog.appendChild(p);
  currentParagraph = p;

  const totalChars = getPlainLength(text);
  let visibleChars = 0;

  typingTimer = setInterval(() => {
    visibleChars++;
    p.innerHTML = buildTypedHTML(text, visibleChars);
    scrollStoryToBottom();

    if (visibleChars >= totalChars) {
      finishTypingImmediately();
    }
  }, 24);
}

function finishTypingImmediately() {
  if (!isTyping) return;
  clearInterval(typingTimer);
  isTyping = false;
  if (currentParagraph) {
    currentParagraph.innerHTML = currentFullText;
  }
  scrollStoryToBottom();
  if (currentNodeCallback) {
    const cb = currentNodeCallback;
    currentNodeCallback = null;
    cb();
  }
}

storyLog.addEventListener("click", () => {
  if (isTyping) {
    finishTypingImmediately();
  }
});

function renderNode(index) {
  const node = storyNodes[index];
  choicesBox.innerHTML = "";

  typeNarratorText(node.narrator, () => {
    if (node.reveal) {
      const revealDiv = document.createElement("div");
      revealDiv.className = "bday-reveal";
      revealDiv.innerHTML = `
        <p>The sky is full of dying stars whose light still travels just to reach us,
        and yet none of them outshine what I feel for you—</p>
        <h2>Happy birthday, inima mea. I love you.</h2>
      `;
      storyLog.appendChild(revealDiv);

      const nextPageBtn = document.createElement("button");
      nextPageBtn.className = "nav-btn";
      nextPageBtn.textContent = "Flip to Next Page?";
      nextPageBtn.addEventListener("click", () => turnPage(2));
      choicesBox.appendChild(nextPageBtn);

      scrollStoryToBottom();
      return;
    }

    node.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = `"${choice.text}"`;

      btn.addEventListener("click", () => {
        choicesBox.innerHTML = "";

        const readerP = document.createElement("p");
        readerP.className = "reader-line";
        readerP.textContent = choice.text;
        storyLog.appendChild(readerP);
        scrollStoryToBottom();

        setTimeout(() => renderNode(choice.next), 750);
      });

      choicesBox.appendChild(btn);
    });

    scrollStoryToBottom();
  });
}

function turnPage(pageNumber) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });
  document.getElementById(`page${pageNumber}`).classList.add("active");
}

openBookBtn.addEventListener("click", () => {
  bookCover.classList.add("opened");
  setTimeout(() => renderNode(0), 450);
});

backToPoemBtn.addEventListener("click", () => {
  turnPage(1);
});

loadFriendsNotes();
