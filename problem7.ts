// Create a function named findMenuItemsByTag. The function should receive an array of menu items and a tag, and return all items that match that tag.
interface MenuItem {
    name: string;
    price: number;
    tag: string;
}

function findMenuItemsByTag(menu: MenuItem[], tag: string): MenuItem[] {
    return menu.filter(item => item.tag === tag);
}

const menu: MenuItem[] = [
    {name: "Veggie Bowl", price: 350, tag: "Vegan"},
    {name: "TOfu Wrap", price: 300, tag: "Vegan"},
    {name: "Chicken Wings", price: 450, tag: "spicy"},
    {name: "Beef Burger", price: 500, tag: "spicy"}
];

console.log(findMenuItemsByTag(menu, "Vegan"));
console.log(findMenuItemsByTag(menu, "gluten-free"));