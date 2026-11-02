# Documentation guidelines

Use these guidelines to decide what information a project's documentation
needs, where each fact belongs, and how much detail to include.

## How to apply this guide

This guide is not a template. Do not create every section or page mentioned
here, and do not treat every listed item as required. Numeric limits,
suggested structures, and review questions are cues to inspect the text, not
metrics to satisfy. Do not count words, headings, or page types to claim
compliance.

If two goals conflict, use this order:

1. Keep the information correct and the reader safe.
2. Help the reader complete the task and recover from plausible problems.
3. Keep each fact consistent with its main source.
4. Make the text concise and follow the preferred style.

Every documentation task follows six rules:

1. State who the documentation is for and what that reader needs to do.
2. Show the shortest correct path to a useful result.
3. Explain unexpected costs, risks, and limits before the affected action or
   decision.
4. Explain how to recognize success when the result is not clear.
5. Maintain each changing fact in one main source. If a fact comes from
   several sources, define how it is produced.
6. Add information only when it helps the reader decide, act, verify, or
   recover, and stop when the reader can do so safely.

## Name the reader

Before writing, identify who needs the information:

- **User:** uses the product, service, tool, or API.
- **Developer:** changes the implementation.
- **Maintainer:** is responsible for technical direction, releases, and
  long-term operation.
- **Operator:** deploys and monitors a running system or restores it after a
  failure.
- **Contributor:** an external or occasional developer in a project that
  accepts contributions.

These roles can overlap, and a user can also be a developer. Use the terms that
fit the project. A private project usually needs developer and maintainer
information, not instructions for external contributors.

## Decide what information is required

Use these three levels:

- **Core:** Include information that a specific reader group needs for its
  main task. Make it easy to find. It can appear in a README, command help,
  generated API page, source header, or operations guide. It does not need a
  separate page.
- **Required when relevant:** Include the information only when its
  condition in "Add information only when its condition applies" holds for
  the project. Include it on an existing page, generate it, or provide a
  link to its main source.
- **Optional:** Add the information only when feedback, testing, support
  questions, or another clear observation shows that it helps readers.

These levels decide whether information is needed. They do not decide whether
the information needs a separate page.

### Decide how much detail to include

Consider these three factors separately:

| Factor | Ask | Effect on the documentation |
| --- | --- | --- |
| Reader need | How many readers need this, and how often? | How easy the information is to find and how early it appears |
| Harm from mistakes | What happens if the reader gets it wrong? | Warning strength, success checks, recovery help, and how carefully to review it |
| Rate of change | How often can the fact or process change? | Who maintains the source, whether to generate it, how to keep copies current, and how often to review it |

A rare recovery action that can delete data needs strong warnings in its
operations guide, not a prominent place on every reader's entry page. A
common low-risk command needs prominent placement but little safety explanation.

### Decide whether information belongs

Before adding or retaining information, ask:

1. Does it change the intended reader's decision or action?
2. Could omission cause a plausible failure or misunderstanding?
3. Is it specific to the project or its use of an external technology?
4. Is this the page that owns the fact, or the right place to explain what
   it means and link to its owner?
5. Is the intended reader group likely to need it here?

If most answers are no, remove the information or replace it with a link.
For a general technology, keep only the project-specific requirement or
consequence and link to the technology's own documentation.

A failure is **plausible** only when behavior, tests, recorded problems, or
normal dependency behavior show that it can happen. A fact is **obvious** only
when the intended reader already knows it and this project does not behave
differently; it is not obvious merely because the author knows it. Do not
invent readers, failures, differences, alternatives, comparisons, or support
claims for completeness, and do not imply that undocumented behavior is
guaranteed.

### Remove information that no longer helps

Delete, merge, redirect, or archive documentation when:

- the feature, workflow, or audience no longer exists;
- an interface, schema, command, or reliable external source now answers the
  question well enough;
- the condition that required the information no longer applies;
- two pages serve the same purpose;
- an example or screenshot is stale and no longer worth maintaining.

Follow the project's retention policies for legal, security, incident, release,
and validation records. Delete a record that no current claim or policy
depends on; version control keeps its history.

### Add information only when its condition applies

