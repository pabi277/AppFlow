#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""AppFlow docs consistency checker — zero dependencies, python3 only.

Checks the invariants the playbook's own laws rely on:
  1. relative markdown links resolve (code spans/fences excluded);
  2. the change-control prefix is byte-identical across every prompt
     block in PROMPTS.md (one law, one wording — drift is a defect);
  3. the model-request notice tops every plan-chat launcher;
  3b. continuation prompts (next-chat block, prompt.md, site-prompt.md)
      open with the model-request notice;
  4. no stale "create a new repository" gate wording survives;
  4b. the law-15 45-minute watchdog names its address at every chat
      entry point (launchers, continuation prompts, rules, connections);
  5. canonical knowledge files exist.

Run: python3 tools/check-docs.py   (exit 0 = clean, 1 = findings)
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

failures = []


def fail(msg: str) -> None:
    failures.append(msg)


def strip_code(text: str) -> str:
    """Remove fenced code blocks and inline code spans before link checks."""
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    text = re.sub(r"`[^`\n]*`", "", text)
    return text


# 1. relative markdown links resolve
for md in sorted(ROOT.rglob("*.md")):
    rel = md.relative_to(ROOT)
    if rel.parts[0] in {".git", "node_modules", "tem"}:
        continue
    raw = md.read_text(encoding="utf-8", errors="replace")
    for m in re.finditer(r"\]\(([^)\s]+?)(?:#[^)]*)?\)", strip_code(raw)):
        link = m.group(1)
        if link.startswith(("http://", "https://", "mailto:", "#")):
            continue  # external, mail, or same-document anchor
        target = (md.parent / link).resolve()
        if not target.exists():
            fail(f"broken link: {rel} -> {link}")

# 2. change-control prefix identical across PROMPTS.md blocks
PREFIX_RE = re.compile(
    r"Change-control: use only the assigned session branch\..*?"
    r"stop at the approval gate\.",
    re.S,
)
prompts = (ROOT / "PROMPTS.md").read_text(encoding="utf-8")
blocks = PREFIX_RE.findall(prompts)
if len(blocks) < 5:
    fail(f"PROMPTS.md: expected >=5 change-control blocks, found {len(blocks)}")
elif len(set(blocks)) != 1:
    fail(
        "PROMPTS.md: change-control blocks have drifted apart "
        f"({len(set(blocks))} distinct versions across {len(blocks)} blocks)"
    )

# 3. model-request notice in every plan-chat launcher
LAUNCHERS = [
    "PROMPTS.md",
    "common-prompt-app.md",
    "common-prompt-web.md",
    "common-prompt-web-to-app.md",
    "webplaybook/PROMPTS.md",
    "webplaybook/common-prompt.md",
]
NOTICE = "Model request: I want a thinking (reasoning) model"
for path in LAUNCHERS:
    text = (ROOT / path).read_text(encoding="utf-8", errors="replace")
    if NOTICE not in text:
        fail(f"missing model-request notice: {path}")

# 3b. continuation prompts (pasted as the FIRST message of a later chat)
# must OPEN with the model request, before any other content
CONTINUATION = [
    ("templates/next-chat-prompt.md", "Continue [APP]"),
    ("templates/prompt-app.md", "> "),
    ("webplaybook/templates/site-prompt.md", "> "),
]
for path, marker in CONTINUATION:
    text = (ROOT / path).read_text(encoding="utf-8", errors="replace")
    i = text.find(NOTICE)
    j = text.find(marker)
    if i < 0:
        fail(f"missing model-request notice: {path}")
    elif j >= 0 and i > j:
        fail(f"model request not at the start (after {marker!r}): {path}")

# 4. stale repo-creation gate wording must not survive
STALE = [
    "Authorize creating the app repository",
    "Authorize creating the site repository",
    "authorize repo creation",
    "authorize the site repository",
    "repo authorization",
    "designated for the new repo",
    "otherwise-empty",
    "gets its own repo",
    "four-week",
    "four weeks",
    "5–8 phases",
    "v1 ≈ 4–6",
    "two weeks",
    "2 weeks",
    "law-3 waiver",
]
for md in sorted(ROOT.rglob("*.md")):
    rel = md.relative_to(ROOT)
    if rel.parts[0] in {".git", "node_modules", "tem"}:
        continue
    text = md.read_text(encoding="utf-8", errors="replace")
    for phrase in STALE:
        if phrase in text:
            fail(f"stale wording {phrase!r} in {rel}")

# 4b. the 45-minute watchdog (law 15) names its address where chats start
WATCHDOG_ADDR = "chakraborttypabi2772006@gmail.com"
WATCHDOG_FILES = [
    "RULES.md",
    "webplaybook/RULES.md",
    "PROMPTS.md",
    "common-prompt-app.md",
    "common-prompt-web.md",
    "common-prompt-web-to-app.md",
    "webplaybook/PROMPTS.md",
    "webplaybook/common-prompt.md",
    "templates/next-chat-prompt.md",
    "templates/prompt-app.md",
    "templates/rule-app.md",
    "webplaybook/templates/site-prompt.md",
    "webplaybook/templates/site-rule.md",
    "CONNECTIONS.md",
]
for path in WATCHDOG_FILES:
    text = (ROOT / path).read_text(encoding="utf-8", errors="replace")
    if WATCHDOG_ADDR not in text:
        fail(f"missing watchdog address: {path}")
    if "45 min" not in text:
        fail(f"missing 45-minute watchdog wording: {path}")

# 5. canonical knowledge files exist
for canonical in ("knowledge/visual-pass.md", "knowledge/owner-design-inputs.md"):
    if not (ROOT / canonical).exists():
        fail(f"missing canonical file: {canonical}")

if failures:
    print(f"check-docs: {len(failures)} finding(s)")
    for f in failures:
        print(f"  FAIL {f}")
    sys.exit(1)
print("check-docs: all checks passed")
