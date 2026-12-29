import { aboutSite, emojis, feelings } from "./chat-feelings";
import { certification, education, experience, profile, projects, skills, socials, xProfile } from "./profile";

/** File names in `src/assets/avatar`. */
export type Mood = "hello" | "laptop" | "teaching" | "studying" | "writing" | "call" | "cool" | "unsure" | "what" | "thinking" | "happy" | "giggle" | "night";
export type ChatLink = { label: string; href: string };
export type Reply = { topic: string; text: string; mood: Mood; links?: readonly ChatLink[]; next: readonly string[] };

type Topic = {
  /** Shown on the button that asks it. Topics without one are only found by typing. */
  ask?: string;
  /** Words and phrases that point here. Longer phrases count for more. */
  words: readonly string[];
  mood: Mood;
  text: string;
  links?: readonly ChatLink[];
  next: readonly string[];
};

const email = { label: "Email me", href: `mailto:${profile.email}` };
const cv = { label: "Download my CV", href: profile.resume };
const [linkedin, github] = socials;
const [layman, builderlytics] = experience;

/** Everything the chat knows. Keep it to facts that are also on the page or in the CV. */
const topics: Record<string, Topic> = {
  about: {
    ask: "Who are you?",
    words: ["who are you", "about you", "about yourself", "about jyotsna", "who is jyotsna", "introduce", "introduction", "yourself", "bio", "summary"],
    mood: "hello",
    text: `I’m ${profile.name}, a software engineer from ${profile.location}.\nI’m a full-stack developer at ${layman.company}, where I take computer vision products from the live camera stream, through the trained model, to the screen people use.`,
    next: ["now", "projects", "journey"],
  },
  now: {
    ask: "What do you do now?",
    words: ["do now", "currently", "current job", "current role", "current company", "present", "these days", "layman", "layman ai", "right now", "working on", "what do you do", "job", "occupation"],
    mood: "laptop",
    text: `Since January 2026 I’ve been a ${layman.position} at ${layman.company}, working remotely.\nI build desktop software for image annotation, model training and real-time detection on live cameras. That covers a chat assistant for building vision models, camera streaming and control, and the backend services behind it all.`,
    links: [{ label: "Visit TheLayman.AI", href: "https://thelayman.ai/" }],
    next: ["vision", "before", "skills"],
  },
  suraj: {
    ask: "Who is Suraj Agrahari?",
    words: ["your manager"],
    mood: "teaching",
    text: "Suraj Agrahari is the CEO of TheLayman.AI, the company I work at.\nYou can find out more on Suraj’s website and LinkedIn.",
    links: [
      { label: "Suraj’s website", href: "https://surajagrahari.com/" },
      { label: "Suraj’s LinkedIn", href: "https://www.linkedin.com/in/suraj-agrahari-1622aa18a/" },
      { label: "Visit TheLayman.AI", href: "https://thelayman.ai/" },
    ],
    next: ["now", "site", "experience"],
  },
  experience: {
    ask: "Where have you worked?",
    words: ["experience", "worked", "work history", "career", "companies", "employment", "years", "how long", "professional", "background", "jobs"],
    mood: "laptop",
    text: `I have more than two years of production experience:\n• ${layman.position} at ${layman.company}, ${layman.period.replace("–", "to").replace("Present", "now")}\n• ${builderlytics.position} at ${builderlytics.company}, ${builderlytics.period.replace("–", "to")}`,
    links: [{ label: "See my experience", href: "#experience" }],
    next: ["now", "before", "cv"],
  },
  before: {
    ask: "What did you do at Builderlytics?",
    words: ["builderlytics", "previous", "previous job", "last job", "before that", "previously", "before layman"],
    mood: "writing",
    text: `At ${builderlytics.company} I was a ${builderlytics.position}, from September 2024 to December 2025.\nI shipped Angular 18 applications that made user interactions 30% faster, and brought in AI models for image and video analysis that cut manual effort by 40%. I also built an annotation platform used to train AI on more than 1,000 images.`,
    next: ["now", "frontend", "projects"],
  },
  projects: {
    ask: "Show me your projects",
    words: ["project", "projects", "portfolio", "built", "build", "made", "work samples", "examples", "your work", "best work", "favourite", "favorite", "websites", "apps"],
    mood: "teaching",
    text: "Here are the ones on this page:\n• The Layman AI website, with more than 20 free tools\n• Curry Bar and Grill, a full-stack restaurant site\n• VegAR, fine dining in augmented reality\n• Anand Typing, for typing practice\n• Annotator, a desktop app for labelling images\nWhich one would you like to hear about?",
    links: [{ label: "See my projects", href: "#work" }],
    next: ["annotator", "curry", "site", "vegar", "typing"],
  },
  annotator: {
    ask: "Tell me about Annotator",
    words: ["annotator", "annotation", "annotate", "labelling", "labeling", "dataset", "offline"],
    mood: "teaching",
    text: "Annotator is a desktop app for labelling images and video frames, then exporting a dataset ready for training. It works fully offline, AI included.\nI built the drawing tools, the AI help for objects, poses and segmentation, and the export to formats such as YOLO, COCO and Pascal VOC.",
    links: [{ label: "View on GitHub", href: "https://github.com/jyotsna-jha/Annotator" }],
    next: ["vision", "curry", "skills"],
  },
  curry: {
    ask: "Tell me about Curry Bar and Grill",
    words: ["curry", "grill", "restaurant", "curry bar", "reservations"],
    mood: "teaching",
    text: `${projects.curry.description}\n${projects.curry.contribution}`,
    links: [projects.curry.link],
    next: ["site", "backend", "annotator"],
  },
  site: {
    ask: "Tell me about the Layman AI website",
    words: ["layman website", "layman ai website", "company website", "company site", "layman tools", "cms", "background removal", "ocr"],
    mood: "teaching",
    text: `${projects.layman.description}\n${projects.layman.contribution}`,
    links: [projects.layman.link],
    next: ["annotator", "vegar", "now"],
  },
  vegar: {
    ask: "What is VegAR?",
    words: ["vegar", "veg ar", "augmented", "augmented reality", "dining", "vegetarian"],
    mood: "teaching",
    text: "VegAR is a vegetarian fine-dining website. Guests can see a dish in augmented reality before they order it, then browse the menu and book a table.",
    links: [{ label: "See it on the page", href: "#work" }],
    next: ["typing", "curry", "skills"],
  },
  typing: {
    ask: "What is Anand Typing?",
    words: ["anand", "typing", "anand typing", "typing practice"],
    mood: "teaching",
    text: "Anand Typing is a typing practice website, with lessons and tests that help people build speed, whether they are beginners or improving.",
    links: [{ label: "See it on the page", href: "#work" }],
    next: ["annotator", "vegar", "frontend"],
  },
  skills: {
    ask: "What are your skills?",
    words: ["skill", "skills", "tech stack", "stack", "technologies", "technology", "tools", "languages", "programming", "programming languages", "good at", "know", "expertise"],
    mood: "cool",
    text: `I work across the whole stack:\n${skills
      .filter(({ group }) => group !== "Tools and practices")
      .map(({ group, items }) => `• ${group}: ${items.slice(0, 5).join(", ")}`)
      .join("\n")}\nYou can also ask me about one of them, like “Do you use Docker?”`,
    links: [{ label: "See all my tools", href: "#skills" }],
    next: ["vision", "frontend", "backend"],
  },
  vision: {
    ask: "What do you do with AI?",
    words: ["ai", "artificial intelligence", "computer vision", "vision", "machine learning", "ml", "model", "models", "camera", "cameras", "detection", "training", "deep learning", "video", "segmentation"],
    mood: "laptop",
    text: "Computer vision is the heart of my work. I use YOLO for detection, and SAM2 and YOLOE to annotate video automatically.\nAround the models I build what makes them useful: live camera streaming, training that runs in the background, and the screens where people label data and see results.",
    next: ["annotator", "now", "backend"],
  },
  frontend: {
    ask: "How about frontend?",
    words: ["frontend", "front end", "front-end", "ui", "interface", "design", "css", "web development", "responsive"],
    mood: "writing",
    text: `Frontend is where I started. I shipped Angular applications first, and now work mostly in React and Next.js.\nMy toolkit: ${skills[0].items.join(", ")}.`,
    next: ["backend", "projects", "skills"],
  },
  backend: {
    ask: "And backend?",
    words: ["backend", "back end", "back-end", "api", "apis", "server", "database", "databases", "services", "full stack", "full-stack", "fullstack"],
    mood: "laptop",
    text: `On the backend I use ${skills[1].items.join(", ")}, with ${skills[2].items.join(", ")} for data.\nAt work that means services for model training, dataset processing and video streaming that run without blocking anyone.`,
    next: ["vision", "curry", "skills"],
  },
  education: {
    ask: "What did you study?",
    words: ["study", "studied", "education", "degree", "college", "university", "campus", "school", "graduate", "graduated", "qualification", "engineering", "academic", "bachelor"],
    mood: "studying",
    text: `I studied at ${education.school}, from 2021 to 2025, and hold a ${education.degree}.`,
    next: ["certificate", "journey", "experience"],
  },
  certificate: {
    ask: "Any certificates?",
    words: ["certificate", "certificates", "certification", "certified", "award", "awards", "achievement", "achievements"],
    mood: "studying",
    text: "I received a Frontend Developer Certificate in February 2024, for improving the performance and design of my campus website. More than 2,000 students and faculty use it.",
    links: [{ label: "See the certificate", href: certification.href }],
    next: ["education", "frontend", "projects"],
  },
  journey: {
    ask: "How did you start?",
    words: ["start", "started", "journey", "begin", "began", "story", "get into", "become", "first job"],
    mood: "writing",
    text: "I started on the frontend, shipping Angular and React applications, and moved towards Python services as the products needed them.\nI like problems that cross those boundaries, because the interface, the API and the model all have to agree before anything is useful.",
    next: ["education", "why", "now"],
  },
  why: {
    ask: "Why should we hire you?",
    words: ["why should", "why hire", "strength", "strengths", "unique", "special", "different", "stand out", "choose you", "value"],
    mood: "cool",
    text: "Because I can take a feature all the way: the interface, the API and the model behind it.\nI care about clean architecture, tested code and software that really makes it to production. Some proof: interactions made 30% faster, and manual effort cut by 40%.",
    links: [cv, email],
    next: ["projects", "experience", "contact"],
  },
  contact: {
    ask: "How can I contact you?",
    words: ["contact", "reach", "email", "mail", "message", "connect", "get in touch", "talk to you", "call you", "linkedin", "github", "twitter", "social", "socials"],
    mood: "call",
    text: `The quickest way is email: ${profile.email}\nYou’ll also find me on LinkedIn, GitHub and X.`,
    links: [email, linkedin, github, ...(xProfile ? [{ label: "X", href: xProfile }] : [])],
    next: ["hire", "cv", "location"],
  },
  hire: {
    ask: "Are you open to work?",
    words: ["available", "availability", "open to", "open to work", "hire", "hiring", "freelance", "opportunity", "opportunities", "vacancy", "job offer", "recruit", "looking for a job", "notice period", "join", "collaborate", "interview"],
    mood: "happy",
    text: "I’m always happy to hear about a role or a project. Tell me a little about it by email or in the contact form, and I’ll reply to you myself.",
    links: [email, { label: "Contact form", href: "#contact" }],
    next: ["why", "cv", "location"],
  },
  cv: {
    ask: "Can I see your CV?",
    words: ["cv", "resume", "résumé", "curriculum", "download"],
    mood: "writing",
    text: "Of course. Here it is, as a PDF.",
    links: [cv],
    next: ["experience", "education", "contact"],
  },
  location: {
    ask: "Where are you based?",
    words: ["where are you", "based", "location", "live", "located", "country", "city", "nepal", "kathmandu", "from", "remote", "relocate", "timezone", "time zone"],
    mood: "hello",
    text: `I’m based in ${profile.location}. Both of my roles so far have been remote, so working with people in other places is normal for me.`,
    next: ["contact", "hire", "now"],
  },
  bot: {
    words: ["are you real", "are you a bot", "bot", "robot", "chatgpt", "are you human", "real person", "chatbot", "are you ai", "how do you work"],
    mood: "giggle",
    text: "I’m Jyotsna’s avatar. She wrote these answers, and I pick the one that fits your question. For anything else, the real Jyotsna is one email away.",
    links: [email],
    next: ["about", "projects", "contact"],
  },
  private: {
    words: ["age", "how old", "birthday", "married", "boyfriend", "girlfriend", "husband", "relationship", "single", "salary", "earn", "income", "phone number", "mobile number", "whatsapp", "address", "religion", "caste", "family", "parents"],
    mood: "what",
    text: "That one I don’t answer here. If you need it for work, please ask me by email.",
    links: [email],
    next: ["about", "skills", "contact"],
  },
  hello: {
    words: ["hi", "hello", "hey", "hii", "hiii", "namaste", "good morning", "good afternoon", "good evening", "yo"],
    mood: "hello",
    text: "Hello! Nice to meet you. What would you like to know about me?",
    next: ["about", "projects", "skills"],
  },
  mood: {
    words: ["how are you", "how r u", "how is it going", "how do you do", "whats up", "sup"],
    mood: "happy",
    text: "I’m doing great, thank you! Probably thinking about a camera stream somewhere. What can I tell you?",
    next: ["now", "projects", "about"],
  },
  joke: {
    ask: "Tell me a joke",
    words: ["joke", "jokes", "make me laugh", "something funny"],
    mood: "giggle",
    text: "Why do programmers like dark mode?\nBecause light attracts bugs!",
    next: ["projects", "skills", "about"],
  },
  bye: {
    words: ["bye", "goodbye", "see you", "see ya", "take care"],
    mood: "happy",
    text: "Bye, and thank you for stopping by! My inbox is always open.",
    links: [email],
    next: ["contact", "cv"],
  },
};

