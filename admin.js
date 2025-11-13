// // -------- Admin Access Check --------
// document.addEventListener("DOMContentLoaded", () => {
//   const validUsername = "admin";

//   // Optional: check if admin logged in via localStorage
//   const isAdminLoggedIn = localStorage.getItem("isAdminLoggedIn");
//   if (isAdminLoggedIn !== "true") {
//     alert("Access denied. Please login as admin.");
//     window.location.href = "login.html";
//   }

//   // -------- Load Bookings --------
//   const bookingsTableBody = document.querySelector("#bookingsTable tbody");
//   const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

//   if (bookings.length === 0) {
//     bookingsTableBody.innerHTML = '<tr><td colspan="7">No bookings yet</td></tr>';
//   } else {
//     bookings.forEach((booking, index) => {
//       const row = document.createElement("tr");
//       row.innerHTML = `
//         <td>${index + 1}</td>
//         <td>${booking.name}</td>
//         <td>${booking.petName}</td>
//         <td>${booking.address}</td>
//         <td>${booking.date}</td>
//         <td>${booking.time}</td>
//         <td>${booking.timestamp}</td>
//       `;
//       bookingsTableBody.appendChild(row);
//     });
//   }

//   // -------- Logout --------
//   const logoutBtn = document.getElementById("logoutBtn");
//   if (logoutBtn) {
//     logoutBtn.addEventListener("click", () => {
//       localStorage.removeItem("isAdminLoggedIn");
//     });
//   }
// });
