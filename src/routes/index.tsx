import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import Header from "#/components/header";
import { GroceryAddForm } from "#/components/todo/grocery-add-form";
import { GroceryList } from "#/components/todo/grocery-list";
import {
	Drawer,
	DrawerContent,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "#/components/ui/drawer";
import { useLocalStorage } from "#/hooks/use-local-storage";
import type { GroceryData, Platform } from "#/lib/types";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	const [isOpen, setIsOpen] = useState(false);

	// Storage for Products
	const [groceryData, setGroceryData] = useLocalStorage<GroceryData | null>(
		"yellow-bag-data",
		null,
	);

	// Storage for E-commerce Platforms
	const [platforms, setPlatforms] = useLocalStorage<Platform[]>(
		"yellow-bag-platforms",
		[],
	);

	const handleImport = (data: GroceryData): void => {
		setGroceryData(data);
	};

	const handleImportPlatforms = (newPlatforms: Platform[]): void => {
		setPlatforms(newPlatforms);
	};

	const handleToggleStock = (id: string): void => {
		if (!groceryData) return;
		setGroceryData({
			...groceryData,
			grocery_items: groceryData.grocery_items.map((group) => ({
				...group,
				items: group.items.map((item) =>
					item.id === id ? { ...item, isStocked: !item.isStocked } : item,
				),
			})),
		});
	};

	const handleRemove = (id: string) => {
		if (!groceryData) return;
		setGroceryData({
			...groceryData,
			grocery_items: groceryData.grocery_items
				.map((group) => ({
					...group,
					items: group.items.filter((item) => item.id !== id),
				}))
				.filter((group) => group.items.length > 0),
		});
	};

	const handleUpdateName = (id: string, newName: string) => {
		if (!groceryData) return;
		setGroceryData({
			...groceryData,
			grocery_items: groceryData.grocery_items.map((group) => ({
				...group,
				items: group.items.map((item) =>
					item.id === id ? { ...item, name: newName } : item,
				),
			})),
		});
	};

	return (
		<>
			<Header
				handleImport={handleImport}
				handleImportPlatforms={handleImportPlatforms} // New Handler passed here
				groceryData={groceryData}
			/>

			<main className="min-h-screen bg-background pb-16">
				<div className="mx-auto max-w-xl space-y-8">
					{groceryData ? (
						<GroceryList
							data={groceryData}
							platforms={platforms} // Platforms passed to the list for the 3rd row
							onToggleStock={handleToggleStock}
							onHandleRemove={handleRemove}
							onHandleUpdateName={handleUpdateName}
						/>
					) : (
						<div className="border-4 border-dashed border-border p-12 text-center rounded-sm bg-card shadow-[4px_4px_0px_0px_var(--border)]">
							<p className="text-lg font-bold uppercase">No items imported</p>
							<p className="text-muted-foreground text-sm">
								Use the sidebar to upload your grocery list.
							</p>
						</div>
					)}
				</div>
			</main>

			<Drawer open={isOpen} onOpenChange={setIsOpen}>
				<DrawerTrigger asChild>
					<button
						type="button"
						className="fixed bottom-8 right-8 size-12 bg-primary border-4 border-border shadow-[4px_4px_0px_0px_var(--border)] rounded-sm flex items-center justify-center hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95 z-50"
						aria-label="Add new item"
					>
						<Plus className="size-8 text-primary-foreground stroke-3" />
					</button>
				</DrawerTrigger>
				<DrawerContent className="border-t-4 border-border bg-background">
					<div className="mx-auto w-full max-w-xl p-6">
						<DrawerHeader className="px-0">
							<DrawerTitle className="text-2xl font-black uppercase tracking-tight">
								Add to Bag
							</DrawerTitle>
						</DrawerHeader>
						<div className="py-4">
							<GroceryAddForm
								groceryData={groceryData}
								setGroceryData={(data) => {
									setGroceryData(data);
									setIsOpen(false);
								}}
							/>
						</div>
					</div>
				</DrawerContent>
			</Drawer>
		</>
	);
}
