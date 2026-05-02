const LoanService = {
    borrow: (bookId) => $.ajax({
        url: API_URL + "loans/borrow",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({ bookId })
    }),

    getHistory: () => $.get(API_URL + "loans/history"),

    returnBook: (id) => $.ajax({
        url: API_URL + "loans/" + id + "/return",
        method: "PUT"
    })
};