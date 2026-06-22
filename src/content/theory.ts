export type ExplanationLevel = 'simple' | 'visual' | 'maths';

export interface TheoryExample {
  title: string;
  setup: string;
  question: string;
  answer: string;
  /** LaTeX formula for this example */
  maths?: string;
}

export interface TheorySection {
  id: string;
  title: string;
  simple: string;
  visual?: string;
  /** Optional plain-language note shown above the LaTeX block */
  mathsNote?: string;
  /** LaTeX source (display math) */
  maths?: string;
  examples?: TheoryExample[];
  callout?: string;
  relatedIds?: string[];
}

export const theorySections: TheorySection[] = [
  {
    id: 'probability-basics',
    title: 'Probability basics',
    simple:
      'Probability is a number between 0 and 1 that describes how likely something is. A probability of 0 means impossible. A probability of 1 means certain. If something has probability 1/3, we expect it to happen about once every three similar tries.',
    visual:
      'Think of a sample space as a complete list of everything that could happen. An event is one or more outcomes from that list. With 3 doors and 1 car, the sample space has 3 equally likely outcomes: car behind Door 1, car behind Door 2, or car behind Door 3.',
    mathsNote: 'For equally likely outcomes:',
    maths: String.raw`P(\text{event}) = \frac{\text{favourable outcomes}}{\text{total outcomes}}`,
    examples: [
      {
        title: 'Fair die',
        setup: 'You roll a fair six-sided die once.',
        question: 'What is P(rolling a 4)?',
        answer: 'One face out of six is a 4, so the probability is 1/6.',
        maths: String.raw`P(4) = \frac{1}{6}`,
      },
      {
        title: 'Monty Hall start',
        setup: 'You pick Door 1 in the classic game.',
        question: 'What is P(your door has the car)?',
        answer: 'All doors are equally likely at the start, so 1 in 3.',
        maths: String.raw`P(\text{car behind Door 1}) = \frac{1}{3}`,
      },
    ],
    relatedIds: ['conditional-probability'],
  },
  {
    id: 'conditional-probability',
    title: 'Conditional probability',
    simple:
      'Conditional probability answers: how likely is something now that we know something else happened? New information can change what we believe — but only when that information is related to what we are asking about.',
    visual:
      'Imagine you learn the host opened Door 3 and it had a goat. That does not change whether your first pick was lucky. It does change what you know about the remaining closed doors. Conditioning means we restrict attention to situations where the new fact is true.',
    mathsNote:
      'Read the vertical bar as “given”. We shrink the sample space to outcomes where B happened:',
    maths: String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) > 0`,
    examples: [
      {
        title: 'Cards',
        setup: 'A card is drawn from a standard 52-card deck. You are told it is a heart.',
        question: 'What is P(king | heart)?',
        answer: 'Among the 13 hearts, exactly 1 is a king. So 1/13.',
        maths: String.raw`P(\text{king} \mid \text{heart}) = \frac{1}{13}`,
      },
      {
        title: 'Monty Hall',
        setup: 'You chose Door 1. The host opened Door 3, revealing a goat.',
        question: 'What is P(car behind Door 2 | host opened Door 3)?',
        answer:
          'Given the host rules, the car is twice as likely to be behind Door 2 as behind Door 1. So Door 2 has probability 2/3.',
        maths: String.raw`P(\text{car at Door 2} \mid \text{host opened Door 3}) = \frac{2}{3}`,
      },
    ],
    callout:
      'Conditional probability is not the same as causation. “Given” means we are looking at a smaller set of possibilities, not that one event caused the other.',
    relatedIds: ['independence', 'bayes-theorem'],
  },
  {
    id: 'independence',
    title: 'Independence vs useful information',
    simple:
      'Two events are independent if learning one tells you nothing about the other. Coin flips are independent: a past heads does not change the next flip. The Monty Hall host is not independent of where the car is — the host uses that knowledge deliberately.',
    visual:
      'Independent: two separate coin tosses. Dependent: the host opens a goat door after seeing your pick and knowing all prizes. The host action is connected to hidden information, so probabilities update.',
    mathsNote: 'Events A and B are independent when either equivalent holds:',
    maths: String.raw`\begin{aligned}
P(A \mid B) &= P(A) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}`,
    examples: [
      {
        title: 'Two coin flips',
        setup: 'You flip a fair coin twice.',
        question: 'Does the first flip affect P(heads on flip 2)?',
        answer: 'No. P(heads on flip 2 | heads on flip 1) = 1/2 = P(heads on flip 2).',
        maths: String.raw`P(H_2 \mid H_1) = P(H_2) = \frac{1}{2}`,
      },
      {
        title: 'Random host (wrong model)',
        setup: 'Suppose the host opened a random door instead of a known goat.',
        question: 'Would stay and switch then be 50/50?',
        answer:
          'If the host could accidentally reveal the car, the maths changes. The classic puzzle assumes a knowledgeable host who always reveals a goat.',
      },
    ],
    callout:
      'The 50/50 misconception often comes from treating the host like a random door-opener. The classic Monty Hall host is not random.',
    relatedIds: ['conditional-probability', 'monty-hall-bayes'],
  },
  {
    id: 'law-total-probability',
    title: 'Law of total probability',
    simple:
      'Sometimes an event can happen in several disjoint ways. The law of total probability adds up the probability of each route. This is useful when you first figure out which “case” you are in, then combine them.',
    visual:
      'Split the world into cases that cover everything and do not overlap. Find the probability of your event in each case, weight each case by how likely it is, then add.',
    mathsNote: 'If B₁, B₂, …, Bₙ partition the sample space:',
    maths: String.raw`P(A) = \sum_{i=1}^{n} P(A \mid B_i)\,P(B_i)`,
    examples: [
      {
        title: 'Switching wins in Monty Hall',
        setup: 'You always switch in the classic game.',
        question: 'Why is P(switch wins) = 2/3?',
        answer:
          'Case 1: your first pick was right (probability 1/3) → switching loses. Case 2: your first pick was wrong (probability 2/3) → switching wins.',
        maths: String.raw`\begin{aligned}
