/** A stop of a line: a yes, a halt, the doubt that comes first, or the end. `doubt`: only when there is one. */
export interface Stop { readonly name: string; readonly says: string; readonly kind?: "yes" | "halt" | "doubt" | "end"; readonly files?: readonly string[]; readonly doubt?: boolean }
/** The words of a label on a drawing: where it stands is the drawing's business. */
export interface Word { readonly text: string; readonly small?: string }
/** A size of work, and the way to its first task. */
export interface Size { readonly id: "small" | "medium" | "large" | "own"; readonly name: string; readonly hint: string; readonly title: string; readonly says: string; readonly stops: readonly Stop[] }
export interface CaseText { readonly id: "ok" | "fail" | "halt" | "ask" | "review"; readonly name: string; readonly title: string; readonly says: string; readonly writes: string }
/** A moment of the day: what the person writes, which skill works, which files appear or change. `going`: the skill was at work already. */
export interface Moment { readonly at: string; readonly name: string; readonly skill: string; readonly asks?: string; readonly going?: boolean; readonly says: string; readonly adds?: readonly string[]; readonly changes?: readonly string[]; readonly try?: { readonly href: string; readonly text: string } }
export interface Part { readonly id: string; readonly name: string; readonly moments: readonly Moment[] }
