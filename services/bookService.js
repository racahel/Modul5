const BookService = {
    getBooks: () => $.get(API_URL + "books"),

    getBookById: (id) => $.get(API_URL + "books/" + id),

    createBook: (data) => $.ajax({
        url: API_URL + "books",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(data)
    }),

    updateBook: (id, data) => $.ajax({
        url: API_URL + "books/" + id,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(data)
    }),

    deleteBook: (id) => $.ajax({
        url: API_URL + "books/" + id,
        method: "DELETE"
    })
};