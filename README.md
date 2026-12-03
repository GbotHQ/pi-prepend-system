# pi-prepend-system

Pi extension that prepends the contents of `<agent dir>/PREPEND_SYSTEM.md` to Pi's system prompt.

## Install

```sh
pi install git:github.com/GbotHQ/pi-prepend-system
```

Run `/reload` in an open session, or restart Pi.

## Usage

```sh
$EDITOR ~/.pi/agent/PREPEND_SYSTEM.md
```

The file is read at the start of every turn, so an edit applies to the next turn. A missing or empty file changes nothing, and a prompt that already starts with the text is left alone.

`--agent-dir` and `PI_CODING_AGENT_DIR` move the file with the rest of the agent directory.

Pi's `--append-system-prompt` adds text after the default prompt; this puts a file before it.

Tested with Pi 1.8.0.
