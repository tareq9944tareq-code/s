function addProduct() {
  let name = document.getElementById("productName").value.trim();

  if (name === "") return;

  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = name;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "حذف";
  removeBtn.onclick = () => card.remove();

  card.appendChild(title);
  card.appendChild(removeBtn);

  document.getElementById("productList").appendChild(card);

  document.getElementById("productName").value = "";
}