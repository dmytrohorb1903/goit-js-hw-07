const categoriesList = document.querySelector(`#categories`);
const categoriesEl = categoriesList.querySelectorAll(`.item`);

console.log(`Number of categories: ${categoriesEl.length}`);

categoriesEl.forEach(item => {
    const title = item.querySelector(`h2`).textContent;
    const elCount = item.querySelectorAll(`li`).length
    console.log(`Category: ${title}`);
console.log(`Elements: ${elCount}`);
});







