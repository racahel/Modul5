const AuthService = {
    login: (email, password) => $.ajax({
        url: API_URL + "auth/login",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({ email, password })
    }),

    register: (data) => $.ajax({
        url: API_URL + "auth/register",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(data)
    }),

    getProfile: () => $.get(API_URL + "auth/me"),

    logout: () => {
        localStorage.removeItem("accessToken");
        window.location.href = "login.html";
    }
};