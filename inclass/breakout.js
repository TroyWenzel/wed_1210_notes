// Create a book object
const book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    isRead: true,

    getBookInfo() {
        const readStatus = this.isRead ? "read" : "not read";
        return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}`;
    }
};

// Test the book object
console.log(book.getBookInfo());

// Example with an unread book
const book2 = {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    pages: 310,
    isRead: false,
    
    getBookInfo() {
        const readStatus = this.isRead ? "read" : "not read";
        return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}`;
    }
};

console.log(book2.getBookInfo());