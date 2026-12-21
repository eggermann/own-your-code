---
name: proof-the-max
description: Ask once whether a new goal captures the most ambitious outcome the user can imagine. Use when the user sets a goal for an open-ended project, plan, or idea, or asks to think bigger. Skip routine steps and goals the user has already settled.
metadata:
  version: "1.1"
---

# Proof the Max

Ask once per new goal. If the user has already chosen to think bigger or to skip, follow that choice directly. Skip the check for routine work or a settled scope.

Phrase the question naturally in the user's language. Summarize [goal] briefly from what they said and preserve their constraints. Keep these two choice labels in this order.

> Thinking about what you ultimately want, is [goal] the most ambitious outcome you can imagine?
>
> 1. **Next bigger level thinking**
> 2. **Just ignore**
>
> If I hear nothing in 9 seconds, I'll keep going with your original goal.

Use a nonblocking question such as `request_user_input_async`. Start one 9-second window when you send it. Keep the turn open and do only work useful to either choice. Wait only for the time left. Act on a submitted number, label or clear equivalent immediately.

- **Next bigger level thinking (1)** — Now use the relevant conversation and project context. Look for an intended outcome, a bottleneck or a prior decision. Suggest one more ambitious outcome, explain why it matters and give a practical first step within the user's constraints. For example, if setup delays new hires, take “write a setup guide” to “help a new teammate run the first test independently on day one.” Treat an inferred goal as a suggestion. Get agreement before changing the scope.
- **Just ignore (2)** — Continue the original task immediately, without further discussion.

After 9 seconds without a reply, automatically follow option 2. A preselected option does not count as a reply. Silence never authorizes extra work or replaces required approval.

If the chat cannot receive a reply during the turn or time the wait, omit the timing promise. Offer the same choices alongside the original work and keep going. Honor a later request to think bigger without asking again.
