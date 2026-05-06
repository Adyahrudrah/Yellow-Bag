import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function exportToJson(data: unknown, fileName: string) {
	const jsonString = JSON.stringify(data, null, 2);
	const blob = new Blob([jsonString], { type: "application/json" });
	const url = URL.createObjectURL(blob);

	const link = document.createElement("a");
	link.href = url;
	link.download = `${fileName}.json`;

	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}

export const generateSearchUrl = (pattern: string, name: string) => {
	const encodedName = encodeURIComponent(name.toLowerCase()); //

	// If the pattern contains the placeholder, replace it
	if (pattern.includes("{{query}}")) {
		return pattern.replace("{{query}}", encodedName);
	}

	// Fallback: Append to the end if no placeholder exists[cite: 1]
	return `${pattern}${encodedName}`;
};
