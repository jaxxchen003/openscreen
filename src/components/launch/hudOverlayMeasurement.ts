type ElementBounds = Pick<DOMRect, "bottom" | "height" | "left" | "right" | "width">;

type HudBarBounds = Pick<DOMRect, "bottom"> & {
	scrollHeight: number;
	scrollWidth: number;
};

type HudOverlayMeasurement = {
	bar: HudBarBounds;
	centerX: number;
	deviceSelector?: ElementBounds | null;
	deviceSelectorBottomOffset?: number;
	languageMenu?: ElementBounds | null;
	systemLanguagePrompt?: ElementBounds | null;
	viewportHeight: number;
};

const SIDE_MARGIN = 24;
const TOP_MARGIN = 24;
const MIN_WIDTH = 220;

function hasVisibleBounds(bounds: ElementBounds | null | undefined): bounds is ElementBounds {
	return Boolean(bounds && (bounds.width !== 0 || bounds.height !== 0));
}

export function calculateHudOverlaySize({
	bar,
	centerX,
	deviceSelector,
	deviceSelectorBottomOffset = 0,
	languageMenu,
	systemLanguagePrompt,
	viewportHeight,
}: HudOverlayMeasurement): { width: number; height: number } {
	let topFromBottom = viewportHeight - bar.bottom + bar.scrollHeight;
	let halfWidth = bar.scrollWidth / 2;

	if (hasVisibleBounds(deviceSelector)) {
		topFromBottom = Math.max(topFromBottom, deviceSelectorBottomOffset + deviceSelector.height);
		halfWidth = Math.max(halfWidth, deviceSelector.width / 2);
	}

	if (hasVisibleBounds(languageMenu)) {
		halfWidth = Math.max(halfWidth, centerX - languageMenu.left, languageMenu.right - centerX);
	}

	if (hasVisibleBounds(systemLanguagePrompt)) {
		topFromBottom = Math.max(topFromBottom, systemLanguagePrompt.bottom);
		halfWidth = Math.max(
			halfWidth,
			centerX - systemLanguagePrompt.left,
			systemLanguagePrompt.right - centerX,
		);
	}

	return {
		width: Math.max(MIN_WIDTH, Math.ceil(halfWidth * 2) + SIDE_MARGIN),
		height: Math.ceil(topFromBottom) + TOP_MARGIN,
	};
}