When a condition in this table applies, provide the information. Create a
separate page only for a distinct reader or task, or when the information
would make an existing page's main task hard to find, and give the new page a
place in navigation.

| Information | Include it when... |
| --- | --- |
| Intended readers, suitability, or differences | Readers must decide whether the project meets their needs or how they can use it |
| Non-goals and deliberate omissions | Readers are likely to expect a feature or behavior the project chose not to provide |
| Task-based navigation | Readers can no longer scan the available routes from the entry page |
| Glossary | Readers repeatedly encounter project-specific or easily confused terms |
| Word list | Several writers need to use repeated terms consistently |
| Configuration reference | Readers can meaningfully change several settings |
| API or compatibility policy | Other software depends on stable behavior, versions, or deprecation rules |
| Version or variant scope | Readers can encounter multiple maintained releases, API versions, deployment modes, or significantly different configurations |
| Platform or environment setup | The project behaves differently, or needs extra configuration, on a platform, terminal, shell, or runtime that readers use |
| Support or validation status | The project makes compatibility, reliability, or maintenance claims |
| Troubleshooting entries | Failures recur, are non-obvious, or are expensive to diagnose |
| Security information | Project-specific choices affect credentials, private data, untrusted input, or network exposure |
| Operations information | The project requires substantial deployment, monitoring, failure handling, backup, or recovery work |
| Upgrade information | Updates require migrations, compatibility decisions, or manual steps |
| Architecture information | Developers need boundaries or decisions to make safe changes |
| Developer setup | Another person, or the author after a long gap, could not reproduce the environment safely |
| Contribution process | External or occasional contributors need a workflow different from normal development |
| Ownership or help | Existing team systems do not clearly show who is responsible or how to get help |
| Changelog | Users or dependent teams need to understand behavior changes |
| FAQ | Questions have actually recurred |
| Roadmap | A specific reader group needs to know the project's future direction |

Link to an adequate organization-wide policy instead of copying it.

When several versions or variants coexist, each page must say which ones it
describes or provide a clear selector. Archived or older material must not
appear to describe the current version.

## Own each topic on one page

The **main source** is where a fact is maintained and kept current; the
**owner page** states it for readers. When they differ, the owner page links
to the main source or is generated from it.

Each topic, and each changing fact, has one owner page: the page whose title
names the topic. It holds the complete commands, options, behavior, and
policy. If no title names the topic, the owner is the page that already
covers it most completely; a section heading is not a title.

A project's documentation checklist, normally a section of its
`CONTRIBUTING.md`, names the owner for each kind of fact, for example
command-line flags, settings and defaults, file locations, the permission
model, and supported platforms, and the project's navigation file, changelog
rule, and verification commands.

A page that is not the owner may include, about that topic:

- one sentence of definition;
- the commands, paths, or values the task on this page needs, without their
  options or conditions;
- a safety warning attached to an action on this page;
- a link sentence that names what the owner page adds.

For example, a setup page says that settings are read from a configuration
file in the project directory, shows the one key the setup needs, and links
to the configuration reference for all keys and their defaults.

A non-owner page must not include a table, list, option block, multi-paragraph
policy, or procedure that the owner page holds. A subset is allowed when its
heading names the task or labels it as a subset, for example "Continue later"
or "Commonly used". It holds only the items that task needs and ends with a
link to the full set. Do not reuse the full set's title for a subset.

When the same sentence, table, or block appears on several pages:

- choose the owner;
- reduce the other copies to the items above;
- record the owner in the project's documentation checklist.

When two pages each say "see the other for details", neither is the owner;
choose one.

Write a link as a sentence that names what the target adds, for example "See
Providers for all supported providers, environment variables, and
cloud-provider setup." A link that says only "see X for details" does not let
the reader decide whether to follow it.

## Give each page one main purpose

The title, introduction, headings, and examples serve one task or
question. Move a secondary subject when it is useful on its own or hides the
main task. Do not split a short page that is already clear.

Common page types answer different questions:

