document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let role = document.getElementById("role").value;

    if(role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "student.html";
    }
});