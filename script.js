const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');

// Toggle sidebar on hamburger click
hamburgerBtn.addEventListener('click', function () {
    sidebar.classList.toggle('active');
    hamburgerBtn.classList.toggle('active');
});

// Close sidebar when clicking a nav link
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', function () {
        sidebar.classList.remove('active');
        hamburgerBtn.classList.remove('active');
    });
});

// Close sidebar when clicking outside
document.addEventListener('click', function (event) {
    if (!sidebar.contains(event.target) && !hamburgerBtn.contains(event.target)) {
        sidebar.classList.remove('active');
        hamburgerBtn.classList.remove('active');
    }
});