| Page type | Main question |
| --- | --- |
| Entry page | What is this, what can I do first, and what important limit affects use? |
| Hub page | Which page answers my question? |
| Tutorial | How can I succeed for the first time? |
| How-to guide | How do I complete this task? |
| Reference | What are the exact commands, fields, defaults, constraints, or APIs? |
| Explanation | Why does this concept or design work this way? |
| Troubleshooting | What caused this symptom, and how do I recover? |
| Developer guide | How do I set up, test, change, and review this project safely? |
| Operations guide | How do I operate and diagnose the system, limit an incident, and restore service? |
| Evidence page | What was checked, under which conditions, and when? An example is a validation-status table |

A hub page holds navigation only: every page, grouped by reader and task,
with one line per page that says what the reader gets there.

### Put what the reader needs first on the entry page

On the first screen of an entry page, answer three questions in this order:

1. What does the project do?
2. What makes it different from the obvious alternative?
3. What is the shortest path to a first useful result?

On the shortest path, state a cost or prerequisite the reader would not
expect before the action that incurs it, for example a large download, a
long build, specific hardware, or a paid service. Put project status, scope
limits, and requests to the reader after the shortest path unless a risk is
attached to an immediate action.

Readers of a public project must decide whether to adopt it. Say what makes
the project different as something the reader can verify, not as an
adjective. You can compare the project with a kind of alternative when the
comparison states a verifiable fact, for example "a desktop installer is
simpler if you only need X." For a private project, explain intended
readers, alternatives, and differences only when readers must choose between
options.

The entry page owns the shortest path: the commands a prepared reader runs to
a first result, each in the one form the reader needs. Everything past that
result belongs to the page that owns it. End the shortest path with one link
for each likely next need, for example the task failed or the next task. When
two entry surfaces exist, for example a package-registry README and a
documentation home page, one owns the shortest path and the other carries a
copy that names its owner. Every other section of an entry page follows the
rules in "Own each topic on one page" for a page that is not the owner.

### Order each page predictably

Start each page with its title and one or two sentences that define the
subject or state what the reader can do, for example "Themes are JSON files
that define the colors of the interface." When a neighboring page covers the
rest of the subject, name it in the opening. A reader who lands on the page
from search must know within the first screen whether to stay.

Open a section with its first fact or action. Do not restate the heading,
announce what the section covers, or begin with background.

Before commands or options whose results depend on a concept, state the
concept in one sentence so that the reader can predict the result, for
example "A profile is a named set of settings, and every command uses the
active profile."

Add a table of contents only when the project's other pages of this kind
have one and the rendering site does not generate one. Put it before the
first section and keep it in step with the headings.

Pages of the same kind, such as one per resource type, platform, or provider,
use the same section order and the same table columns, so that a reader who
learned one page can predict the next. Put the section the reader needs in
order to act first, for example where a file goes before how it is formatted.

On a developer or maintainer page that describes behavior code defines, name
the defining files or symbols near the top, so that a maintainer knows what to
re-read when the code changes.

Use a noun phrase as the heading of a reference or concept section, such as
"Locations" or "Environment variables", and an imperative for a procedure,
such as "Start the server". When a section is about one command, key, or
setting, put the literal in the heading. Do not use a question as a heading
outside an FAQ. Use one capitalization style for headings across the project.

When a page's known failures belong to its one task, put them in a final
section of that page; create a troubleshooting page only when failures span
several tasks.

### Choose the form from the shape of the information

| Shape | Form |
| --- | --- |
| Three or more items with the same attributes, such as name, type, default, and description | A table with one row per item and fixed columns, for example `Setting`, `Type`, `Default`, `Description`; use `-` for no default; group a long table under one heading per concern |
| Alternatives the reader must choose between | A comparison table with the alternatives as columns and the deciding attributes as rows, followed by one sentence that says which alternative to choose under which condition |
| A set of commands or flags | A code block with one command per line and a trailing comment on each line |
| A small closed set of allowed values | Inline code-formatted values in prose |
| Short items that do not share attributes | A bulleted list |
| Two or three short parallel cases | A bold run-in label instead of a heading |
| A behavior with ordered effects | A numbered list of the effects |

State a default as a fact with its literal value in code formatting, in the
same sentence or table row as the option: "The default port is `8080`." or
"`ask` (default)". Write a fallback chain or precedence as one ordered
sentence: "precedence is the flag, then the environment variable, then the
setting."

