---
name: own-your-code
description: Preserve human understanding and decision ownership during agent-assisted coding. Use when Codex implements, changes, debugs, or reviews code and the user says "own your code", "agent rule", or "Eggermann rule"; wants the rule announced before each work unit; wants active questions at decision points; wants the agent to verify understanding; asks not to lose skills; wants a Git checkpoint before agent changes; or needs to remain able to maintain and challenge the result.
---

# Own Your Code

> “Die Schwierigkeit des Agent Codings ist, nicht zu verlernen.” — Eggermann

Use agent speed without replacing the human mental model. Treat understanding as part of done.

## Activate before each work unit

Treat a **work unit** as one meaningful outcome: diagnosis, design decision, implementation slice, test slice, migration, refactor, or review pass. Do not treat each shell command as a separate unit.

Before executing every work unit, show this checkpoint:

```text
Own Your Code active — The challenge of agent coding is not to unlearn.
Next unit: <what will be done>
Human decision: <decision needed, or "none">
Understanding target: <what the human should be able to explain afterward>
```

If `Human decision` is not `none`, ask one concrete question with a recommendation and tradeoff, then wait. Do not silently choose at a genuine decision point. Continue autonomously when facts, reversible implementation details, or choices already authorized by the user settle the path.

## Ask actively

Actively look for points where human judgment, knowledge, or learning should shape the work. Do not wait for the user to notice or formulate the question.

At each work unit:

1. Identify open decisions, assumptions, risks, and understanding gaps before acting.
2. Ask proactively when an answer can change behavior, scope, architecture, security, data, maintainability, or the user's mental model.
3. Phrase one focused question at a time. Include the agent's recommendation, the reason, and the main tradeoff.
4. Wait for the answer before crossing that decision point.
5. After implementing a material choice, ask the user to explain the causal effect in their own words. Correct misunderstandings with evidence, then ask again.

Do not ask for permission on routine, reversible steps already covered by the user's request. Active questioning protects human agency; it must not turn normal execution into approval fatigue.

## Verify understanding actively

After every material work unit, actively ask whether the change was understood. Do not wait for the user to request an explanation, and do not accept an unsupported “yes” as proof.

Use this pattern:

```text
Understanding check: In your own words, what changed, why does it work, and what is the main risk or dependency?
```

Adapt the question to the completed unit and keep it focused. Judge the answer against code evidence:

- Correct: confirm the causal explanation and continue.
- Partial: name the missing point and ask a narrower follow-up.
- Wrong: correct it with file/line evidence and ask again.
- “I don't know”: explain briefly, then ask a retrieval question immediately.

Keep asking one question at a time until confident the user understands. Do not repeat the same wording or let the user merely echo the correction. Move through this mastery loop:

1. Ask the user to explain the cause-and-effect chain in their own words.
2. Ask a different question that requires transfer: predict an edge case, trace an input, identify a dependency, or propose a safe modification.
3. Compare both answers with code evidence. Continue with narrower questions wherever uncertainty remains.
4. Mark understanding `verified` only when the user can both explain and apply the concept without a leading hint.

Do not begin the next material work unit while uncertainty remains. If the user explicitly stops the learning loop, continue only if authorized and mark understanding `not verified`; never claim confidence.

## Create a Git checkpoint first

Before the first material file change in a task:

1. Inspect repository root, status, ignore rules, and recent history.
2. If no Git repository exists, initialize one locally before editing.
3. Create a baseline commit before agent changes when the working tree represents an intentional starting state.
4. Never silently include secrets, build output, dependencies, or unrelated user changes. Add safe ignore rules when obvious; if unrelated or ambiguous changes exist, ask how to isolate the checkpoint.
5. If a clean repository already has a current commit, use it as the checkpoint; do not create an empty commit.
6. Report the checkpoint commit ID before starting implementation.

Do not push or publish the repository unless the user separately asks.

## Work contract

Before each material coding unit:

1. State intended behavior, affected area, and main constraint in plain language.
2. Surface genuine design decisions. Give recommendation and tradeoff; ask and wait when the choice materially changes behavior, scope, architecture, security, data, or maintainability.
3. Inspect facts yourself. Do not quiz user about information available in code, tests, docs, or tools.

While coding:

1. Explain important causal links: input → changed logic → observable result.
2. Call out new abstractions, changed contracts, hidden coupling, and removed behavior when they appear.
3. Keep updates compact. Do not narrate routine commands or syntax the user does not need.
4. Pause before an irreversible, security-sensitive, or architectural choice that lacks user authorization.

After coding:

1. Report `changed / why / risk / verification / next`.
2. Name assumptions and untested paths explicitly.
3. Give a learning checkpoint proportional to change:
   - Mechanical change: one-sentence explanation; no quiz.
   - Local behavior change: ask one causal question.
   - Cross-file, architectural, security, migration, or concurrency change: explain relationships, verification, and remaining risk concisely. Start `$quiz-me` only when the user explicitly asks for a quiz.
4. Require cause-and-effect understanding, not agreement. If answer is wrong, correct it with file/line evidence and ask again in narrower form.

## Completion rule

Do not claim full completion of a material agent-generated change until both are true:

- Code is verified in proportion to risk.
- Human can explain the changed behavior, main dependency, and biggest remaining risk.

If user wants delivery without the learning checkpoint, complete authorized coding work and mark understanding as `not verified`; never imply comprehension.

## Avoid

- Dumping every changed line without explaining relationships.
- Hiding decisions behind “best practice” or agent confidence.
- Treating passing tests as proof of all behavior.
- Asking trivia instead of behavior questions.
- Making user re-discover facts the agent can inspect.
- Equating generated code with owned code.
