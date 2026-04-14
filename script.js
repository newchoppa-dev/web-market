const img = document.getElementById("image");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
const buttonClose = document.getElementById("buttonClose");

let x = 200;
let y = 200;

let vx = 0;
let vy = 0;

const friction = 0.98;
const bounce = 0.8;

document.addEventListener("mousemove", (e) => {
	const rect = img.getBoundingClientRect();
	
	const dx = e.clientX - (rect.left + rect.width / 2);
	const dy = e.clientY - (rect.top + rect.height / 2);
	
	const dist = Math.sqrt(dx * dx + dy * dy);
	
	if (dist < 90) {
		vx -= dx * 0.15;
		vy -= dy * 0.15;
	}
});

function update(){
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

btn.addEventListener("click", async () => {
	try {
		const response = await fetch("https://dummyjson.com/products/search?q=phone&limit=5");
		
		if (!response.ok) {
			throw new Error("Помилка");
		}
		
		const data = await response.json();
		
		result.innerHTML = "";
		
		data.products.forEach(product => {
			const item = document.createElement("div");
			
			item.innerHTML = `
				<h3>${product.title}</h3>
				<p>Ціна: ${product.price}</p>
				<p>Рейтинг: ${product.rating}</p>
				<img src="${product.thumbnail}" width="100">
				<hr>
			`;
				
				result.appendChild(item);
		});
		
	} catch (error) {
		result.textContent = error.message;
	}
});

buttonClose.addEventListener("click", () => {
	result.innerHTML = "";
});