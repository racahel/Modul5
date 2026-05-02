const API_URL = "https://library-api-lime.vercel.app/api/";

$.ajaxSetup({
    beforeSend: function (xhr) {
        const token = localStorage.getItem("accessToken");
        if (token) {
            xhr.setRequestHeader("Authorization", "Bearer " + token);
        }
    }
});