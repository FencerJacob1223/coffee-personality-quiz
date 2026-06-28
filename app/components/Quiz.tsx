"use client";

import { useState } from "react";

type Personality = "espresso" | "latte" | "coldBrew" | "mocha";

interface Answer {
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "It's Saturday morning. What are you doing?",
    answers: [
      { text: "Already on a hike by 7am", personality: "espresso" },
      { text: "Brunch with friends", personality: "latte" },
      { text: "Still in bed, no rush", personality: "coldBrew" },
      { text: "Working on a creative project", personality: "mocha" },
    ],
  },
  {
    question: "Pick a travel destination:",
    answers: [
      { text: "Patagonia \u2014 rugged and intense", personality: "espresso" },
      {
        text: "Italian countryside \u2014 warm and charming",
        personality: "latte",
      },
      {
        text: "Beach cabin \u2014 no plans, no schedule",
        personality: "coldBrew",
      },
      {
        text: "Tokyo \u2014 weird, colorful, full of surprises",
        personality: "mocha",
      },
    ],
  },
  {
    question: "Which TV show are you binging?",
    answers: [
      { text: "A fast-paced thriller", personality: "espresso" },
      { text: "A feel-good sitcom", personality: "latte" },
      { text: "A slow-burn documentary", personality: "coldBrew" },
      { text: "Something artsy nobody\u2019s heard of", personality: "mocha" },
    ],
  },
  {
    question: "You're at a party. Where do you end up?",
    answers: [
      { text: "Leading the conversation", personality: "espresso" },
      {
        text: "In the kitchen chatting with everyone",
        personality: "latte",
      },
      { text: "On the balcony people-watching", personality: "coldBrew" },
      {
        text: "Starting an impromptu dance floor",
        personality: "mocha",
      },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Super speed", personality: "espresso" },
      { text: "Mind reading", personality: "latte" },
      { text: "Invisibility", personality: "coldBrew" },
      { text: "Shapeshifting", personality: "mocha" },
    ],
  },
  {
    question: "Your ideal weekend weather?",
    answers: [
      {
        text: "Crisp and cold \u2014 perfect for action",
        personality: "espresso",
      },
      {
        text: "Sunny and warm \u2014 perfect for hanging out",
        personality: "latte",
      },
      {
        text: "Rainy \u2014 perfect excuse to do nothing",
        personality: "coldBrew",
      },
      {
        text: "Stormy \u2014 dramatic and inspiring",
        personality: "mocha",
      },
    ],
  },
  {
    question: "How do your friends describe you?",
    answers: [
      { text: "The one who gets things done", personality: "espresso" },
      { text: "The one everyone calls first", personality: "latte" },
      {
        text: "The chill one who goes with the flow",
        personality: "coldBrew",
      },
      { text: "The unpredictable, fun one", personality: "mocha" },
    ],
  },
];

const results: Record<
  Personality,
  { name: string; tagline: string; description: string; recommendation: string }
> = {
  espresso: {
    name: "Espresso",
    tagline: "You live for intensity.",
    description:
      "Decisive, energetic, and never shy from a challenge. You hit the ground running and bring that same fire to everything you do. Life's too short for anything lukewarm.",
    recommendation:
      "Order a double espresso and take on the day. No milk, no sugar \u2014 just pure, bold energy.",
  },
  latte: {
    name: "Latte",
    tagline: "Warm, smooth, always welcome.",
    description:
      "You're the person everyone gravitates toward. Approachable, social, and all about comfort and connection. You make every room feel a little warmer just by being in it.",
    recommendation:
      "A classic vanilla latte is your match \u2014 smooth, comforting, and always a crowd favorite.",
  },
  coldBrew: {
    name: "Cold Brew",
    tagline: "Cool, calm, effortlessly chill.",
    description:
      "Nothing rattles you. You're laid-back, steady under pressure, and you savor every moment. While the world rushes by, you've figured out the secret: slow down and enjoy it.",
    recommendation:
      "Grab a cold brew on nitro and find a quiet spot. No rush \u2014 just smooth, easy sipping.",
  },
  mocha: {
    name: "Mocha",
    tagline: "A little sweet, a little bold.",
    description:
      "You're the creative one who mixes depth with fun. Indulgent, imaginative, and never boring. You see the world a little differently \u2014 and that's your superpower.",
    recommendation:
      "A mocha with extra whip is calling your name \u2014 rich, playful, and unapologetically sweet.",
  },
};

function getResult(answers: Personality[]): Personality {
  const counts: Record<Personality, number> = {
    espresso: 0,
    latte: 0,
    coldBrew: 0,
    mocha: 0,
  };

  answers.forEach((a) => counts[a]++);

  const maxCount = Math.max(...Object.values(counts));
  const tied = (Object.keys(counts) as Personality[]).filter(
    (p) => counts[p] === maxCount
  );

  if (tied.length === 1) return tied[0];

  // Tie-breaker: return the first tied personality that was selected
  for (const a of answers) {
    if (tied.includes(a)) return a;
  }

  return tied[0];
}

export default function Quiz() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">(
    "welcome"
  );
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function restart() {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex flex-col items-center text-center px-6 py-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-dark mb-4 leading-tight">
          What&apos;s Your Coffee Personality?
        </h1>
        <p className="text-lg md:text-xl text-brown-light max-w-md mb-10 leading-relaxed">
          Answer 7 fun questions and we&apos;ll match you with your perfect
          Basecamp Coffee drink.
        </p>
        <button
          onClick={() => setScreen("quiz")}
          className="bg-forest text-cream px-10 py-4 rounded-full text-lg font-semibold hover:bg-forest-light transition-colors cursor-pointer"
        >
          Start the Quiz
        </button>
      </div>
    );
  }

  // Result Screen
  if (screen === "result") {
    const personality = getResult(answers);
    const result = results[personality];

    return (
      <div className="flex flex-col items-center text-center px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-forest mb-3">
          Your coffee personality is
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-brown-dark mb-3">
          {result.name}
        </h1>
        <p className="font-serif text-xl md:text-2xl text-gold italic mb-8">
          &ldquo;{result.tagline}&rdquo;
        </p>
        <div className="bg-white rounded-2xl shadow-md p-8 max-w-lg mb-8">
          <p className="text-brown-text text-lg leading-relaxed mb-6">
            {result.description}
          </p>
          <div className="border-t border-cream-dark pt-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest mb-2">
              Our recommendation for you
            </p>
            <p className="text-brown-text text-lg leading-relaxed">
              {result.recommendation}
            </p>
          </div>
        </div>
        <button
          onClick={restart}
          className="bg-forest text-cream px-8 py-3 rounded-full text-base font-semibold hover:bg-forest-light transition-colors cursor-pointer"
        >
          Take It Again
        </button>
      </div>
    );
  }

  // Quiz Screen
  const q = questions[currentQuestion];

  return (
    <div className="flex flex-col items-center px-6 py-12 w-full">
      {/* Progress */}
      <div className="w-full max-w-lg mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-brown-light font-medium">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <div className="w-full bg-cream-dark rounded-full h-2">
          <div
            className="bg-forest rounded-full h-2 transition-all duration-300"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question */}
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-brown-dark text-center mb-8 max-w-lg">
        {q.question}
      </h2>

      {/* Answer Options */}
      <div className="flex flex-col gap-3 w-full max-w-lg">
        {q.answers.map((answer, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(answer.personality)}
            className="w-full text-left bg-white border-2 border-cream-dark rounded-xl px-6 py-4 text-brown-text text-base md:text-lg hover:border-forest hover:bg-cream transition-colors cursor-pointer"
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  );
}
