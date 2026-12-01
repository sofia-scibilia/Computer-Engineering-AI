class Book:
    total_books = 0

    def __init__(self, title, author, isbn):
        self.title = title
        self.author = author
        self.isbn = isbn
        Book.total_books += 1
        print(f"Book {self.title} added to library.")

    def __str__(self):
        return f"{self.title} by {self.author} (ISBN: {self.isbn})"

    def __eq__(self, other):
        if self.isbn == other.isbn:
            return True
        else:
            return False

    def __len__(self):
        return len(self.title)

book_1 = Book("The Great Gatsby", "F. Scott Fitzgerald", "9780743273565")
book_2 = Book("To Kill a Mockingbird", "Harper Lee", "9780061120084")
book_3 = Book("Strange Maps", "Uketsu", "9781805336662")

print(book_1)
print(book_2)
print(book_3)

comparison_result = book_1 == book_2

print(comparison_result)

print(len(book_1))

print(Book.total_books)