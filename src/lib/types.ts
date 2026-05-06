export interface GroceryItem {
	id: string;
	name: string;
	isStocked: boolean;
}

export interface GroceryCategory {
	category: string;
	items: GroceryItem[];
}

export interface GroceryData {
	grocery_items: GroceryCategory[];
}

export interface Platform {
	id: string;
	name: string;
	logo?: string;
	urlPattern: string;
	color: string;
}
