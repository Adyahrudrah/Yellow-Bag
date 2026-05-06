import type { GroceryItem } from "#/lib/storage";
import type { Platform } from "#/lib/types";
import { GroceryItemCard } from "./grocery-item";

interface GroceryData {
	grocery_items: {
		category: string;
		items: GroceryItem[];
	}[];
}

interface GroceryListProps {
	data: GroceryData;
	platforms: Platform[]; // Added to the interface[cite: 1]
	onToggleStock: (id: string) => void;
	onHandleRemove: (id: string) => void;
	onHandleUpdateName: (id: string, newName: string) => void;
}

export function GroceryList({
	data,
	platforms,
	onToggleStock,
	onHandleRemove,
	onHandleUpdateName,
}: GroceryListProps) {
	if (!data?.grocery_items) {
		return (
			<div className="p-8 text-center border-2 border-dashed border-border rounded-sm">
				<p className="text-muted-foreground font-medium">No items found.</p>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-8 w-full max-w-2xl mx-auto p-6">
			{data.grocery_items.map((group) => (
				<section key={group.category} className="flex flex-col gap-4">
					<h2 className="text-xl font-black uppercase tracking-tight border-b-2 border-border pb-1">
						{group.category}
					</h2>
					<div className="grid gap-3">
						{group.items.map((item) => (
							<GroceryItemCard
								key={item.id}
								item={item}
								onRemove={onHandleRemove}
								onToggleStock={onToggleStock}
								onUpdateName={onHandleUpdateName}
								platforms={platforms}
							/>
						))}
					</div>
				</section>
			))}
		</div>
	);
}
