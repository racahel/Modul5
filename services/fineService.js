const FineService = {
    getFines: () => $.get(API_URL + "fines"),

    payFine: (id) => $.ajax({
        url: API_URL + "fines/" + id + "/pay",
        method: "PUT"
    })
};