export const greeting: Reply = {
  topic: "hello",
  text: "Hi, I’m Jyotsna! Well, her avatar.\nAsk me anything about my work, or pick a question below.",
  mood: "hello",
  next: ["about", "projects", "skills", "now", "education", "contact"],
};

export const questionFor = (topic: string) => topics[topic]?.ask;

const clean = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9+#é\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/** Whether two words differ by at most one typing slip. */
function almost(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  let end = 0;
  while (end < Math.min(a.length, b.length) - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
  const [left, right] = [a.slice(start, a.length - end), b.slice(start, b.length - end)];
  return (left.length <= 1 && right.length <= 1) || (left.length === 2 && left === [...right].reverse().join(""));
}

const toolNames = new Map<string, string>(
  skills
    .flatMap(({ items }) => items as readonly string[])
    .filter((name) => !["C", "Image and video", "Testing", "Clean architecture", "REST APIs"].includes(name))
    .map((name) => [clean(name.replace(".", " ")).trim(), name]),
);
for (const [other, name] of Object.entries({
  nextjs: "Next.js", next: "Next.js", node: "Node.js", nodejs: "Node.js", tailwind: "Tailwind CSS", redux: "Redux Toolkit", postgres: "PostgreSQL",
  mongo: "MongoDB", js: "JavaScript", ts: "TypeScript", reactjs: "React", "fast api": "FastAPI", "c language": "C", "in c": "C", cpp: "C++",
})) toolNames.set(other, name);

const otherTools = [
  "java", "php", "laravel", "ruby", "rails", "golang", "rust", "swift", "kotlin", "flutter", "dart", "react native", "vue", "svelte", "django", "flask", "aws", "azure",
  "google cloud", "gcp", "kubernetes", "terraform", "graphql", "firebase", "supabase", "tensorflow", "pytorch", "keras", "wordpress", "figma", "c#", "dotnet", "spring boot", "nestjs", "scala", "jenkins",
];

const list = (names: readonly string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]);

