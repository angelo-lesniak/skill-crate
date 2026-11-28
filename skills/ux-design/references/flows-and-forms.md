# Flows and forms

## Ask

- A table per form: field, why it is needed, who answers, how it is
  checked. A field without a reason goes.
- For occasional users who are not experts, one question (or one tightly
  linked pair) per screen; grouped forms for daily expert use.
- A one-question-per-screen flow ends on a page that lists the answers,
  each with a link back to change it.
- No account or sign-up before the first useful result.
- Visible labels, `autocomplete` on personal data, input types that
  bring the right keyboard.
- Use a provider's hosted checkout or payment element; never build card
  fields by hand.

## Errors

- Validate when the user leaves a field or the input is complete, not on
  every keystroke; clear the error as soon as the input is valid.
- The error sits next to its field and in a summary that receives focus
  and links to each field, in the same words.
- Keep every input after an error.
- After a failed save or payment, say what did not happen (nothing was
  charged, nothing was lost) and what to do next.

## Cost and consequence

- Totals, fees, and effects that cannot be undone show before the commit
  action; a running summary stays visible through a multi-step flow.
- The commit button names the result and the amount ("Pay €42").

## Trust and engagement

- Trust comes from evidence the app has: who, when, how many. No
  invented badges, ratings, or social proof.
- Streaks, reminders, and nudges only toward a goal the user chose, with
  slack and a one-step off switch.
- No guilt or shame wording; a decline option is neutral ("No thanks",
  not "I don't care about my progress").
- Friction is allowed when it protects the user and they asked for it.

Checks: Playwright types partial input and sees no error before blur;
the error disappears on a valid fix; the commit screen shows the final
amount at 320 px and on desktop; generic primary labels (Submit, OK,
Continue without an object) are flagged.