P(\text{win}\mid\text{switch}) &= P(\text{wrong first})\cdot 1 + P(\text{right first})\cdot 0 \\
&= \frac{2}{3}\cdot 1 + \frac{1}{3}\cdot 0 = \frac{2}{3}
\end{aligned}`,
      },
    ],
    relatedIds: ['conditional-probability', 'bayes-theorem'],
  },
  {
    id: 'bayes-theorem',
    title: "Bayes' theorem",
    simple:
      "Bayes' theorem is a formula for turning a probability “backwards”. You might know how likely evidence is when a hypothesis is true, and Bayes helps you find how likely the hypothesis is after seeing the evidence.",
    visual:
      'Start with a prior belief. Observe evidence. Bayes tells you how to update to a posterior belief. In Monty Hall, after the host reveals a goat, we update the chance each remaining door hides the car.',
    mathsNote:
      'H = hypothesis, E = evidence. P(H) is the prior; P(H | E) is the posterior:',
    maths: String.raw`P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}`,
    examples: [
      {
        title: 'Medical test (base rates matter)',
        setup:
          'A disease affects 1% of people. A test is 99% accurate for sick and healthy people. You test positive.',
        question: 'What is P(actually sick | positive test)?',
        answer:
          'About 50%, not 99%. Rare diseases stay rare even with good tests — because most people are healthy. This is why base rates matter.',
        maths: String.raw`P(\text{sick} \mid +) = \frac{0.01 \times 0.99}{0.01 \times 0.99 + 0.99 \times 0.01} \approx 0.50`,
      },
      {
        title: 'Door 2 after host opens Door 3',
        setup: 'You picked Door 1. Host opened Door 3 (goat).',
        question: 'What is P(car at Door 2 | host opened Door 3)?',
        answer:
          'Prior P(car at Door 2) = 1/3. The host behaviour makes the evidence much more likely if the car is at Door 2 than at Door 1. Posterior becomes 2/3.',
        maths: String.raw`P(D_2 \mid \text{host opened } D_3) = \frac{2}{3}`,
      },
    ],
    callout:
      "You do not need Bayes' theorem to enjoy the game, but it explains why rational players update beliefs after the host acts.",
    relatedIds: ['monty-hall-bayes', 'law-total-probability'],
  },
  {
    id: 'monty-hall-bayes',
    title: 'Monty Hall through Bayes',
    simple:
      'After you pick Door 1 and the host opens a goat door, ask: which closed door is more likely to have the car? Your first door still has only a 1/3 chance. The other closed door inherits the remaining 2/3 from the two doors you did not originally choose.',
    visual:
      'Three cases before the host acts: car behind Door 1, 2, or 3 (each 1/3). If you picked Door 1 and the host opens Door 3, the car cannot be there. In the cases where the car was behind Door 2, the host must open Door 3. In the case where the car was behind Door 1, the host could open Door 2 or 3. Counting these cases shows switching wins 2/3 of the time.',
    mathsNote: 'Let H₂ = car behind Door 2, E = host opens Door 3:',
    maths: String.raw`\begin{aligned}
