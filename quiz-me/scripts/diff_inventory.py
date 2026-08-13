#!/usr/bin/env python3
"""Emit an auditable JSON inventory of changed lines from a Git diff or patch."""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path


def get_patch(base: str | None, patch_path: str | None) -> str:
    if patch_path:
        return Path(patch_path).read_text(encoding="utf-8")
    command = ["git", "diff", "--no-ext-diff", "--unified=0"]
    if base:
        command.append(base)
    try:
        return subprocess.check_output(command, text=True, stderr=subprocess.PIPE)
    except subprocess.CalledProcessError as error:
        sys.stderr.write(error.stderr)
        raise SystemExit("Could not read Git diff. Supply --patch or a valid --base.")


def parse_range(value: str, previous: int) -> tuple[int, int]:
    if value == "0":
        return previous, 0
    if "," in value:
        start, count = value.split(",", 1)
        return int(start), int(count)
    return int(value), 1


def line_kind(text: str) -> str:
    stripped = text.strip()
    if not stripped:
        return "blank"
    if stripped.startswith(("#", "//", "/*", "*", "<!--")):
        return "comment"
    return "code"


def parse_patch(patch: str) -> list[dict]:
    files: list[dict] = []
    current: dict | None = None
    old_no = new_no = 0

    for raw in patch.splitlines():
        if raw.startswith("diff --git "):
            if current:
                files.append(current)
            current = {"path": None, "status": "modified", "lines": []}
            continue
        if not current:
            continue
        if raw.startswith("new file mode "):
            current["status"] = "added"
        elif raw.startswith("deleted file mode "):
            current["status"] = "deleted"
        elif raw.startswith("rename from "):
            current["status"] = "renamed"
            current["from"] = raw.removeprefix("rename from ")
        elif raw.startswith("rename to "):
            current["path"] = raw.removeprefix("rename to ")
        elif raw.startswith("+++ "):
            name = raw[4:]
            current["path"] = None if name == "/dev/null" else name.removeprefix("b/")
        elif raw.startswith("@@ "):
            parts = raw.split(" ")
            old_no, _ = parse_range(parts[1][1:], old_no)
            new_no, _ = parse_range(parts[2][1:], new_no)
        elif raw.startswith("+") and not raw.startswith("+++"):
            current["lines"].append({"kind": "added", "new_line": new_no, "text": raw[1:], "content": line_kind(raw[1:])})
            new_no += 1
        elif raw.startswith("-") and not raw.startswith("---"):
            current["lines"].append({"kind": "deleted", "old_line": old_no, "text": raw[1:], "content": line_kind(raw[1:])})
            old_no += 1
        elif raw.startswith(" "):
            old_no += 1
            new_no += 1
    if current:
        files.append(current)
    return files


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--base", help="Git comparison, e.g. main...HEAD. Omit for working tree.")
    source.add_argument("--patch", help="Path to a unified diff patch.")
    args = parser.parse_args()

    files = parse_patch(get_patch(args.base, args.patch))
    totals = {"added": 0, "deleted": 0, "code": 0, "comment": 0, "blank": 0}
    for file in files:
        for line in file["lines"]:
            totals[line["kind"]] += 1
            totals[line["content"]] += 1
    print(json.dumps({"source": args.patch or args.base or "working-tree", "totals": totals, "files": files}, indent=2))


if __name__ == "__main__":
    main()
