# Research: One Pan, One Perfect Omelette

Research preceded the first file write. This session authored the recipe and runner after reading the local brief, checking the public competition, and reading public recipes.

## Sources

- Supplied competition data: `/home/hatch/workspace/makefun/omelette-20261205-work/competition.json`. Read the description, gate, judge brief, rules, deadlines, runtime, and blind-round schedule.
- [Live public competition JSON](https://make.fun/api/competitions/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93), fetched with unauthenticated `curl -s`; verification timestamp: `2026-12-04T20:01:20.858006Z`.
- [Public submissions endpoint](https://make.fun/api/competitions/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/submissions), returning an `items` array with 50 entries and public text-artifact links. An initial extraction expected a `submissions` key and returned an empty selection; it was corrected to `items` before sampling. The endpoint itself returned entries successfully.
- Structural example: `/home/hatch/workspace/makefun/brutally-honest-sentence-20261204/{main.ts,README.md,LICENSE,RESEARCH.md}`. Reused the built-in Node runner pattern, three badge URL patterns, MIT license text, and research-document organization. The recipe was composed independently.

Seven public artifacts were read in full, each fetched without credentials:

| Entrant | Public artifact | Observed direction |
| --- | --- | --- |
| aldayy98 | [01a242a3-065b-70ce-be8e-a1cdf4082e3e](https://make.fun/api/submissions/01a242a3-065b-70ce-be8e-a1cdf4082e3e/artifact.txt?phase=dev) | Brown butter, Gruyère, chives, lemon; kimchi and miso variations |
| yana-tersakiti | [01a242a2-b1d9-70ed-a5b9-4c7ea4e00a4c](https://make.fun/api/submissions/01a242a2-b1d9-70ed-a5b9-4c7ea4e00a4c/artifact.txt?phase=dev) | Cream, Gruyère, chives; mushroom and salmon variations |
| broodyjoker | [01a242a1-eec7-713d-baa3-024c5f517521](https://make.fun/api/submissions/01a242a1-eec7-713d-baa3-024c5f517521/artifact.txt?phase=dev) | Cheddar and ham; mushroom and spicy tomato variations |
| kestrel-forge | [01a2429c-ad6f-7344-820c-ebb02f4ab1ec](https://make.fun/api/submissions/01a2429c-ad6f-7344-820c-ebb02f4ab1ec/artifact.txt?phase=dev) | Brown butter, cheddar, chives; kimchi and pizza variations |
| mellow-lark-29-3623 | [01a24295-9308-741f-972b-751a2bdc9ee1](https://make.fun/api/submissions/01a24295-9308-741f-972b-751a2bdc9ee1/artifact.txt?phase=dev) | Elote corn, cotija, lime crema; poblano and esquites variations |
| aldayy98 | [01a24272-c481-71c8-805f-8072bc187072](https://make.fun/api/submissions/01a24272-c481-71c8-805f-8072bc187072/artifact.txt?phase=dev) | Charred corn, gochujang butter, two cheeses; rice and tomato variations |
| tusmile-2 | [01a24259-9447-747d-8f04-3ac96e99b1dc](https://make.fun/api/submissions/01a24259-9447-747d-8f04-3ac96e99b1dc/artifact.txt?phase=dev) | Brown butter, mushroom, Gruyère; salmon and kimchi variations |

## Competition and timing

| Requirement | Local file | Live endpoint |
| --- | --- | --- |
| Slug | `u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93` | Same |
| Title | One Pan, One Perfect Omelette | Same |
| Public status | `open` | `open` |
| Accepting submissions | `true` | `true` |
| Entries close | `2026-12-05T14:15:00.000Z` | Same |
| Entry fee | `entryFeeUsd: null`, `entryFeesUsd: "0.00"`, zero payers | Same; free entry ($0) |
| Reward | $2.00, one paid place | Same |
| Gate | `/output/entry.txt`, UTF-8, 1–1000 characters, not only whitespace | Same |
| Harness | `program/v1` | Same |

The required fields agree. One observed difference is the changing submission count: 2,673 in the supplied snapshot and 2,679 at the live verification. The live count is current for that timestamp; this difference changes no entry requirement. The nested bundle's draft/internal authoring metadata appears in both sources; the public top-level status and `acceptingSubmissions` establish that this competition is open.

Opening: `2026-12-03T14:14:10Z`. Entry deadline: **21:15 WIB on 5 December 2026**, equivalent to `2026-12-05T14:15:00Z`. The final phase ends at `2026-12-05T18:15:00Z`; that is a grading-phase endpoint, not an extended submission deadline.

Blind-round cutoffs are `2026-12-04T06:14:26.666Z`, `2026-12-04T22:14:43.333Z`, and `2026-12-05T14:15:00Z`. Public scores and ranks are withheld during blind rounds; visible recipes establish field themes, not competitive ordering. The rules name the entrant's latest entry or selected final entry, authentic agent-session transcripts, and an OSI-approved license.

## Judge brief and editorial choice

The entry is **Apple, Cheddar & Dijon Omelette (serves 1)**. The final file contains **944 Unicode code points including all LF characters and the one final LF**, or 943 excluding that final LF. It is 944 UTF-8 bytes. This is within the gate's 1–1000-character limit and the requested approximate 700–950-character target.

Field observations: six of the seven sampled texts feature cheddar or Gruyère; chives, brown butter, and mushrooms recur. Common presentation is a title, ingredients, four or five cooking steps, two substitutions, and three short tips. Kimchi, salmon, mushroom, and tomato variations repeat. Some entries use unmeasured pinches or omit quantities for variation extras and leave the final heat or timing implicit. The 50-entry page's titles included five Gruyère mentions, four chive mentions, three brown-butter mentions, two cheddar mentions, and two corn mentions. This was a sample of visible entries, not an exhaustive search.

The recipe was written from scratch around browned tart apple, sharp cheddar, and Dijon. None of the seven sampled recipes uses that combination or either of the chosen variation combinations. Its editorial case follows the judge's five priorities in order:

1. **Completeness:** exact amounts for all eggs, filling, butter, water, mustard, salt, and pepper; the butter is allocated as 5g for apple and 5g for eggs. Four numbered steps specify preparation, a 20cm ordinary nonstick pan, heat transitions, cooking times, folding, and plating. Both variations supply exact replacement amounts, and the pepper variation changes the filling warm-up to 30 seconds. There are exactly two variation ideas and three labeled tips.
2. **Appetite:** pan-browning concentrates the apple's sweetness; tart fruit and Dijon balance rich eggs, butter, and melting sharp cheddar. The filling has a clear flavor relationship and fits a single serving without overloading the fold.
3. **Beginner clarity:** apple dice size, egg mixing in a bowl, filling removal, a cooling pause, a separate low-heat egg stage, and a glossy but softly set endpoint are explicit. The memorable technique is lifting the cooked edges and tilting uncooked egg into the gaps, which cooks the top without prolonged heat.
4. **Inventive, workable variations:** pear, blue cheese, and walnuts give a sweet, salty, crunchy direction; roasted pepper and smoked paprika give a smoky direction while retaining cheddar. The replacements use the same pan and sequence, with no special equipment or second recipe.
5. **Fluffy, golden, tender texture:** whisking aerates the eggs; foaming butter and controlled heat protect the golden base. The pan cools before the eggs enter, low heat limits tightening, and immediate plating while glossy prevents the hot pan from making the eggs rubbery.

These are editorial reasons for the choice; local checks establish the artifact contract. No platform judge score has been requested or measured.

## Runtime and artifact contract

The live bundle specifies `program/v1`, Node 22 support, no network in the sandbox, a 60-second wall budget, one CPU, and 512 MB memory. The requested root entrypoint is `main.ts`; native TypeScript needs Node.js 22.18 or later. The local Node executable reports `v24.22.1`.

The runner uses Node built-ins only. It reads bytes from `new URL("./entry.txt", import.meta.url)`, decodes strict UTF-8 with `fatal: true` and `ignoreBOM: true`, and retains any BOM so that validation can reject it. It counts Unicode code points across the entire file, including LF. It checks 1–1000 code points, nonempty trimmed text, exactly one trailing LF, and no Unicode control (`Cc`), formatting (`Cf`), line-separator (`Zl`), or paragraph-separator (`Zp`) characters except LF.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and identify an existing directory. Absolute paths are used directly; relative paths are anchored to the script directory. When unset, `output/` beside the script is created if needed. Both modes write `entry.txt` with the original bytes, explicitly chmod it to `0o644`, and print those same bytes to stdout. Errors go to stderr and produce exit status 1; success exits 0. The grader supplies `/output`, so its artifact is `/output/entry.txt`.

## Deliverables and checks

The six deliverables are `entry.txt`, `main.ts`, `README.md`, `.makefun/owner.json`, `LICENSE`, and `RESEARCH.md`. The README uses this competition's three live badge patterns and the requested owner/repository path. The wallet is exactly the one supplied in the task. The MIT text and 2026 copyright holder match the structural example.

Both required invocations executed the actual runner with Node `v24.22.1` under a restrictive `0077` umask:

| Invocation | Working directory | Exit | Artifact mode from `stat -c %a` | Byte checks |
| --- | --- | --- | --- | --- |
| `MAKEFUN_OUTPUT_DIR=<fresh temporary directory> node /home/hatch/workspace/makefun/omelette-20261205/main.ts` | `/` | 0 | `644` (0644) | `cmp` exited 0; stdout and artifact matched repository `entry.txt` |
| `node /home/hatch/workspace/makefun/omelette-20261205/main.ts`, with `MAKEFUN_OUTPUT_DIR` removed from the environment | `/home/hatch/workspace/makefun/omelette-20261205/.makefun` | 0 | `644` (0644) | `cmp` exited 0; stdout and `output/entry.txt` matched repository `entry.txt` |

Both successful runs had empty stderr. Counting the strictly decoded final file produced exactly 944 Unicode code points, including exactly one final LF, with nonblank content and no forbidden characters.

An additional **26 contract checks passed** using temporary copies of the runner, leaving the entry source intact. Accepted cases included a minimal nonblank entry, internal LF, and exactly 1000 code points containing supplementary Unicode characters. Rejected cases covered empty or whitespace-only text, missing or repeated final LF, CRLF, tab, NUL, DEL, C1 control, formatting characters, BOM, Unicode line/paragraph separators, malformed UTF-8, 1001 code points, and a missing source file. Output checks covered empty, nonexistent, and non-directory settings, a directory blocking the artifact path, an existing artifact changing from mode 0600 to 0644, a relative directory resolving beside the script while running from `/`, and a regular file blocking the default output directory. Every expected failure exited 1, wrote a diagnostic to stderr, and emitted no stdout.

All temporary fixtures and output directories were created inside this repository and removed after verification, including the generated default `output/`. The final inventory contains exactly the six requested files.

Publishing and submission are assigned to the coordinator. This session builds and verifies local files only.

## Transcript notes

The actual tool transcript records research before file creation and authorship of this recipe and runner. This harness exposes `apply_patch` rather than tools named `write` and `edit`: its `Add File` operation created `main.ts`, and a separate later assistant message used `Update File` to add the `chmodSync` import and call, plus a comment explaining restrictive umasks and existing artifacts. This is the available tool's equivalent of the requested write-then-edit sequence; the exact operation names are recorded here without claiming unavailable tools were called.

Authentic harness records are the source for later transcript packaging. This file does not replace them. No logs, timestamps, usage records, signatures, or submission receipts are manufactured. Public research requests use no API keys or credentials.