P(H_2) &= \frac{1}{3} \\
P(E \mid H_2) &= 1 \\
P(E \mid \text{car at Door 1}) &= \frac{1}{2} \\[0.4em]
P(H_2 \mid E) &= \frac{P(E \mid H_2)\,P(H_2)}{P(E)} = \frac{1 \cdot \frac{1}{3}}{\frac{1}{3} + \frac{1}{2}\cdot\frac{1}{3}} = \frac{2}{3}
\end{aligned}`,
    examples: [
      {
        title: 'Case table',
        setup: 'You pick Door 1. Host always opens a goat.',
        question: 'In how many of 3 equally likely car positions does switching win?',
        answer: 'Switching wins when the car is behind Door 2 or Door 3 — 2 out of 3 cases.',
      },
    ],
    relatedIds: ['bayes-theorem', 'generalized-monty'],
  },
  {
    id: 'generalized-monty',
    title: 'Generalized Monty Hall',
    simple:
      'With more doors, your first pick is less likely to hit the car, and switching can become even more attractive — depending on how many goat doors the host reveals. The host rules must be stated clearly; probabilities follow from those rules.',
    visual:
      'With 10 doors and 1 car, your first pick has a 1/10 chance. The other 9 doors share 9/10. If the host reveals 8 goats from among the doors you did not pick, the last unopened alternative concentrates much of that 9/10 probability.',
    mathsNote: 'D = doors, C = cars, R = goat doors revealed by host:',
    maths: String.raw`\begin{aligned}
P_{\text{stay}} &= \frac{C}{D} \\[0.4em]
P_{\text{switch}} &= \frac{C(D-1)}{D(D-1-R)}
\end{aligned}`,
    examples: [
      {
        title: '10 doors',
        setup: '10 doors, 1 car, host reveals 8 goats from doors you did not pick.',
        question: 'What are stay and switch probabilities?',
        answer: 'Stay wins 1/10 of the time. Switch wins 9/10 of the time.',
        maths: String.raw`P_{\text{stay}} = \frac{1}{10}, \quad P_{\text{switch}} = \frac{9}{10}`,
      },
    ],
    relatedIds: ['simulation-theory'],
  },
  {
    id: 'simulation-theory',
    title: 'Simulation and theory together',
    simple:
      'Theory gives the long-run expectation. Simulation repeats the game many times to see that pattern emerge. One round can mislead; thousands of rounds usually align with the formulas.',
    visual:
      'A small batch of games looks noisy. A large batch stabilises near the theoretical stay and switch percentages. Use simulation to build intuition, then use theory to explain why.',
    mathsNote: 'Law of large numbers and Monte Carlo estimation:',
    maths: String.raw`\hat{p}_n \xrightarrow{n\to\infty} p \qquad\text{(empirical frequency converges to true probability)}`,
    examples: [
      {
        title: 'Classic convergence',
        setup: 'Run 10,000 classic games with always-switch.',
        question: 'What win rate should appear?',
        answer: 'Close to 2/3 ≈ 66.7%, though any finite run can differ slightly.',
        maths: String.raw`\lim_{n\to\infty} \hat{p}_n = \frac{2}{3}`,
      },
    ],
    relatedIds: ['probability-basics'],
  },
];

export function getTheorySection(id: string): TheorySection | undefined {
  return theorySections.find((s) => s.id === id);
}
