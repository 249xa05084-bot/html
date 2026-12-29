const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];
console.log("First Product:", products[0]);

console.log("Product Name:", products[0].name);

console.log("Total Products:", products.length);

for (let p of products) {
    if (p.stock == 0) {
        console.log("Out of stock:", p.name);
    }
}
for (let p of products) {
    console.log(p.name + " - Rs." + p.price);
}
const names = products.map(function(p) {
    return p.name;
});

console.log(names);
const affordable = products.filter(function(p) {
    return p.price <= 2000;
});

for (let p of affordable) {
    console.log(p.name + " - Rs." + p.price);
}
function findProduct(id) {
    let result = products.find(function(p) {
        return p.id == id;
    });

    if (result != undefined) {
        console.log(result);
    } else {
        console.log("Product not found");
    }
}

findProduct(3);
findProduct(100);
const available = products.filter(function(p) {
    return p.stock > 0;
});

for (let p of available) {
    console.log(p.name);
}
for (let p of products) {
    const { name, price } = p;

    console.log(name + " - Rs." + price);
}
const [first, second] = products;

console.log("First Product:", first.name);
console.log("Second Product:", second.name);
function addToCart(id) {
    let product = products.find(function(p) {
        return p.id == id;
    });

    if (product == undefined) {
        console.log("Product not found");
    }
    else if (product.stock == 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
function displayCart() {
    cart.forEach(function(item, index) {
        console.log(
            (index + 1) + ". " +
            item.name + " - Rs." + item.price
        );
    });
}

displayCart();
function generateBill() {
    let total = 0;

    for (let item of cart) {
        total = total + item.price;
    }

    let discount = total * 10 / 100;

    let finalTotal = total - discount;

    console.log("Subtotal: Rs." + total.toFixed(2));
    console.log("Discount (10%): Rs." + discount.toFixed(2));
    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

generateBill();
let arr = [...products];

arr.push({ id: 6, name: "Charger", price: 700, stock: 12 });

console.log(arr);
console.log("Total products:", arr.length);
arr = [...products];

let removed = arr.pop();

console.log("Removed product:", removed.name);
console.log("Remaining products:", arr.length);
arr = [...products];

arr.unshift({ id: 6, name: "Charger", price: 700, stock: 12 });

console.log(arr);
console.log("First product:", arr[0].name);
console.log("Total products:", arr.length);
 arr = [...products];

 removed = arr.shift();

console.log("Removed product:", removed.name);
console.log("Remaining products:", arr.length);
 arr = [...products];

let result = arr.slice(0, 3);

console.log(result);
console.log("Original length:", arr.length);
 arr = [...products];

 removed = arr.splice(2, 1);

console.log("Removed:", removed[0].name);
console.log("Remaining products:", arr.length);
console.log(arr);
let mouse = products[1];

for (let key in mouse) {
    console.log(key + ": " + mouse[key]);
}
result = products.map(function(p) {
    return {
        ...p,
        price: p.price * 0.9
    };
});

for (let p of result) {
    console.log(p.name + ": Rs." + p.price);
}