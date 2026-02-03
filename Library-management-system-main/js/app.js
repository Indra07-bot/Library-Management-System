// ---------- LOGIN ----------
function login(role) {
  localStorage.setItem("role", role);
  if (role === "admin") {
    location.href = "admin/admin-home.html";
  } else {
    location.href = "user/user-home.html";
  }
}

// ---------- HOME ROUTING ----------
function goHome() {
  const role = localStorage.getItem("role");
  if (role === "admin") {
    location.href = "../admin/admin-home.html";
  } else {
    location.href = "../user/user-home.html";
  }
}

// ---------- BOOK DATA ----------
if (!localStorage.getItem("books")) {
  localStorage.setItem("books", JSON.stringify([
    { name: "A", author: "Author", serial: "001", available: true }
  ]));
}

// ---------- ISSUE BOOK ----------
function issueBook() {
  const book = document.getElementById("bookName").value;
  const issueDate = document.getElementById("issueDate").value;
  const remarks = document.getElementById("remarks").value;

  if (!book || !issueDate) {
    alert("Book name and issue date are required");
    return;
  }

  const returnDate = new Date(issueDate);
  returnDate.setDate(returnDate.getDate() + 15);

  localStorage.setItem("issuedBook", JSON.stringify({
    book,
    issueDate,
    returnDate: returnDate.toISOString().split("T")[0],
    remarks
  }));

  alert("Book issued successfully!");
  location.href = "return-book.html";
}

// Function to update return date when issue date changes
function updateReturnDate() {
  const issueDate = document.getElementById("issueDate").value;
  if (issueDate) {
    const returnDate = new Date(issueDate);
    returnDate.setDate(returnDate.getDate() + 15);
    document.getElementById("returnDate").value = returnDate.toISOString().split("T")[0];
  }
}

// Function to populate author when book name changes (mock implementation)
function updateAuthor() {
  const bookName = document.getElementById("bookName").value;
  const books = JSON.parse(localStorage.getItem("books") || "[]");
  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  if (book) {
    document.getElementById("author").value = book.author;
  } else {
    document.getElementById("author").value = "";
  }
}

// ---------- RETURN BOOK ----------
function returnBook() {
  const actualReturn = document.getElementById("actualReturn").value;
  if (!actualReturn) {
    alert("Actual return date required");
    return;
  }

  const issued = JSON.parse(localStorage.getItem("issuedBook"));
  const expected = new Date(issued.returnDate);
  const actual = new Date(actualReturn);

  const diff = Math.ceil((actual - expected) / (1000 * 60 * 60 * 24));
  const fine = diff > 0 ? diff * 10 : 0;

  localStorage.setItem("fine", fine);
  location.href = "fine-payment.html";
}

// ---------- FINE PAYMENT ----------
function payFine() {
  const fine = parseInt(localStorage.getItem("fine") || "0");
  const paid = document.getElementById("finePaid").checked;

  if (fine > 0 && !paid) {
    alert("Please pay fine to continue");
    return;
  }

  alert("Book returned successfully");
  localStorage.removeItem("issuedBook");
  localStorage.removeItem("fine");
  goHome();
}
