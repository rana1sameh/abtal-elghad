/* ========== LOGIN ========== */
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.success) {
    // ✅ خزّني اليوزر
    localStorage.setItem("user", JSON.stringify(data.user));

    // ✅ تحويــل للهوم
    window.location.href = "home.html";
  } else {
    document.getElementById("result").innerText =
      data.message || "الإيميل أو كلمة المرور غير صحيحة";
  }
}


/* ========== REGISTER ========== */
async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  const role = document.getElementById("role").value;

  if (password !== confirm) {
    document.getElementById("result").innerText = "كلمتا المرور غير متطابقتين";
    return;
  }

  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  });

  const data = await res.json();

  if (data.success) {
    // ✅ خزّني اليوزر بعد التسجيل
    localStorage.setItem("user", JSON.stringify(data.user));

    // ✅ تحويــل مباشر للهوم
    window.location.href = "home.html";
  } else {
    document.getElementById("result").innerText =
      data.message || "حدث خطأ أثناء إنشاء الحساب";
  }
}