/** “Do you know React?”: answered from the skills, with the places where it was used. */
function aboutTool(question: string): Reply | null {
  const found = [...new Set([...toolNames].filter(([word]) => question.includes(` ${word} `)).map(([, name]) => name))];
  if (found.length) {
    const used = [
      ...experience.filter(({ stack }) => found.some((name) => stack.some((item) => item.startsWith(name)))).map(({ company }) => `at ${company}`),
      ...[projects.layman, projects.curry].filter(({ stack }) => found.some((name) => (stack as readonly string[]).includes(name))).map(({ name }) => `on ${name.startsWith("The") ? "the Layman AI website" : name}`),
    ];
    const verb = found.length > 1 ? "are" : "is";
    return {
      topic: "tool",
      mood: "cool",
      text: `Yes! ${list(found)} ${verb} part of my toolkit.${used.length ? `\nI’ve used ${found.length > 1 ? "them" : "it"} ${list(used)}.` : ""}`,
      links: [{ label: "See all my tools", href: "#skills" }],
      next: ["skills", "projects", "now"],
    };
  }

  const missing = otherTools.find((word) => question.includes(` ${word} `));
  if (!missing) return null;
  return {
    topic: "tool",
    mood: "unsure",
    text: "That one isn’t among the tools I list here. If it matters for your project, ask me by email and I’ll tell you honestly how much I know.",
    links: [email],
    next: ["skills", "backend", "frontend"],
  };
}

