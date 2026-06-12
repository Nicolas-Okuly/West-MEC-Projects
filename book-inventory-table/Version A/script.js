// Working with 2D Arrays
// Create and display an HTML Table that represents inventory data

const inventory = [
    ["Book", "The Great Gatsby", 10, 29.99],
    ["Magazine", "Playboy", 5, 5.99],
    ["Accessory", "Bookmark", 8044, 0.39],
    ["Book", "1984", 5, 5.99],
    ["Magazine", "National Geographic", 50, 1.99],
    ["Accessory", "Reading Light", 34, 50.99]
];

const table = document.createElement('table');
table.innerHTML = `
<tr>
    <th>Category</th>
    <th>Product</th>
    <th>Inventory</th>
    <th>Cost</th>
</tr>
`;

for (let item of inventory) {
    let newRow = table.insertRow();

    const [category, name, stock, price] = item;

    newRow.insertCell(0).innerHTML = category;
    newRow.insertCell(1).innerHTML = name;
    newRow.insertCell(2).innerHTML = stock;
    newRow.insertCell(3).innerHTML = price;
}

document.getElementById("inventory").appendChild(table);