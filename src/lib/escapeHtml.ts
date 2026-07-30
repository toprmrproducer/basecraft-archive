/**
 * Escape a string for safe insertion into innerHTML.
 * Standing security requirement across the tool family: any user-controlled
 * text rendered via innerHTML must go through this first.
 */
export function escapeHtml(input: string): string {
	return input
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}
