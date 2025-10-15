const AddBtn = document.getElementById("Add");
const Tbody = document.getElementById("Tbody");
const API_URL = "http://localhost:3000";

NewSKUsList();

AddBtn.addEventListener("click", e => {
    e.preventDefault();

    const SKU_code = document.getElementById("SKU_code").value.trim();
    const SKU_barcode = document.getElementById("SKU_barcode").value.trim();
    const SKU_name = document.getElementById("SKU_name").value.trim();
    const Height = document.getElementById("Height").value.trim();
    const Width = document.getElementById("Width").value.trim();
    const Length = document.getElementById("Length").value.trim();
    const Weight = document.getElementById("Weight").value.trim();
    const Unit = document.getElementById("Unit").value.trim();

    if (!SKU_code || !SKU_barcode || !SKU_name || !Height || !Width || !Length || !Weight || !Unit) {
        alert("Zəhmət olmasa bütün xanaları doldurun!");
        return;
    }

    fetch(API_URL + "/newSKUs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            SKU_code,
            SKU_barcode,
            SKU_name,
            Unit,
            Height,
            Width,
            Length,
            Weight
        })
    })
        .then(() => {
            NewSKUsList();
            productForm.reset()
        })

});

function NewSKUsList() {
    Tbody.innerHTML = "";
    fetch(API_URL + "/newSKUs")
        .then(res => res.json())
        .then(data => {
            data.forEach(item => {
                const tr = document.createElement("tr");

                function createTd(text) {
                    const td = document.createElement("td");
                    td.className = "border border-black p-1";
                    td.textContent = text;
                    return td;
                }
                tr.append(createTd(item.SKU_code));
                tr.append(createTd(item.SKU_barcode));
                tr.append(createTd(item.SKU_name));
                tr.append(createTd(item.Unit));
                tr.append(createTd(`${item.Height}x${item.Width}x${item.Length}`));
                tr.append(createTd(item.Weight));

                const actionTd = document.createElement("td");
                actionTd.className = "flex gap-2 justify-center p-1 border border-black";

                const confirmBtn = document.createElement("button");
                confirmBtn.textContent = "Təsdiq";
                confirmBtn.className = "bg-green-600 text-white px-2 rounded";

                confirmBtn.addEventListener("click", () => {
                    fetch(API_URL + "/approvedSKUs", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(item)
                    })
                        .then(() => fetch(`${API_URL}/newSKUs/${item.id}`, { method: "DELETE" }))
                        .then(() => tr.remove())
                        .catch(err => console.error("Təsdiq xətası:", err));
                });

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Sil";
                deleteBtn.className = "bg-red-600 text-white px-2 rounded";

                deleteBtn.addEventListener("click", () => {
                    fetch(`${API_URL}/newSKUs/${item.id}`, { method: "DELETE" })
                        .then(() => tr.remove())
                        .catch(err => console.error("Silinmə xətası:", err));
                });

                actionTd.append(confirmBtn, deleteBtn);
                tr.append(actionTd);
                Tbody.append(tr);
            });
        })
}