// ============================================================
//  YOUR QUESTION BANK
//  Add one block per clue. Copy an existing block and edit it.
//
//  date        "YYYY-MM-DD". Leave it out and the clue gets the
//              next free day from START_DATE, in list order.
//  clue        the clue text, without the letter count
//  answer      the answer. Use a space for multi-word answers,
//              e.g. "ICE CREAM" shows as (3,5)
//  definition  the exact words in the clue that define the answer
//              (gets underlined once solved)
//  hints       shown one at a time, lightest first
//  explanation shown after solving or revealing
//  setter      optional
// ============================================================

window.START_DATE = "2026-12-01";

window.CLUES = [
  {
    date: "2026-11-29",
    clue: "Pay attention: silent at sea",
    answer: "LISTEN",
    definition: "Pay attention",
    hints: [
      "The definition is at the start of the clue.",
      "\"at sea\" tells you to mix some letters up.",
      "Rearrange the letters of SILENT."
    ],
    explanation: "SILENT, rearranged (\"at sea\"), gives LISTEN, which means to pay attention.",
    setter: "Sample"
  },
  {
    date: "2026-11-30",
    clue: "Fruit found in vegetable mongers",
    answer: "LEMON",
    definition: "Fruit",
    hints: [
      "The definition is the first word.",
      "\"found in\" means the answer is hiding inside the words that follow.",
      "Look across the gap: vegetaBLE MONgers."
    ],
    explanation: "Hidden in vegetabLE MONgers is LEMON, a fruit.",
    setter: "Sample"
  },
  {
    // no date: takes the next free day from START_DATE
    clue: "Stop turning back cooking vessels",
    answer: "POTS",
    definition: "cooking vessels",
    hints: [
      "The definition is at the end.",
      "\"turning back\" means read something backwards.",
      "Reverse STOP."
    ],
    explanation: "STOP reversed (\"turning back\") gives POTS, which are cooking vessels.",
    setter: "Sample"
  }
];
