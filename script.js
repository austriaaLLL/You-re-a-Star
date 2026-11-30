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
  "Isha: Happy birthday, Micarrr! I hope you have a wonderful day and enjoy every moment of it. May this new chapter bring you closer to the things you’ve been wishing for. I hope life continues to be kind to you, and that you always have reasons to be happy. Wishing you all the best, the prettiest memories, and of course, the clearest skin as always! Have the best birthday!! 💗",
  "Cyrin: Hyvää Syntymäpäivää Mica!! I hope you have an amazing day. I'll take this as an opportunity to say thank you for being an amazing friend! If you ever need help with anything we're here for ya, so please don't be afraid to approach me. Never change, I love you just the way you are, and if you do want to change, I hope it's because you want to improve yourself for your own good! Again, have a happy happy birthday and also, I'm not letting you forget that on the third of December people are supposed to be giving out sweaters.. heh! (⁠ ⁠╹⁠▽⁠╹⁠ ⁠)",
  "Nana: [hana. where. is. it.]",
  "Lexa: [pending.]",
  "Euni: [hasn't sent... yet.]",
  "Lucas: [haven't messaged... need to add on fb]",
  "Dienell: [please add me back, i need to ask u]",
  "Asherah: [sending!.. later.]",
  "Kayleigh: [..also pending.]",
  "Jose (yes, [sobs] I asked.): [er, pending.]",
  "Angel: Happii birthday Mica!!!! Even though I can’t say this to you in person, I really hope you have the most wonderful day today and that the year ahead brings you lots and lots of happiness. Even if we aren’t as close as we used to be and we don’t go to the same school anymore, I’m still super duper grateful to have you as a friend. Looking back, I’m really thankful that our paths crossed during our last year of elem, those memories still mean a lot to me bisan han times where u just talked about sanji. Wishing you all the best today and always!!",
  "Athena: Happy birthday, Jamica \(≧∇≦)/ I hope your day is filled with laughter, joy and blessings, I hope that you have a wonderful birthday and may many more birthdays to come. Thank you for being such a great friend and here's to another amazing year ahead 🥳",
  "Sofia: [to be determined?]",
  "Francis: [pending: add on dec1?]",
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

function typeNarratorText(text, onComplete) {
  clearInterval(typingTimer);
  isTyping = true;
  currentFullText = text;
  currentNodeCallback = onComplete;

  const p = document.createElement("p");
  p.className = "narrator-line";
  storyLog.appendChild(p);
  currentParagraph = p;

  let charIndex = 0;
  typingTimer = setInterval(() => {
    p.textContent += text.charAt(charIndex);
    charIndex++;
    scrollStoryToBottom();

    if (charIndex >= text.length) {
      finishTypingImmediately();
    }
  }, 24);
}

function finishTypingImmediately() {
  if (!isTyping) return;
  clearInterval(typingTimer);
  isTyping = false;
  if (currentParagraph) {
    currentParagraph.textContent = currentFullText;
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
        <h2>Happy birthday, my heart. I love you!</h2>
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
