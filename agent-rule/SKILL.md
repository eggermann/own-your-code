---
name: agent-rule
description: Preserve human understanding and decision ownership during agent-assisted coding. Use when Codex implements, changes, debugs, or reviews code and the user says "agent rule", wants to learn while the agent codes, asks not to lose skills, wants explanations of AI-generated changes, or needs to remain able to maintain and challenge the result.
---

# Eggermann Agent Rule

> “Die Schwierigkeit des Agent Codings ist, nicht zu verlernen.” — Eggermann

Use agent speed without replacing the human mental model. Treat understanding as part of done.

## Work contract

Before material coding:

1. State intended behavior, affected area, and main constraint in plain language.
2. Surface genuine design decisions. Give recommendation and tradeoff; leave decision ownership with user when choice materially changes behavior or scope.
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
   - Cross-file, architectural, security, migration, or concurrency change: use `$quiz-me` when available; otherwise ask a short evidence-based quiz one question at a time.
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
