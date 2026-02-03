const CSV_FILE = "expenses.csv";   // ← only change filename if needed

fetch(CSV_FILE)
    .then(res => res.text())
    .then(text => {
        const lines = text.trim().split("\n");
        const headers = lines[0].split(",");
        const rows = lines.slice(1);

        const table = document.getElementById("table");

        /* ---------- THEAD ---------- */
        const thead = document.createElement("thead");
        const headRow = document.createElement("tr");

        headers.forEach(h => {
            const th = document.createElement("th");
            th.textContent = h.replace(/_/g, " ");
            headRow.appendChild(th);
        });

        thead.appendChild(headRow);
        table.appendChild(thead);

        /* ---------- TBODY ---------- */
        const tbody = document.createElement("tbody");

        rows.forEach(row => {
            const tr = document.createElement("tr");
            const cells = row.split(",");

            cells.forEach(value => {
                const td = document.createElement("td");
                td.textContent = value;

                if (!isNaN(value.replace(/[%₹,]/g, ""))) {
                    td.dataset.type = "number";
                }

                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
    });