When a page introduces a file, directory, setting, or resource, state its
location and its scope in the same place, for example a Location and Scope table
for configuration files. For a setting or interface, also answer, next to the
affected entry, the questions that apply:

- Which source wins when values conflict, and do values merge or replace?
- Do omitted, empty, invalid, or duplicate values behave differently?
- When does a change take effect, and is a restart or reload required?
- What is saved, replaced, or lost, and what can the reader undo?

Write a caveat as a plain declarative sentence directly after the statement it
qualifies, without a "Note" label: "The cleanup command deletes the cache.
Downloaded files remain in the data directory." Give the reason for an
instruction in the same sentence or the next one: "Keep `--host 127.0.0.1`
for local-only access." Use a labeled callout, a block quote that starts with
a bold label such as **Security:**, only for a risk that applies to a whole
section, and place it at the section where the reader acts. Do not open a
section with rationale; put rationale that does not change an action on an
explanation page or link to it.

Put the reverse of an action next to the action: uninstall next to install,
disable next to enable, revert next to apply. State what the reverse leaves
behind, for example configuration and data that an uninstall keeps.

State a boundary the reader might assume is wider than it is as a plain
negative: "The allowlist is not a sandbox; it does not restrict what an
allowed command can do." When the project deliberately omits something
readers expect, say so, name the alternative, and link to the reasoning.

Use inline code for every literal the reader types or reads verbatim:
commands, flags, paths, file names, configuration keys and values, environment
variables, and interface commands. Use bold only for an interface label the
reader must find on screen, the label of a callout, a run-in label for a short
parallel case, and a term where it is defined. Do not use bold for emphasis.

### Include only the procedure details readers need

Every procedure needs a goal and an action. Also include:

- prerequisites or consequences when they are non-obvious;
- an expected result when success is not clear;
- a success check when the action can appear to succeed but fail;
- recovery instructions when failure is plausible or costly;
- a next step when readers commonly need one.

Keep one meaningful action or decision in each step. Keep commands together
when separating them would add steps the reader does not need or hide how
they depend on each other.

Make each example the smallest complete case a reader can run without edits or
with clearly marked placeholders. Use one example per task; add a second only
when readers face a real branching decision. After a reference table, add an
example only when the value shape is not obvious from the table. When an
automated check cannot run an example, state the version or date it was
written for.

For emergency procedures, start with safe assessment, containment, and clear
conditions for stopping. Do not delay a safe diagnostic step with unrelated
background information.

A troubleshooting entry normally contains a symptom, likely cause, diagnostic
step, fix, and success check. A low-risk entry can be one bold symptom label
followed by the fix. Add instructions for asking for help only where a support
channel actually exists.

## Decide whether a diagram is needed

Add a diagram only when all of these conditions apply:

1. **The concept is difficult to understand from prose alone.** The reader
   must trace relationships, boundaries, hand-offs, branching decisions, state
   transitions, parallel paths, feedback loops, or movement across several
   components.
2. **The concept is important to the project.** It is Core or Required when
   relevant, affects a reader's ability to change, operate, diagnose, or use
   the system safely, or its omission could cause a plausible misunderstanding.
3. **The diagram improves comprehension.** It answers a specific reader
   question more directly than a short paragraph, list, or table, and its facts
   can be verified against the page's main sources.

Do not add a diagram only to decorate a page, repeat nearby prose, summarize a
simple procedure, or represent exact values that a table communicates more
clearly. Prefer updating an existing diagram over creating a second view of the
same concept.

Before drawing, state the question the diagram must answer and choose the
form that matches it:

- a flowchart for topology, dependencies, data flow, or decisions;
- a sequence diagram when the order of interactions matters;
- a state diagram when the allowed states and transitions matter;
- prose or a table when order and relationships are not the source of
  difficulty.

Design a Mermaid diagram for the limited width of rendered documentation:
a wide diagram is scaled down until it is unreadable. Use `TB` unless the
concept is a short linear progression with few layers; keep labels short
and wrap them at meaningful phrases with `<br/>`; put qualifications in the
surrounding prose. When a diagram has many nodes, long chains, cross-layer
edges, or more than a handful of sequence participants, split it into an
overview and one focused detail diagram per part instead of shrinking it.

