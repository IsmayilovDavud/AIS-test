const skuCode = document.querySelector("#SKU_code");
const skuBarcode = document.querySelector("#SKU_Barcode");
const skuName = document.querySelector("#SKU_Name");
const Tbody = document.querySelector("#Tbody")
const API_URL = "http://localhost:3000";

NewSKUsList();


function NewSKUsList() {
    Tbody.innerHTML = "";
    fetch(API_URL + "/approvedSKUs")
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
                Tbody.append(tr);
            });
        })
}