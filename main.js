var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { fetchProducts } from "./api.js";
const btn = document.getElementById("btn");
const result = document.getElementById("result");
const buttonClose = document.getElementById("buttonClose");
const img = document.getElementById("image");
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
function update() {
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
btn.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield fetchProducts();
        result.innerHTML = "";
        data.products.forEach((product) => {
            const item = document.createElement("div");
            item.innerHTML = `
			<h3>${product.title}</h3>
			<p>Ціна: $${product.price}</p>
			<p>Рейтинг: ${product.rating}</p>
			<img src="${product.thumbnail}" width="100">
		`;
            result.appendChild(item);
        });
    }
    catch (error) {
        if (error instanceof Error) {
            result.textContent = error.message;
        }
        else {
            result.textContent = "Помилка";
        }
    }
}));
buttonClose.addEventListener("click", () => {
    result.innerHTML = "";
});
