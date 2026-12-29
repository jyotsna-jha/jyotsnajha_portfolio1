import type { ChatLink, Mood } from "./chat";

export type Feeling = {
  name: string;
  /** Tested against the cleaned message, which starts and ends with a space. The part it finds is not searched for a topic. */
  sign: RegExp;
  mood: Mood;
  /** Comes before the answer when the message also asks something. */
  lead: string;
  /** Replies when the feeling is all there is. The second is for when the first was just given. */
  replies: readonly [string, string];
  links?: readonly ChatLink[];
  next: readonly string[];
  /** Words such as “amazing” say nothing about the visitor when they are part of a question. */
  notInQuestions?: boolean;
};

/** Emojis as words, so that they are recognised like the rest of the message. */
export const emojis: readonly [RegExp, string][] = [
  [/[😂🤣😆😹😄😁😜😝]/gu, " haha "],
  [/[😍🥰😊🤩🔥👏🎉🙌👍💯✨😃😀🙂💜💖💕❤]/gu, " love it "],
  [/[😘😚💋😏💍🌹]/gu, " i love you "],
  [/[😢😭😞😔🙁☹😟😩💔]/gu, " i am sad "],
  [/[😡😠🤬👎🙄😤]/gu, " i hate it "],
  [/[😴💤🌙🥱🛌]/gu, " good night "],
  [/[🤔😕😵🤨]/gu, " i am confused "],
  [/[👋]/gu, " hello "],
  [/[🙏]/gu, " thank you "],
  [/[😎]/gu, " so cool "],
];

const site = "(website|site|portfolio|page|design|ui|work|avatar|avatars|chat|chatbot|animation|animations|it|this|that)";

