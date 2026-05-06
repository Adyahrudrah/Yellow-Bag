import {
	Check,
	ChevronDown,
	ExternalLink,
	PackageX,
	Pencil,
	Save,
	Trash2,
	X,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { GroceryItem, Platform } from "#/lib/types";
import { cn, generateSearchUrl } from "#/lib/utils";

interface GroceryItemProps {
	item: GroceryItem;
	platforms: Platform[];
	onToggleStock: (id: string) => void;
	onRemove: (id: string) => void;
	onUpdateName: (id: string, newName: string) => void;
}

export function GroceryItemCard({
	item,
	platforms,
	onToggleStock,
	onRemove,
	onUpdateName,
}: GroceryItemProps) {
	const [faviconCache, setFaviconCache] = useState<Record<string, string>>({});

	const [isEditing, setIsEditing] = useState(false);
	const [showQuickLinks, setShowQuickLinks] = useState(false);
	const [editName, setEditName] = useState(item.name);

	useEffect(() => {
		const cached = localStorage.getItem("yellow-bag-favicon-cache");
		if (cached) setFaviconCache(JSON.parse(cached));
	}, []);

	const getFavicon = (urlPattern: string) => {
		try {
			const domain = new URL(urlPattern).hostname;
			if (faviconCache[domain]) return faviconCache[domain];

			// Use Google S2 API for high-quality favicons
			const iconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

			// Silently update cache
			const newCache = { ...faviconCache, [domain]: iconUrl };
			setFaviconCache(newCache);
			localStorage.setItem(
				"yellow-bag-favicon-cache",
				JSON.stringify(newCache),
			);

			return iconUrl;
		} catch {
			return ""; // Fallback
		}
	};

	const handleSave = () => {
		if (editName.trim() && item.id) {
			onUpdateName(item.id, editName.trim());
			setIsEditing(false);
		}
	};

	const handleCancel = () => {
		setEditName(item.name);
		setIsEditing(false);
	};

	if (!item.id) return null;

	return (
		<div
			data-slot="grocery-item"
			className="flex flex-col border-2 border-border bg-card shadow-[4px_4px_0px_0px_var(--border)] rounded-sm overflow-hidden"
		>
			{/* ROW 1: Name & Quick Link Toggle */}
			<button
				type="button"
				className="p-4 border-b-2 border-border/50 flex justify-between items-center cursor-pointer hover:bg-muted/10 transition-colors"
				onClick={() => !isEditing && setShowQuickLinks(!showQuickLinks)}
			>
				{isEditing ? (
					<input
						type="text"
						value={editName}
						onClick={(e) => e.stopPropagation()}
						onChange={(e) => setEditName(e.target.value)}
						className="w-full border-2 border-border bg-background px-2 py-1 font-bold focus:outline-none focus:ring-2 focus:ring-primary rounded-sm"
					/>
				) : (
					<span
						className={cn(
							"text-xl font-black uppercase tracking-tight transition-opacity block wrap-break-word",
							!item.isStocked && "opacity-50 line-through",
						)}
					>
						{item.name}
					</span>
				)}
				{!isEditing && (
					<ChevronDown
						className={cn(
							"size-5 transition-transform duration-200",
							showQuickLinks && "rotate-180",
						)}
					/>
				)}
			</button>

			{/* ROW 2: Action Buttons */}
			<div className="flex items-center justify-between p-2 bg-muted/30 border-b-2 border-border/10">
				<div className="flex items-center gap-2">
					{isEditing ? (
						<>
							<button
								type="button"
								onClick={handleSave}
								className="border-2 border-border bg-primary p-2 rounded-sm active:translate-y-0.5"
								aria-label="Save changes"
							>
								<Save className="size-4" />
							</button>
							<button
								type="button"
								onClick={handleCancel}
								className="border-2 border-border bg-background p-2 rounded-sm active:translate-y-0.5"
								aria-label="Cancel editing"
							>
								<X className="size-4" />
							</button>
						</>
					) : (
						<>
							<button
								type="button"
								onClick={(e) => {
									e.stopPropagation();
									setIsEditing(true);
								}}
								className="border-2 border-border bg-background p-2 rounded-sm hover:bg-accent active:translate-y-0.5 transition-colors"
								aria-label="Edit item name"
							>
								<Pencil className="size-4" />
							</button>
							<button
								type="button"
								onClick={(e) => {
									e.stopPropagation();
									onRemove(item.id);
								}}
								className="border-2 border-border bg-background p-2 rounded-sm hover:bg-destructive hover:text-destructive-foreground active:translate-y-0.5 transition-colors"
								aria-label="Remove item"
							>
								<Trash2 className="size-4" />
							</button>
						</>
					)}
				</div>

				{!isEditing && (
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							onToggleStock(item.id);
						}}
						className={cn(
							"border-2 border-border transition-all rounded-sm px-4 py-1 flex items-center gap-2 font-black uppercase text-xs active:translate-y-0.5",
							item.isStocked
								? "bg-secondary text-foreground hover:bg-secondary/80"
								: "bg-destructive text-white hover:bg-destructive/90",
						)}
					>
						{item.isStocked ? (
							<>
								<Check className="size-4" />
								<span>In Stock</span>
							</>
						) : (
							<>
								<PackageX className="size-4" />
								<span>Out of Stock</span>
							</>
						)}
					</button>
				)}
			</div>

			{/* ROW 3: E-commerce Quick Search Links */}
			{showQuickLinks && (
				<div className="p-3 bg-background flex flex-wrap gap-2 border-t border-border animate-in slide-in-from-top-1">
					<p className="w-full text-[10px] font-black uppercase opacity-50 mb-1">
						Search Product On:
					</p>
					{platforms.map((platform) => (
						<a
							key={platform.id}
							href={generateSearchUrl(platform.urlPattern, item.name)}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 border-2 border-border bg-card p-2 rounded-sm shadow-[2px_2px_0px_0px_var(--border)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
						>
							<img
								src={getFavicon(platform.urlPattern)}
								alt=""
								className="size-4 object-contain"
								onError={(e) => (e.currentTarget.style.display = "none")}
							/>
							<span className="text-[10px] font-black uppercase">
								{platform.name}
							</span>
							<ExternalLink className="size-3 opacity-50" />
						</a>
					))}
					{platforms.length === 0 && (
						<span className="text-[10px] font-bold uppercase opacity-30 italic p-2">
							No platforms imported in sidebar
						</span>
					)}
				</div>
			)}
		</div>
	);
}
