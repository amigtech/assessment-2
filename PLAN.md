## Kiosk Inventory System 

## Plan Description
This project is a simple kiosk inventory system that helps manage items, record sales, identify low-stock products, and calculate the total value of available stock.

## Example of Item 
{
  name: "Milk",
  price: 1500,
  quantity: 8
}
## Functions to be Perform
1. function addItem(items,item)
It add a new item to the list. 

2. function sellItem(items,name,quantity)
It reduces the item quantity or refuses the sale if the item does not exist or there is not enough stock.

3. function lowStock(items,limit)
It returns the item whose quantity is below the limit.

4. function stockValue(items)
It returns the total of price times quantity for every item.

## Test for each Function 

## Sample inventory
const items = [
  { name: "Rice", price: 2500, quantity: 10 },
  { name: "Beans", price: 1800, quantity: 4 },
  { name: "Milk", price: 1500, quantity: 8 },
  { name: "Sugar", price: 1200, quantity: 3 },
  { name: "Oil", price: 3000, quantity: 6 }
];

## Test 1: Add an item
function addItem(items, item) {
  items.push(item);
  return items;
}

## Test 2: Sell an item
function sellItem(items, name, quantity) {
  const item = items.find(product => product.name === name);

  if (!item) return "Item not found";
  if (quantity <= 0 || item.quantity < quantity) {
    return "Sale refused: Insufficient stock or invalid quantity";
  }

  item.quantity -= quantity;
  return `Sale successful. Remaining ${name}: ${item.quantity}`;
}

## Test 3: Check low stock
function lowStock(items, limit) {
  return items.filter(item => item.quantity < limit);
}

## Test 4: Calculate stock value
function stockValue(items) {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

## PRACTICAL TESTS

console.log("TEST 1:", addItem(items, {
  name: "Bread",
  price: 1000,
  quantity: 5
}));

console.log("TEST 1 AGAIN:", addItem(items, {
  name: "Egg",
  price: 500,
  quantity: 12
}));

console.log("TEST 2:", sellItem(items, "Rice", 2));

console.log("TEST 2 AGAIN:", sellItem(items, "Beans", 10));

console.log("TEST 3:", lowStock(items, 5));

console.log("TEST 3 AGAIN:", lowStock(items, 8));

console.log("TEST 4:", stockValue(items));

console.log("TEST 4 AGAIN:", stockValue(items));

## Test         and          Expected result
1. Add Bread	         Inventory increases to 6 items

2. Add Egg	            Inventory increases to 7 items

3. Sell 2 Rice	         Rice quantity becomes 8

3. Sell 10 Beans	      Sale refused; Beans remains 4

4. Low stock (5)	      Beans and Sugar

5. Low stock (8)	      Beans, Sugar, Oil and Bread

6. Stock value	         ₦71,800