export const aiIntro = {
  title: ["Engineer-led.", "AI-assisted."],
  body: "I define the problem and the design. The model drafts. I review, test and own every line that ships.",
}

export const aiTools = [
  { name: "Claude Code", use: "Agentic coding from the terminal, across the whole repository." },
  { name: "Codex", use: "Delegated tasks that run in the background." },
  { name: "Cursor", use: "In-editor edits and refactors with codebase context." },
  { name: "GitHub Copilot", use: "Inline completion as I type." },
]

export const aiWorkflow = [
  {
    stage: "Prompting",
    title: "Context first",
    body: "I give the model what a new teammate would need: the goal, the constraints and what done looks like.",
    log: [
      ["goal", "one scoped change"],
      ["context", "files, conventions, constraints"],
      ["done when", "acceptance criteria listed"],
    ],
  },
  {
    stage: "Planning",
    title: "Plan before code",
    body: "For anything non-trivial, the assistant proposes an approach first. I challenge it, adjust it, then approve it.",
    log: [
      ["propose", "approach and files to change"],
      ["question", "edge cases, trade-offs"],
      ["approve", "plan locked before code"],
    ],
  },
  {
    stage: "Agentic coding",
    title: "Delegate the build",
    body: "An agent carries out the plan across files while I read the diff as it forms and correct course early.",
    log: [
      ["edit", "changes across the codebase"],
      ["run", "build, lint, type check"],
      ["steer", "small corrections, early"],
    ],
  },
  {
    stage: "Debugging",
    title: "Debug with evidence",
    body: "I hand over the trace, logs and failing case, ask for ranked causes, and confirm the cause before accepting a fix.",
    log: [
      ["input", "trace, logs, failing case"],
      ["hypotheses", "ranked by likelihood"],
      ["verify", "reproduce, then fix"],
    ],
  },
  {
    stage: "Code review",
    title: "Review every diff",
    body: "AI reviews my changes before a teammate does. I review everything AI writes. Nothing merges that I can't explain.",
    log: [
      ["ai reviews", "my diff, before the PR"],
      ["i review", "every generated line"],
      ["merge", "only what I can explain"],
    ],
  },
  {
    stage: "Testing",
    title: "Test what matters",
    body: "I draft test cases from the requirements, unhappy paths included, and keep the ones that prove behaviour.",
    log: [
      ["derive", "cases from requirements"],
      ["cover", "unhappy paths too"],
      ["keep", "tests that prove behaviour"],
    ],
  },
]

export const aiPrinciples = [
  { title: "I own the output", body: "AI drafts, I decide. Every change that ships is one I can defend." },
  { title: "Speed without shortcuts", body: "Time saved goes into review, edge cases and polish." },
  { title: "Fundamentals first", body: "Knowing React, state and the network is what lets me direct an agent and spot when it's wrong." },
]
