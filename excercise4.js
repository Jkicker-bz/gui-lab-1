const book = {
    title: 'The Art of War: Translated by Lionel Giles',
    author: 'Sun Tzu',
    year: 1910,
    ibn: '978-1537172774'
};

function displayProperty(obj, propertyName) {
    return obj[propertyName];
};

function updateProperty(obj, propertyName, newValue) {
    obj[propertyName] = newValue;
};

console.log(displayProperty(book, 'title'));
updateProperty(book, 'year', 1900);
console.log(displayProperty(book, 'year'));
