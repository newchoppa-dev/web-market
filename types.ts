export interface Product {
	title: string;
	price: number;
	rating: number;
	thumbnail: string;
}

export interface ApiResponse {
	products: Product[];
}