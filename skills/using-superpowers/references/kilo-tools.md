# Kilo Tool Mapping

Skills speak in actions ("dispatch a subagent", "create a todo", "read a file"). On Kilo these resolve to the tools below.

| Action skills request | Kilo equivalent |
| --- | --- |
| Read a file | `read` |
| Create a new file | `write` |
| Edit a file | `edit` (targeted changes; also covers patch-style edits) |
| Delete a file | `shell` (`rm`) |
| Run a shell command | `shell` |
| Search file contents | `grep` |
| Find files by name | `glob` |
| Fetch a URL | `webfetch` |
| Search the web | `websearch` |
| Invoke a skill | `skill` with `id` — skill ids are bare names, so drop the `superpowers:` prefix skills use when they name each other (`superpowers:brainstorming` → `skill` with `id: "brainstorming"`) |
| Dispatch a subagent (`Subagent (general-purpose):` template) | `subagent` with `agent: "general"` (give it `description` and `prompt`; pass `sessionID` to continue a previous subagent) |
| Multiple parallel dispatches | Multiple `subagent` calls in the same response |
| Task tracking ("create a todo", "mark complete") | `todowrite` |
| Ask the user a clarifying question | `question` |

Kilo runs on the OpenCode V2 runtime, so the shared in-process plugin (`.opencode/plugins/superpowers.js`, loaded via the repo-root directory-form `index.js`) registers the skills directory natively and injects the `using-superpowers` bootstrap at session start. The inline mapping the plugin injects uses the same V2 tool names; this file is the Kilo-accurate reference — in particular Kilo has no standalone `patch` tool (use `edit`/`write`) and its subagent tool takes `agent`, not `subagent_type`.

Subagent sessions are child sessions: the plugin does not inject the bootstrap into them, so workers follow the task prompt they were given instead of restarting controller workflows. Skills remain registered for every session.
