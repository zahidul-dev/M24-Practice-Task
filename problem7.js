"use strict";
function findMenuItemsByTag(menu, tag) {
    return menu.filter(item => item.tag === tag);
}
const menu = [
    { name: "Veggie Bowl", price: 350, tag: "Vegan" },
    { name: "TOfu Wrap", price: 300, tag: "Vegan" },
    { name: "Chicken Wings", price: 450, tag: "spicy" },
    { name: "Beef Burger", price: 500, tag: "spicy" }
];
console.log(findMenuItemsByTag(menu, "Vegan"));
console.log(findMenuItemsByTag(menu, "gluten-free"));
