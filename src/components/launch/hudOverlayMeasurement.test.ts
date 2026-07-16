import { describe, expect, it } from "vitest";
import { calculateHudOverlaySize } from "./hudOverlayMeasurement";

describe("calculateHudOverlaySize", () => {
	it("keeps the first-run system language prompt fully inside the HUD window", () => {
		const size = calculateHudOverlaySize({
			bar: {
				bottom: 140,
				scrollHeight: 40,
				scrollWidth: 400,
			},
			centerX: 300,
			systemLanguagePrompt: {
				bottom: 142,
				height: 110,
				left: 40,
				right: 560,
				width: 520,
			},
			viewportHeight: 160,
		});

		expect(size).toEqual({ width: 544, height: 166 });
	});
});