/** The first match wins, so serious ones come first. */
export const feelings: readonly Feeling[] = [
  {
    name: "crisis",
    sign: / (suicide|suicidal|kill myself|want to die|end my life|hurt myself|self harm) /,
    mood: "call",
    lead: "",
    replies: [
      "I’m really sorry you’re feeling this way. I’m only an avatar, but you don’t have to go through this alone.\nPlease talk to someone you trust now, or to a helpline in your country. If you’re in danger, call your local emergency number.",
      "Please reach out to someone who can be with you right now. You matter, and there are people who want to listen.",
    ],
    links: [{ label: "Find a helpline", href: "https://findahelpline.com/" }],
    next: [],
  },
  {
    name: "sleepy",
    sign: / (good ?night|gn|sweet dreams|(im |i am |so |feeling )*(sleepy|tired|exhausted)|going to (bed|sleep)|(its |so )*late at night) /,
    mood: "night",
    lead: "It’s getting late, so I’ll keep my eyes open for this one!",
    replies: ["Good night! Sleep well, and thank you for stopping by. I’ll be right here tomorrow.", "Zzz… oh! Sweet dreams to you too."],
    next: ["contact", "cv"],
  },
  {
    name: "flirty",
    sign: / (i (really )?(love|like) (you|u)|love (you|u)|marry me|(will|would) you (marry|date)|date me|be my (girlfriend|wife|valentine)|(do you have|got) a (boyfriend|girlfriend|husband|crush)|are you (married|single)|(you are|youre|ur|u are|so) (so |very |really )*(cute|pretty|beautiful|gorgeous|hot|sweet|adorable)|kiss|i miss you) /,
    mood: "giggle",
    lead: "Hehe, you’re making me blush! Back to business:",
    replies: ["Hehe, you’re making me blush! I’ll keep my private life private, but I’m happy to talk about my work.", "Hihi, still blushing! Ask me about code instead, I’m much better at that."],
    next: ["projects", "about", "skills"],
  },
  {
    name: "sad",
    sign: / ((im |i am |i feel |feeling |so |very |really )*(sad|depressed|lonely|unhappy|heartbroken|stressed|anxious|down today|low today|upset)|(having |had )?(a )?(bad|rough|hard|terrible) day|i (failed|got rejected|lost my job|feel bad)|crying|not feeling (good|well)) /,
    mood: "hello",
    lead: "I’m sorry it’s a hard moment. I hope this helps a little:",
    replies: ["I’m sorry to hear that. Hard days happen to all of us, and they do pass.\nStay as long as you like. Shall I distract you with one of my projects?", "Sending you a hug! Be kind to yourself today."],
    next: ["joke", "projects", "journey"],
  },
  {
    name: "upset",
    sign: new RegExp(` ((i |we )?(hate|dislike|dont like|do not like) (${site}|you|u|your)|(this is |thats |its |you are |youre |so |very |really |such |a )*(stupid|useless|boring|terrible|horrible|awful|ugly|worst|idiot|dumb|rubbish|trash|garbage|annoying|not (good|great|nice|helpful|impressed|working))|(so |very |too )bad|bad ${site}|shut up|fuck( you| off)?|fucking|shit|bullshit|wtf|damn) `),
    mood: "unsure",
    lead: "Sorry about that! Let me try to do better:",
    replies: ["Oh no, I’m sorry! I’d really like to know what went wrong. Tell me by email and I’ll make it better.", "Fair enough. I’m still learning! Maybe one of these questions helps."],
    links: [{ label: "Tell me by email", href: "" }],
    next: ["about", "projects", "contact"],
  },
  {
    name: "confused",
    sign: / ((im |i am |so |very )*(confused|confusing|lost)|(i )?(dont|do not|didnt|cant) (understand|get it|follow)|what do you mean|huh|not clear|unclear|makes no sense) /,
    mood: "what",
    lead: "Let me make that clearer:",
    replies: ["Oops, was that unclear? Let’s take it step by step. Pick one of these and I’ll explain it simply.", "My fault! Try one of these, they’re easy ones."],
    next: ["about", "projects", "skills"],
  },
  {
    name: "funny",
    sign: / ((a?ha){2,}h?|(he){2,}|(hi){2,}|lo+l|lmao+|rofl|xd|(so |very |thats |youre |you are )*(funny|hilarious)|just kidding|jk) /,
    mood: "giggle",
    lead: "Haha! Okay, okay, serious now:",
    replies: ["Hahaha! I’m glad I could make you laugh. Want to hear a joke, or shall we talk about work?", "Hehe, stop it, now I can’t stop giggling!"],
    next: ["joke", "projects", "why"],
  },
  {
    name: "excited",
    sign: / ((im |i am |i feel |feeling |so |very |really )+(happy|excited|glad)|yay+|woo+hoo+|hurray|hooray|congrats|congratulations|happy (birthday|new year|dashain|tihar|holi)|merry christmas|best wishes|good luck|all the best|i got (a|the|my) (job|offer)|good news|(have|got) (a|an) (job|offer|role|opportunity|position|project) for you|you(re| are) hired) /,
    mood: "happy",
    lead: "Yay, that makes me happy!",
    replies: ["Yay! Your good mood is contagious, thank you for sharing it with me!", "Woohoo! Now we’re both smiling."],
    next: ["hire", "projects", "contact"],
  },
  {
    name: "no",
    sign: /^ (no|nope|nah|nothing|not now|no need|im good)( thanks| thank you)? $/,
    mood: "hello",
    lead: "",
    replies: ["No problem! I’ll be right here if a question comes up.", "All good. Enjoy looking around!"],
    next: ["projects", "contact"],
  },
  {
    name: "thankful",
    sign: / (thanks|thank (you|u)|thank|thx|tysm|ty|dhanyabad|(that was |very |so )*helpful|appreciate (it|that|you))( (so|very) much| a lot)? /,
    mood: "happy",
    lead: "You’re very welcome!",
    replies: ["You’re very welcome! It was fun talking to you. Anything else you’d like to know?", "Any time! That’s what I’m here for."],
    next: ["projects", "why", "contact"],
  },
  {
    name: "praise",
    sign: new RegExp(` ((i )?(really |just )*(love|like|loved|liked) (${site}|your|the)|(this is |thats |its |you are |youre |looks |look |so |very |really |such |a |how |absolutely |not )*(amazing|awesome|wonderful|fantastic|excellent|incredible|impressive|brilliant|stunning|superb|perfect|beautiful|talented|smart|genius|lovely|wow|not bad|impressed)|(well done|good job|great job|nice one|bravo|respect|keep it up)|(so |very |really |looks |thats |its )+(good|great|nice)|(good|great|nice) ${site}) `),
    mood: "happy",
    lead: "Aww, thank you so much!",
    replies: ["Aww, thank you so much! That really made my day. What else can I show you?", "You’re too kind! Now I’m smiling even more."],
    next: ["projects", "why", "contact"],
    notInQuestions: true,
  },
  {
    name: "cool",
    sign: / ((so |very |thats |its |really |how )*cool|sick|lit|dope|swag|great|nice|good|alright|fine|ok|okay|k) /,
    mood: "cool",
    lead: "",
    replies: ["Cool! What would you like to know next?", "Always! Go on, ask me something else."],
    next: ["skills", "projects", "why"],
    notInQuestions: true,
  },
];

/** “Your website” and the like: what praise or criticism is about, not a question about projects. */
export const aboutSite = new RegExp(` (your|this|the|ur) ${site}( is| are| looks)? `, "g");
