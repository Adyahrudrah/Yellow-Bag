import type { GroceryData, Platform } from "#/lib/types";
import { SidebarNav } from "./sidebar";

interface HeaderProps {
	handleImport: (data: GroceryData) => void;
	handleImportPlatforms: (platforms: Platform[]) => void;
	groceryData: GroceryData | null;
}

function Header({
	handleImport,
	handleImportPlatforms,
	groceryData,
}: HeaderProps) {
	return (
		<header className="border-4 border-border bg-primary p-6 shadow-[8px_8px_0px_0px_var(--border)] rounded-sm sticky top-0 flex justify-between items-center z-30">
			<SidebarNav
				onImportJson={handleImport}
				onImportPlatforms={handleImportPlatforms}
				groceryData={groceryData}
			/>

			<h1 className="text-4xl leading-none font-black uppercase tracking-tighter text-primary-foreground">
				Yellow Bag
			</h1>
		</header>
	);
}

export default Header;
