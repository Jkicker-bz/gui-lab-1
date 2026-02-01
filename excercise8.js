const library = {
    name: 'City Library',
    books: [],
    addBook(title, author, isbn) {
        const book = { title, author, isbn };
        this.books.push(book);
    },
    findBookByTitle(title) {
        return this.books.find(book => book.title === title);
    },
    listAllBooks() {
        return this.books.map(book => book.title);
    }
};

const universityLibrary = Object.create(library);
universityLibrary.courses = [];
universityLibrary.addCourseBook = function(courseName, title, author, isbn) {
    this.courses.push(courseName);
    this.addBook(title, author, isbn);
};
// Bonus: Function to find books by author
library.findBooksByAuthor = function(authorName) {
    return this.books.filter(book => book.author === authorName);
};

// Testing: Adding 3 Books
universityLibrary.addCourseBook('CS101', 'Clean Code', 'Robert C. Martin', '978-0132350884');
universityLibrary.addCourseBook('HIS202', 'The Art of War', 'Sun Tzu', '978-1537172774');
universityLibrary.addCourseBook('CS102', 'The Pragmatic Programmer', 'Andrew Hunt', '978-0135957059');

// List all titles
console.log("All Books:", universityLibrary.listAllBooks());

// Find a specific book by title 
console.log("Search Title 'Clean Code':", universityLibrary.findBookByTitle('Clean Code'));

// Bonus: Search by Author
console.log("Search Author 'Sun Tzu':", universityLibrary.findBooksByAuthor('Sun Tzu'));

// Display ourses array
console.log("University Courses:", universityLibrary.courses);