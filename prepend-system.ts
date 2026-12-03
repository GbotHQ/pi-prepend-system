/**
 * Prepend a file to Pi's system prompt.
 *
 * The file is <agent dir>/PREPEND_SYSTEM.md: ~/.pi/agent/PREPEND_SYSTEM.md by
 * default, or the directory set by --agent-dir / PI_CODING_AGENT_DIR. It is
 * read at the start of every turn, so an edit applies to the next turn. A
 * missing or empty file changes nothing.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getAgentDir, type ExtensionAPI } from "@earendil-works/pi-coding-agent";

function promptPath(): string {
	return join(getAgentDir(), "PREPEND_SYSTEM.md");
}

export default function prependSystemPrompt(pi: ExtensionAPI): void {
	pi.on("before_agent_start", async (event) => {
		let prefix: string;
		try {
			prefix = (await readFile(promptPath(), "utf8")).trim();
		} catch {
			return;
		}
		if (!prefix || event.systemPrompt.startsWith(prefix)) return;
		return { systemPrompt: `${prefix}\n\n${event.systemPrompt}` };
	});
}
