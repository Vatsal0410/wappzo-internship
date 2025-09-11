const token = localStorage.getItem("token");
if (token) {
  window.location.href = "/dashboard/dashboard.html";
} else {
  window.location.href = "/login/login.html";
}
