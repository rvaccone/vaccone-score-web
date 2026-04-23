export const collator = new Intl.Collator("en", {
	sensitivity: "base",
});

export const sortNames = (names: string[]) =>
	[...names].sort((a, b) => collator.compare(a, b));
