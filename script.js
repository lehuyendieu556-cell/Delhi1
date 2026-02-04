/* =====================
   BÀI 1 – SẢN PHẨM
===================== */
const productList = document.getElementById("productList");

if (productList) {
  const products = [
    "iPhone 15",
    "Samsung S23",
    "Xiaomi 13",
    "MacBook Pro",
    "iPad Air"
  ];

  const error = document.getElementById("error");

  function render(list) {
    productList.innerHTML = "";
    list.forEach(name => {
      const div = document.createElement("div");
      div.className = "card";
      div.textContent = name;
      productList.appendChild(div);
    });
  }

  render(products);

  window.searchProduct = function () {
    const keyword = document
      .getElementById("searchInput")
      .value
      .trim()
      .toLowerCase();

    const result = products.filter(p =>
      p.toLowerCase().includes(keyword)
    );

    if (result.length === 0) {
      error.textContent = "Không tìm thấy sản phẩm!";
      productList.innerHTML = "";
      return;
    }

    error.textContent = "";
    render(result);
  };
}

/* =====================
   BÀI 2 – FORM
===================== */
const form = document.getElementById("registerForm");

if (form) {
  const message = document.getElementById("message");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const agree = document.getElementById("agree").checked;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!emailRegex.test(email) || !passRegex.test(password) || !agree) {
      message.textContent = "Dữ liệu không hợp lệ!";
      message.style.color = "red";
      return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email }));

    message.textContent = "Đăng ký thành công!";
    message.style.color = "green";
    form.reset();
  });
}

/* =====================
   BÀI 3 – COUNTDOWN
===================== */
const timer = document.getElementById("timer");

if (timer) {
  let time = 600;

  const interval = setInterval(() => {
    const m = Math.floor(time / 60);
    const s = time % 60;

    timer.textContent = `${m}:${s.toString().padStart(2, "0")}`;

    if (time <= 60) timer.classList.add("warning");

    if (time === 0) {
      clearInterval(interval);
      alert("Hết giờ!");
    }

    time--;
  }, 1000);
}
