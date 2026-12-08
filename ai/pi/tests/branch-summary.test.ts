import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import test from "node:test";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

import branchSummaryExtension from "../extensions/branch-summary.ts";

test("branch summary runs on user messages 1, 5, and 10", async (t) => {
	const previousAgentDir = process.env.PI_AGENT_DIR;
	process.env.PI_AGENT_DIR = "/dev/null";
	t.after(() => {
		if (previousAgentDir === undefined) delete process.env.PI_AGENT_DIR;
		else process.env.PI_AGENT_DIR = previousAgentDir;
	});

	const entries: unknown[] = [];
	const attempts: number[] = [];
	let userMessageCount = 0;
	let onMessageEnd!: (event: { message: { role: string } }, ctx: ExtensionContext) => void;
	branchSummaryExtension({
		on(event: string, handler: typeof onMessageEnd) {
			assert.equal(event, "message_end");
			onMessageEnd = handler;
		},
		registerCommand() {},
	} as unknown as ExtensionAPI);

	const ctx = {
		mode: "tui",
		hasUI: false,
		sessionManager: {
			getBranch: () => entries,
			getLeafId: () => String(entries.length),
		},
		modelRegistry: {
			find() {
				attempts.push(userMessageCount);
				entries.push({
					type: "custom",
					customType: "branch-summary",
					data: { oneLine: "Title", paragraph: "Summary" },
				});
				return undefined;
			},
		},
	} as unknown as ExtensionContext;

	for (userMessageCount = 1; userMessageCount <= 11; userMessageCount++) {
		for (const role of ["user", "assistant"]) {
			const message = { role, content: "Text" };
			entries.push({ type: "message", message });
			onMessageEnd({ message }, ctx);
		}
		await setTimeout(0);
	}

	assert.deepEqual(attempts, [1, 5, 10]);
});