Introduce the diagram in prose and explain its important consequence after
it. Do not rely on color alone: labels, shapes, line styles, and surrounding
text must communicate the meaning, and the diagram must not be the only
location of a safety-critical fact.

## Separate promises from evidence

Status words answer different questions. One feature can be supported,
experimental, deprecated, and validated at the same time. Define only the terms
the project uses; where the project defines none, "supports" is ordinary
English and does not create a support policy.

| Question | Example terms | What the terms mean |
| --- | --- | --- |
| Will the team maintain it? | Supported / unsupported | The team's intent to maintain the stated feature, version, or environment; not proof that it works |
| How strong is the compatibility promise? | Experimental / stable | The level of compatibility and reliability the team promises |
| Is it still intended for use? | Active / deprecated / retired | Whether new use is encouraged and how long it will remain available |
| What evidence exists? | Validated / tested / expected | Whether a defined procedure passed, a limited check ran, or technical evidence supports the claim without recorded validation |

A validation claim must name the tested version or build, environment,
procedure, date, and important limits. If the result can become outdated, say
when to repeat the test or stop using the result. Historical evidence must not
appear current.

Describe expected results declaratively: "If startup succeeds, the status is
`healthy`." Do not use "should" to hide uncertainty about actual behavior.

State validated behavior as plain fact and keep the evidence on the project's
evidence page. Add an inline evidence label only when the evidence is
weaker than the claim, for example "expected to work" for an unvalidated path.
Do not attach "validated" tags or evidence links to ordinary factual
statements; they duplicate the evidence page and go stale.

## Write technical English for an international audience

The rules in this section follow the spirit of ASD-STE100 Simplified
Technical English: one meaning per word, one instruction per sentence, and
the same term for the same thing everywhere.

Plain language can still have a confident voice. In the entry page's framing,
a philosophy section, and acknowledgements, prefer a concrete consequence over
a marketing adjective: not "rock-solid, enterprise-grade backups" but "backups
that restore to a new machine with one command." Instructions, procedures,
and reference tables stay plain everywhere.

### Vocabulary and terminology

- Use one preferred term with one intended meaning for each concept, taken
  from the page that owns the topic.
- Preserve established technical names and exact commands, paths, configuration
  keys, API names, user-interface labels, error messages, and quotations.
- Define necessary domain terms. Clarify words that can have several meanings.
- Avoid contractions outside exact quotations or user-interface text.
- Avoid slang, jokes, metaphors, and culture-specific references.
- Prefer one literal verb. For example, use "start" instead of "spin up."
- Write a specific noun after "this" when the reference could be unclear, such
  as "this command" or "this file."
- Break up a phrase of more than three nouns or adjectives when the
  relationship between the words is unclear.

Examples:

| Avoid | Prefer |
| --- | --- |
| Spin up the service | Start the service |
| Dirty checkout | Working tree with uncommitted changes |
| The test blew up | The test failed |

### Sentences and instructions

- Describe behavior with the product as the subject and a present-tense verb:
  "The tool loads context files at startup." Write instructions as commands
  to the reader. Use "you" only in a condition or a goal, such as "if you want
  an easy rollback", not as the subject of a description.
- Use one main statement per sentence and one topic per paragraph when this
  makes the text easier to understand. A long paragraph often contains a
  list that belongs in a list or table, or a second topic.
- Prefer active voice. Use passive voice when the actor is unknown or irrelevant.
- Start instructions with a direct command, such as "Run," "Open," "Set," or
  "Check."
- Put a condition before the action it controls.
- Repeat the noun when a pronoun could refer to more than one thing.
- Review an instruction that has more than 20 words and a descriptive sentence
  that has more than 25 words.
- Do not remove necessary subjects, objects, or context merely to shorten text.

Use these words consistently:

- **must** for a requirement and **must not** for a forbidden action;
- **should** for recommendations;
- **can** for an ability or function;
- **might** for an uncertain event or result;
- **optional** when the procedure remains valid without the item.

A direct instruction or a plain statement of fact can replace "must" when it
is clearer; the rule is consistency of meaning, not use of the word.

Use exact values when they are known and unlikely to change. Otherwise, label an
estimate or range and include the assumptions, source, or date needed to
interpret it.

