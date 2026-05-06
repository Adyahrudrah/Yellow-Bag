import { FolderPlus, List, Plus, Tag } from "lucide-react";
import * as React from "react";
import type { GroceryCategory, GroceryData, GroceryItem } from "#/lib/types";
import { cn } from "#/lib/utils";

interface GroceryAddFormProps {
	groceryData: GroceryData | null;
	setGroceryData: (data: GroceryData) => void;
}

export function GroceryAddForm({
	groceryData,
	setGroceryData,
}: GroceryAddFormProps) {
	const [name, setName] = React.useState("");
	const [isStocked, setIsStocked] = React.useState(false);
	const [isAddingNewCategory, setIsAddingNewCategory] = React.useState(false);
	const [category, setCategory] = React.useState("");

	// Find existing items that match the current input substring
	const existingMatches = React.useMemo(() => {
		if (!name.trim() || name.length < 2 || !groceryData) return [];

		const matches: { name: string; category: string }[] = [];
		for (const group of groceryData.grocery_items) {
			for (const item of group.items) {
				if (item.name.toLowerCase().includes(name.toLowerCase())) {
					matches.push({ name: item.name, category: group.category });
				}
			}
		}
		return matches;
	}, [name, groceryData]);

	const existingCategories = React.useMemo(
		() => groceryData?.grocery_items.map((g) => g.category) ?? ["Produce"],
		[groceryData],
	);

	React.useEffect(() => {
		if (!category && existingCategories.length > 0) {
			setCategory(existingCategories[0]);
		}
	}, [existingCategories, category]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const trimmedName = name.trim();
		if (!trimmedName || !category.trim()) return;

		// Strict Duplicate Check
		const isDuplicate = groceryData?.grocery_items.some((group) =>
			group.items.some(
				(item) => item.name.toLowerCase() === trimmedName.toLowerCase(),
			),
		);

		if (isDuplicate) {
			// Optional: Trigger a brief vibration or shake effect here
			return;
		}

		const newItem: GroceryItem = {
			id: crypto.randomUUID(),
			name: trimmedName,
			isStocked: isStocked,
		};

		const currentData: GroceryData = groceryData ?? { grocery_items: [] };
		const categoryExists = currentData.grocery_items.some(
			(g) => g.category === category,
		);

		let finalItems: GroceryCategory[];

		if (categoryExists) {
			finalItems = currentData.grocery_items.map((group) =>
				group.category === category
					? { ...group, items: [newItem, ...group.items] }
					: group,
			);
		} else {
			finalItems = [
				...currentData.grocery_items,
				{ category, items: [newItem] },
			];
		}

		setGroceryData({ grocery_items: finalItems });
		setName("");
		setIsStocked(false);
		setIsAddingNewCategory(false);
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="flex flex-col gap-4 border-2 border-border p-4 bg-card shadow-[4px_4px_0px_0px_var(--border)] rounded-sm"
		>
			<div className="flex flex-col gap-2">
				<div className="flex items-center justify-between">
					<span className="text-xs font-black uppercase tracking-tight">
						Category
					</span>
					<button
						type="button"
						onClick={() => setIsAddingNewCategory(!isAddingNewCategory)}
						className="text-[10px] font-black uppercase underline decoration-2 underline-offset-2 hover:text-primary"
					>
						<div className="border-2 border-border p-1 bg-background shadow-[2px_2px_0px_0px_var(--border)] group-active:shadow-none group-active:translate-x-0.5 group-active:translate-y-0.5 transition-all rounded-sm">
							{isAddingNewCategory ? (
								<List className="size-3.5" />
							) : (
								<FolderPlus className="size-3.5" />
							)}
						</div>
					</button>
				</div>

				{isAddingNewCategory ? (
					<div className="relative">
						<input
							type="text"
							value={category}
							onChange={(e) => setCategory(e.target.value)}
							placeholder="New category name..."
							className="w-full border-2 border-border bg-background p-2 font-bold focus:outline-none focus:ring-2 focus:ring-primary rounded-sm uppercase text-sm"
						/>
						<Tag className="absolute right-3 top-2.5 size-4 opacity-30" />
					</div>
				) : (
					<select
						value={category}
						onChange={(e) => setCategory(e.target.value)}
						className="w-full border-2 border-border bg-background p-2 font-bold focus:outline-none focus:ring-2 focus:ring-primary rounded-sm text-sm uppercase"
					>
						{existingCategories.map((cat) => (
							<option key={cat} value={cat}>
								{cat}
							</option>
						))}
					</select>
				)}
			</div>

			<div className="flex flex-col gap-2">
				<div className="flex gap-2">
					<input
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Product name..."
						className={cn(
							"flex-1 border-2 border-border bg-background p-2 font-bold focus:outline-none focus:ring-2 rounded-sm",
							existingMatches.length > 0
								? "focus:ring-destructive"
								: "focus:ring-primary",
						)}
					/>
					<button
						type="submit"
						className="border-2 border-border bg-primary px-3 py-2 font-black uppercase shadow-[4px_4px_0px_0px_var(--border)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all rounded-sm"
					>
						<Plus className="size-5" />
					</button>
				</div>

				{/* Duplicate Warnings */}
				{existingMatches.length > 0 && (
					<div className="flex flex-col gap-2 p-3 bg-destructive/10 border-2 border-destructive rounded-sm">
						<div className="flex flex-wrap gap-2">
							{existingMatches.map((match) => (
								<div
									key={`${match.category}-${match.name}`}
									className="text-[10px] font-bold uppercase bg-destructive text-destructive-foreground px-2 py-1 rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
								>
									{match.name} ({match.category})
								</div>
							))}
						</div>
					</div>
				)}
			</div>

			<label className="flex items-center gap-2 cursor-pointer select-none">
				<div className="relative flex items-center">
					<input
						type="checkbox"
						checked={isStocked}
						onChange={(e) => setIsStocked(e.target.checked)}
						className="peer sr-only"
					/>
					<div className="size-5 border-2 border-border bg-background peer-checked:bg-accent rounded-sm" />
					<div className="absolute size-5 flex items-center justify-center opacity-0 peer-checked:opacity-100">
						<div className="size-2 bg-foreground" />
					</div>
				</div>
				<span className="text-xs font-black uppercase">Already in stock?</span>
			</label>
		</form>
	);
}
