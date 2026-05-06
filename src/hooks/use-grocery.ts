import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type GroceryItem, storage } from "#/lib/storage";

export function useGrocery() {
	const queryClient = useQueryClient();

	const query = useQuery({
		queryKey: ["groceries"],
		queryFn: storage.get,
	});

	const mutation = useMutation({
		mutationFn: async (newItems: GroceryItem[]) => {
			storage.set(newItems);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["groceries"] });
		},
	});

	return { query, mutation };
}
