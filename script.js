document.addEventListener("DOMContentLoaded", () => {

  // -------- Hamburger Menu --------
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // -------- Booking Form --------
  const appointmentForm = document.getElementById("appointmentForm");
  const modal = document.getElementById("appointmentModal");
  const confirmationOverlay = document.getElementById("confirmationOverlay");

  if (appointmentForm) {
    appointmentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Save booking in localStorage
      const booking = {
        name: document.getElementById("userName").value.trim(),
        petName: document.getElementById("petName").value.trim(),
        address: document.getElementById("address").value.trim(),
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        timestamp: new Date().toLocaleString()
      };

      const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      bookings.push(booking);
      localStorage.setItem("bookings", JSON.stringify(bookings));

      // Show confirmation overlay
      if (confirmationOverlay) confirmationOverlay.style.display = "block";
      if (modal) modal.style.display = "none";

      appointmentForm.reset();

      setTimeout(() => {
        if (confirmationOverlay) confirmationOverlay.style.display = "none";
      }, 2000);
    });
  }

  // -------- Modal Open & Close --------
  const openModalBtn = document.getElementById("openModalBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  if (modal && openModalBtn && closeModalBtn) {
    openModalBtn.addEventListener("click", () => {
      modal.style.display = "block";
    });

    closeModalBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
      if (event.target === modal) modal.style.display = "none";
    });
  }

  // -------- Login Form (Admin) --------
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      const validUsername = "admin";
      const validPassword = "1234";

      if (username === validUsername && password === validPassword) {
        localStorage.setItem("isAdminLoggedIn", "true"); // save login status
        alert("Login successful!");
        window.location.href = "admin.html"; // redirect to dashboard
      } else {
        alert("Invalid credentials. Try again!");
        loginForm.reset();
      }
    });
  }

  // -------- Admin Dashboard --------
  if (document.getElementById("bookingsTable")) {
    // Check if admin is logged in
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
      alert("Access denied. Please login as admin.");
      window.location.href = "login.html";
    }

    const bookingsTableBody = document.querySelector("#bookingsTable tbody");
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

    if (bookings.length === 0) {
      bookingsTableBody.innerHTML = '<tr><td colspan="7">No bookings yet</td></tr>';
    } else {
      bookings.forEach((booking, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${index + 1}</td>
          <td>${booking.name}</td>
          <td>${booking.petName}</td>
          <td>${booking.address}</td>
          <td>${booking.date}</td>
          <td>${booking.time}</td>
          <td>${booking.timestamp}</td>
        `;
        bookingsTableBody.appendChild(row);
      });
    }

    // Logout Button
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
      });
    }
  }

});
