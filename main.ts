import { fetchProducts } from "./api.js";
import { Product } from "./types.js";

const btn = document.getElementById("btn") as HTMLButtonElement;
const result = document.getElementById("result") as HTMLDivElement;
const buttonClose = document.getElementById("buttonClose") as HTMLButtonElement;
const img = document.getElementById("image") as HTMLImageElement;

let x:number = 200;
let y:number = 200;

let vx:number = 0;
let vy:number = 0;

const friction:number = 0.98;
const bounce:number = 0.8;

document.addEventListener("mousemove", (e: MouseEvent) => {
	const rect = img.getBoundingClientRect();
	
	const dx = e.clientX - (rect.left + rect.width / 2);
	const dy = e.clientY - (rect.top + rect.height / 2);
	
	const dist = Math.sqrt(dx * dx + dy * dy);
	
	if (dist < 90) {
		vx -= dx * 0.15;
		vy -= dy * 0.15;
	}
});

function update(): void {
	x += vx;
	y += vy;
	
	vx *= friction;
	vy *= friction;
	
	const maxX = window.innerWidth - img.offsetWidth;
	const maxY = window.innerHeight - img.offsetHeight;
	
	if (x < 0) {
		x = 0;
		vx = -vx * bounce;
	}
	
	if (x > maxX) {
		x = maxX;
		vx = -vx * bounce;
	}
	
	if (y < 0) {
		y = 0;
		vy = -vy * bounce;
	}
	
	if (y > maxY) {
		y = maxY;
		vy = -vy * bounce;
	}
	
	img.style.left = x + "px";
	img.style.top = y + "px";
	
	requestAnimationFrame(update);
}

update();

btn.addEventListener("click", async (): Promise<void> => {
	try {
		const data = await fetchProducts();
		
		result.innerHTML = "";
		
		data.products.forEach((product: Product) => {
			const item = document.createElement("div");
			
			item.innerHTML = `
			<h3>${product.title}</h3>
			<p>Ціна: $${product.price}</p>
			<p>Рейтинг: ${product.rating}</p>
			<img src="${product.thumbnail}" width="100">
		`;
		
		result.appendChild(item);
		});
	} catch (error: unknown) {
		if (error instanceof Error) {
		result.textContent = error.message;
	} else {
		result.textContent = "Помилка";
	}
}
});

buttonClose.addEventListener("click", (): void => {
	result.innerHTML = "";
});