export type GroceryItem = {
	id: string;
	name: string;
	isStocked: boolean;
};

const STORAGE_KEY = "yellow-bag-groceries";

export const storage = {
	get: (): GroceryItem[] => {
		const data = localStorage.getItem(STORAGE_KEY);
		return JSON.parse(data || "[]");
	},
	set: (items: GroceryItem[]) => {
		const itemsWithIds = items.map((item) => ({
			...item,
			id: item.id ?? crypto.randomUUID(),
		}));
		localStorage.setItem(STORAGE_KEY, JSON.stringify(itemsWithIds));
	},
};