function findTopic(question: string) {
  const typed = question.trim().split(" ");
  let best = { topic: "", score: 0 };
  for (const [topic, { words }] of Object.entries(topics)) {
    let score = 0;
    for (const word of words) {
      const parts = word.split(" ").length;
      if (question.includes(` ${word} `)) score += parts > 1 ? parts * 3 : 2;
      else if (parts === 1 && word.length > 4 && typed.some((other) => other.length > 4 && almost(other, word))) score += 1.5;
    }
    // Greetings often come before the real question.
    if (["hello", "bye"].includes(topic)) score = Math.min(score, 1);
    if (score > best.score) best = { topic, score };
  }
  return best;
}

export const fromTopic = (topic: string): Reply => ({ topic, ...topics[topic] });

/** How the visitor sounds, and the message without the words that show it. */
function readFeeling(question: string) {
  const asks = /^ (what|which|where|when|who|why|how (?!cool|nice|beautiful|amazing|lovely)|do|did|can|could|are|is|have|tell|show)/.test(question);
  for (const feeling of feelings) {
    if ((asks && feeling.notInQuestions) || !feeling.sign.test(question)) continue;
    const rest = question.replace(feeling.sign, " ").replace(aboutSite, " ");
    return { feeling, rest };
  }
  return null;
}

