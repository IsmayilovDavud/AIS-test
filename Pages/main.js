const AddBtn = document.getElementById("Add");
const Tbody = document.getElementById("Tbody");
const API_URL = "http://localhost:3000";

NewSKUsList();

AddBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const SKU_code = document.getElementById("SKU_code").value;
    const SKU_barcode = document.getElementById("SKU_barcode").value;
    const SKU_name = document.getElementById("SKU_name").value;
    const Height = document.getElementById("Height").value;
    const Width = document.getElementById("Width").value;
    const Length = document.getElementById("Length").value;
    const Weight = document.getElementById("Weight").value;
    const Unit = document.getElementById("Unit").value;

    fetch(API_URL + "/newSKUs", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        SKU_code: SKU_code,
        SKU_barcode: SKU_barcode,
        SKU_name: SKU_name,
        Unit: Unit,
        Height: Height,
        Width: Width,
        Length: Length,
        Weight: Unit
    })
    })

    NewSKUsList()

    ["SKU_code","SKU_barcode","SKU_name","Height","Width","Length","Weight","Unit"].forEach(id => {
        document.getElementById(id).value = "";
    });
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

            tr.appendChild(createTd(item.SKU_code));
            tr.appendChild(createTd(item.SKU_barcode));
            tr.appendChild(createTd(item.SKU_name));
            tr.appendChild(createTd(item.Unit));
            tr.appendChild(createTd(`${item.Height}x${item.Width}x${item.Length}`));
            tr.appendChild(createTd(item.Weight));

            const actionTd = document.createElement("td");
            actionTd.className = "flex gap-2 justify-center p-1 border border-black";

            const confirmBtn = document.createElement("button");
            confirmBtn.textContent = "Tesdiq";
            confirmBtn.className = "bg-green-600 text-white px-2 rounded";

            confirmBtn.addEventListener("click", () => {
                fetch(API_URL + "/approvedSKUs", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    SKU_code: SKU_code,
                    SKU_barcode: SKU_barcode,
                    SKU_name: SKU_name,
                    Unit: Unit,
                    Height: Height,
                    Width: Width,
                    Length: Length,
                    Weight: Unit
                })
                })
                
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Sil";
            deleteBtn.className = "bg-red-600 text-white px-2 rounded";

            deleteBtn.addEventListener("click", () => {
                fetch(`${API_URL}/newSKUs/${item.id}`, { method: "DELETE" })
                    .then(() => tr.remove())
                    .catch(err => console.error(err));
            });

            actionTd.appendChild(confirmBtn);
            actionTd.appendChild(deleteBtn);
            tr.appendChild(actionTd);

            Tbody.appendChild(tr);
        });
    })
    .catch(err => console.error("Xəta:", err));
}



        