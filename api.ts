import { ApiResponse } from "./types.js";

export async function fetchProducts(): Promise<ApiResponse> {
	const response = await fetch("https://dummyjson.com/products/search?q=phone&limit=5");
	
	if (!response.ok) {
		throw new Error("Помилка");
	}
	
	return await response.json();
	
}