
 // KIOSK INVENTORY SYSTEM

// List of items available in the kiosk
const items = [
  { name: "Rice", price: 2500, quantity: 10 },
  { name: "Beans", price: 1800, quantity: 4 },
  { name: "Milk", price: 1500, quantity: 8 },
  { name: "Sugar", price: 1200, quantity: 3 },
  { name: "Oil", price: 3000, quantity: 6 }
];


// 1. ADD ITEM FUNCTION

function addItem(items, item) {
  items.push(item);
  return items;
}

addItem(items, { name: "Bread", price: 1000, quantity: 5 });
console.log("Bread added. Total items:", items.length);

addItem(items, { name: "Egg", price: 500, quantity: 12 });
console.log("Egg added. Total items:", items.length);


// 2. SELL ITEM FUNCTION

function sellItem(items, name, quantity) {
  const item = items.find(product => product.name === name);

  // Check whether the item exists
  if (!item) {
    return "Item not found";
  }

  // Check whether enough stock is available
  if (quantity <= 0 || item.quantity < quantity) {
    return "Sale refused: Insufficient stock";
  }

  item.quantity -= quantity;

  return `Sale successful. Remaining ${name}: ${item.quantity}`;
}

console.log(sellItem(items, "Rice", 2));

console.log(sellItem(items, "Beans", 10));


// 3. LOW STOCK FUNCTION

function lowStock(items, limit) {
  return items.filter(item => item.quantity < limit);
}

console.log(
  "Items below 5 units:",
  lowStock(items, 5).map(item => item.name)
);

console.log(
  "Items below 8 units:",
  lowStock(items, 8).map(item => item.name)
);


// 4. STOCK VALUE FUNCTION

function stockValue(items) {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

console.log("Total stock value: ₦" + stockValue(items));

console.log("Stock value checked again: ₦" + stockValue(items));