/** Suraj’s name or position always means Suraj, whatever else is in the question. */
const namesSuraj = (question: string) =>
  /suraj|agrahari| (ceo|founder|boss) /.test(question) || question.trim().split(" ").some((word) => word.length > 3 && (almost(word, "suraj") || almost(word, "agrahari")));

const goesOn = /^ (yes |yeah |yep |sure |please |and |ok |okay )*(yes|yeah|yep|sure|please|ok|okay|more|go on|continue|next|tell me more|what else|anything else) (please )?$/;

/** The answer to the subject of a question, if there is one. */
function findAnswer(question: string, least: number, last?: Reply) {
  if (last?.next.length && goesOn.test(question)) return fromTopic(last.next[0]);
  if (namesSuraj(question)) return fromTopic("suraj");
  const { topic, score } = findTopic(question);
  const tool = aboutTool(question);
  if (tool && score < 6) return tool;
  return topic && score >= least ? fromTopic(topic) : null;
}

/** Finds the reply to a typed question, in the tone it was asked. `last` is the reply before it, for “tell me more”. */
export function answer(typed: string, last?: Reply): Reply {
  const question = clean(emojis.reduce((text, [emoji, words]) => text.replace(emoji, words), typed));
  if (last && goesOn.test(question)) return findAnswer(question, 1, last) ?? fromTopic("about");

  const read = readFeeling(question);
  if (read) {
    const { name, mood, lead, replies, links, next } = read.feeling;
    // Only a clear subject counts here: “good job” is not a question about jobs.
    const subject = name === "crisis" ? null : findAnswer(read.rest, 2, last);
    if (subject) return lead ? { ...subject, mood, text: `${lead}\n${subject.text}` } : subject;
    return {
      topic: name,
      mood,
      text: replies[last?.text === replies[0] ? 1 : 0],
      links: links?.map((link) => (link.href ? link : { ...link, href: email.href })),
      next,
    };
  }

  const found = findAnswer(question, 1, last);
  if (found) return found;

  return {
    topic: "unknown",
    mood: /[a-z]{2}/.test(question) ? "unsure" : "what",
    text: "Hmm, I don’t have an answer to that one. You can send it to me by email, or try one of these.",
    links: [{ label: "Email this question", href: `mailto:${profile.email}?subject=${encodeURIComponent("A question from your website")}&body=${encodeURIComponent(typed)}` }],
    next: ["about", "projects", "skills", "contact"],
  };
}
