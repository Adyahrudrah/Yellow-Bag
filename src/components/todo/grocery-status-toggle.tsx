import { cn } from "#/lib/utils";

interface ToggleProps {
	checked: boolean;
	onCheckedChange: (checked: boolean) => void;
}

export function TodoStatusToggle({ checked, onCheckedChange }: ToggleProps) {
	return (
		<button
			type="button"
			data-slot="todo-toggle"
			onClick={() => onCheckedChange(!checked)}
			className={cn(
				"size-6 border-2 border-border transition-colors",
				checked ? "bg-primary" : "bg-background",
			)}
		>
			{checked && <span className="block size-full bg-foreground scale-50" />}
		</button>
	);
}
