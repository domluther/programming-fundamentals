import { expect, it } from "vitest";

it("registers jest-dom matchers with Vitest", () => {
	const button = document.createElement("button");
	button.textContent = "Start quiz";

	expect(button).toHaveTextContent("Start quiz");
});
