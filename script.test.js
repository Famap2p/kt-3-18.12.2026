const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./script.js');

describe('Book', () => {
    it('сохраняет данные книги', () => {
        const book = new Book('451 градус по Фаренгейту', 'Брэдбери');
        assert.equal(book.author, 'Брэдбери');
        assert.equal(book.title, '451 градус по Фаренгейту');
    });

    it('показывает информацию', () => {
        const book = new Book('1984', 'Оруэлл');
        assert.equal(book.getInfo(), 'Автор: Оруэлл, книга: 1984');
    });

    it('меняет название', () => {
        const book = new Book('Скотный двор', 'Оруэлл');
        book.changeTitle('1984');
        assert.equal(book.title, '1984');
    });
});

describe('EBook', () => {
    it('наследуется от Book', () => {
        const ebook = new EBook('Хоббит', 'Толкин', 'fb2');
        assert.ok(ebook instanceof Book);
        assert.equal(ebook.getInfo(), 'Автор: Толкин, книга: Хоббит');
        assert.equal(ebook.format, 'fb2');
    });

    it('создает имя файла при смене названия', () => {
        const ebook = new EBook('Хоббит', 'Толкин', 'fb2');
        assert.equal(ebook.getFileName(), 'Хоббит.fb2');
        ebook.changeTitle('Властелин колец');
        assert.equal(ebook.getFileName(), 'Властелин колец.fb2');
    });
});
