import { Download, Globe, Menu, Upload, X } from "lucide-react";
import { useState } from "react";
import type { GroceryData, Platform } from "#/lib/types";
import { cn, exportToJson } from "#/lib/utils";

interface SidebarNavProps {
	onImportJson: (data: GroceryData) => void;
	onImportPlatforms: (platforms: Platform[]) => void; // Added for platforms
	groceryData: GroceryData | null;
}

export function SidebarNav({
	onImportJson,
	onImportPlatforms,
	groceryData,
}: SidebarNavProps) {
	const [isOpen, setIsOpen] = useState(false);

	const handleExport = () => {
		if (!groceryData) return;
		exportToJson(
			groceryData,
			`yellow-bag-export-${new Date().toISOString().split("T")[0]}`,
		);
	};

	// Helper to read and parse JSON files
	const processFile = (file: File, callback: (json: any) => void) => {
		const reader = new FileReader();
		reader.onload = (e) => {
			try {
				const json = JSON.parse(e.target?.result as string);
				callback(json);
				setIsOpen(false);
			} catch (error) {
				console.error("Failed to parse JSON", error);
			}
		};
		reader.readAsText(file);
	};

	const handleProductImport = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) processFile(file, onImportJson);
	};

	const handlePlatformImport = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			processFile(file, (json) => {
				const platforms = json.platforms || json;
				onImportPlatforms(platforms);
			});
		}
	};

	return (
		<>
			<button
				type="button"
				onClick={() => setIsOpen(true)}
				className="size-12 border-4 border-border bg-accent text-accent-foreground shadow-[4px_4px_0px_0px_var(--border)] flex items-center justify-center hover:translate-y-0.5 transition-transform rounded-sm"
				aria-label="Open menu"
			>
				<Menu className="size-6" />
			</button>

			<button
				type="button"
				className={cn(
					"fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity duration-300",
					isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
				)}
				onClick={() => setIsOpen(false)}
			/>

			<aside
				className={cn(
					"fixed top-0 left-0 z-50 h-full w-80 border-r-4 border-border bg-card p-6 shadow-[8px_0px_0px_0px_var(--border)] transition-transform duration-300 ease-in-out",
					isOpen ? "translate-x-0" : "-translate-x-full",
				)}
			>
				<div className="flex items-center justify-between mb-10">
					<h2 className="text-2xl font-black uppercase tracking-tight">
						Settings
					</h2>
					<button
						type="button"
						onClick={() => setIsOpen(false)}
						className="size-8 border-2 border-border flex items-center justify-center hover:bg-muted rounded-sm"
					>
						<X className="size-4" />
					</button>
				</div>

				<nav className="flex flex-col gap-4">
					{/* Platform Import Row */}
					<label className="flex w-full cursor-pointer items-center gap-3 border-2 border-border bg-accent/10 p-4 font-bold uppercase text-xs shadow-[4px_4px_0px_0px_var(--border)] transition-all hover:bg-accent rounded-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
						<Globe className="size-5" />
						<span>Import Platforms</span>
						<input
							type="file"
							accept=".json"
							onChange={handlePlatformImport}
							className="hidden"
						/>
					</label>

					{/* Product Import Row */}
					<label className="flex w-full cursor-pointer items-center gap-3 border-2 border-border bg-background p-4 font-bold uppercase text-xs shadow-[4px_4px_0px_0px_var(--border)] transition-all hover:bg-accent hover:text-accent-foreground active:translate-x-0.5 active:translate-y-0.5 active:shadow-none rounded-sm">
						<Upload className="size-5" />
						<span>Import Products</span>
						<input
							type="file"
							accept=".json"
							onChange={handleProductImport}
							className="hidden"
						/>
					</label>

					{/* Export Row */}
					<button
						type="button"
						onClick={handleExport}
						disabled={!groceryData}
						className="flex w-full items-center gap-3 border-2 border-border bg-secondary p-4 font-bold uppercase text-xs shadow-[4px_4px_0px_0px_var(--border)] transition-all hover:opacity-90 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none rounded-sm"
					>
						<Download className="size-5" />
						<span>Export JSON</span>
					</button>
				</nav>
			</aside>
		</>
	);
}