Expand an acronym when the intended reader might not know it and the expansion
helps the task. A glossary or word list can avoid repeated expansions across
the documentation.

Use unambiguous dates, include units, state time zones where relevant, and do
not rely on screenshots alone to communicate instructions. Use clear
placeholders for secrets, personal data, and machine-specific paths in
examples.

### Glossary and word list

Keep each glossary definition short and limited to the project's own terms. A
word list maps each concept to a preferred term, a definition, an
allowed short form, and terms to avoid; an exact command, path, API name,
interface label, error, or quotation can still use an avoided term.

### Write a page in another language

Every rule in this guide applies to a page in another language, in that
language. A project that documents in several languages names the language
of each area in its documentation checklist; write each page in one
language. In addition:

- Write natural sentences in that language. Do not copy English sentence
  structure, idioms, or compound words literally.
- Keep quotations and the exact forms listed in "Vocabulary and
  terminology" in their original language.
- Use the technical terms the intended readers use, including established
  loanwords. Do not translate a term because the rest of the page is in
  that language. Before translating one, use the project, the readers'
  tools and user interfaces, and the team's normal communication as
  evidence of actual usage; a single occurrence is not evidence unless it
  is an exact name.
- Keep the English term when the intended readers use it consistently or
  when a translation would make the text less familiar or precise. Define
  the retained term once when readers might not know it.
- Prefer one page in one language over parallel translations. A translation
  is a copy of its source page: apply the copy rules in "Keep documentation
  correct" and mark which language version is authoritative.
- When reviewing such a page, inspect headings, prose, tables, and diagram
  labels for copied English syntax, word-for-word translations, invented
  compounds, and unnecessary mixed-language compounds.

| Avoid | Prefer |
| --- | --- |
| "Repository-Karte", a word-for-word rendering of "repository map" | "Projektstruktur", the term German-speaking readers use |
| "Kurzpfad", when the team consistently calls the route "Fast Path" | "Fast Path", explained on first use, for example "Fast Path – der direkte Deployment-Weg" |

## Keep documentation correct

For a normal release, update the documentation before readers can use the new
behavior. Link code and documentation changes to the same delivery or release.

When the project keeps a changelog, record each user-visible change in one
place. When the changelog is written by hand, add an entry to it. When a tool
such as release-please generates the changelog from commits, the commit
message in the required format is the only record; do not edit the generated
file.

For what the software does, the main source is the code or what it
generates, for example the usage text for commands and flags or the
settings template for settings and defaults. A page links to that source,
or is generated from it, and copies it only when an automated check keeps
the copy true; otherwise a reader who finds the two differ cannot tell
which one is right.

A schema, structured metadata, a dashboard, or hand-written text can be the
main source of a fact the code does not define, and a defined and tested
method can produce a fact from several sources, for example a support table
generated from the CI test matrix. Hand-written text explains decisions,
meaning, and project-specific consequences.

A page describes the behavior the reader can use now. It does not say what
the software did before, when a fact changed, or how a section used to read:
a reader of the current version cannot act on the difference, and the
sentence goes stale with the next change. The changelog holds a change when
the project keeps one; version control holds the rest.

Automate a check when it reliably finds a real problem:

- broken local links and heading anchors;
- pages that are missing from navigation for their intended readers;
- documented commands or flags that no longer exist;
- examples that can run safely in a test environment;
- inconsistent preferred terminology.

Check external links separately or on a schedule so temporary failures do not
block normal changes.

Treat style automation as review assistance, not as the final decision.

## Review only what matters

Choose the questions that match the reader, condition, and page purpose. Apply
the questions in "Decide whether information belongs" to each fact, then ask:

- Is it clear who the intended reader is and what that reader needs to do?
- Is the shortest correct path to start or complete the task easy to find?
- Does the page have one main purpose, and does its opening say what it is?
- Does each unexpected consequence appear next to the affected action?
- Does the text state success, evidence, and limits precisely?
- Does every changing fact have an appropriate main source?
- Does another page hold the same paragraph, table, or block, and if so,
  which page owns it?
- Does the text use terms consistently without sounding mechanical?
- Can a person from the intended reader group complete the task without
  knowledge that only the author has? A realistic scenario test can also answer
  this question.
