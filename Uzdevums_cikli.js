function uzdevums() {
  console.clear(); 

  // 1. Uzdevums — Cikli
  let even = "";
  for (let p = 1; p <= 50; p++) {
    if (p % 2 === 0) {
      even += p + " ";
    }
  }

  let odd = "";
  let n = 1;
  while (n <= 50) {
    if (n % 2 !== 0) {
      odd += n + " ";
    }
    n++;
  }

  console.log("🔢 Pāra skaitļi no 1 līdz 50:");
  console.log(even);
  console.log("🔢 Nepāra skaitļi no 1 līdz 50:");
  console.log(odd);

  // 2. Uzdevums — Teksta apgriešana
  function reverseString(text) {
    return text.split('').reverse().join('');
  }

  console.log("🔁 Teksta apgriešana:");
  console.log("JavaScript →", reverseString("JavaScript"));
  console.log("12345 →", reverseString("12345"));

  // 3. Uzdevums — E-pasta pārbaude
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  console.log("📧 E-pasta pārbaude:");
  console.log("tests@example.com →", validateEmail("tests@example.com") ? "Derīgs" : "Nederīgs");
  console.log("slikts_epasts →", validateEmail("slikts_epasts") ? "Derīgs" : "Nederīgs");
}
