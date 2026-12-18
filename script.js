class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    getInfo() {
        return 'Автор: ' + this.author + ', книга: ' + this.title;
    }

    changeTitle(title) {
        this.title = title;
    }
}

class EBook extends Book {
    constructor(title, author, format) {
        super(title, author);
        this.format = format;
    }

    getFileName() {
        return [this.title, this.format].join('.');
    }
}

module.exports = { Book, EBook };
