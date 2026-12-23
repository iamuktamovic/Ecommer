const submit = document.querySelector('.submit');
const user = document.getElementById('username');
const pass = document.getElementById('pass');
const massage = document.getElementById('massage');

const ADMIN_PASS = '1234'; // Test uchun parol

submit.addEventListener('click', () => {
    const username = user.value.trim();
    let password = pass.value.trim();

    if (!username) {
        massage.textContent = "Iltimos, login kiriting!";
        massage.style.color = "red";
        return;
    }

    // Agar username "admin" bo'lsa:
    if (username === 'admin') {
        if (!password) {
            const enteredPass = prompt("Admin parolini kiriting:");
            if (enteredPass === null) {
                massage.textContent = "Parol kiritish bekor qilindi.";
                massage.style.color = "#555";
                return;
            }
            password = enteredPass.trim();
            pass.value = password;
        }

        if (password === ADMIN_PASS) {
            localStorage.setItem('role', 'admin');
            localStorage.setItem('token', 'admin-local-token');
            massage.textContent = "Admin panelga yo'naltirilmoqda...";
            massage.style.color = "green";
            window.location.href = '../admin/admin.html';
        } else {
            alert("Admin paroli noto'g'ri!");
            massage.textContent = "Admin paroli noto'g'ri!";
            massage.style.color = "red";
        }
        return;
    }

    if (!password) {
        massage.textContent = "Iltimos, parol kiriting!";
        massage.style.color = "red";
        return;
    }

    massage.textContent = "Tekshirilmoqda...";
    massage.style.color = '#555';

    fetch('https://fakestoreapi.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })
    .then(async (response) => {
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || "Login yoki parol xato!");
        }
        return response.json();
    })
    .then(data => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', 'user');
        massage.textContent = "Muvaffaqiyatli kirdingiz!";
        massage.style.color = "green";
        window.location.href = '../index.html'
    })
    .catch(error => {
        console.error("Xatolik:", error);
        massage.textContent = "Login yoki parol xato!";
        massage.style.color = "red";
    });
});