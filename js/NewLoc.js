const cergeStart = document.getElementById("cergeStart");
const cergeEnd = document.getElementById("cergeEnd");
const bolumStart = document.getElementById("bolumStart");
const bolumEnd = document.getElementById("bolumEnd");
const refStart = document.getElementById("refStart");
const refEnd = document.getElementById("refEnd");
const hisseStart = document.getElementById("hisseStart");
const hisseEnd = document.getElementById("hisseEnd");
const zona = document.getElementById("zona");
const priority = document.getElementById("priority");
const sequence = document.getElementById("sequence");
const storageType = document.getElementById("storageType");
const locationType = document.getElementById("locationType");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", () => {
    
    for (c = cergeStart.value;c <= cergeEnd.value; c++) {
    let location = "";
        for (b = bolumStart.value; b <= bolumEnd.value; b++) {
            for (r = refStart.value; r <= refEnd.value; r++) {
                for (h = hisseStart.value; h <= hisseEnd.value; h++) {
                    location = c + "." + b + "." + r + "." + h
                }
            }
        }
    console.log(location);
    }
});

