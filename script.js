const form = document.getElementById('user-form');
const fields = [
    {
        input: document.getElementById('pib'),
        label: 'ПІБ',
        regex: /^[А-ЯІЇЄҐA-Z][а-яіїєґa-z'-]+\s[А-ЯІЇЄҐA-Z]\.[А-ЯІЇЄҐA-Z]\.$/
    },
    {
        input: document.getElementById('phone'),
        label: 'Телефон',
        regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/
    },
    {
        input: document.getElementById('id-card'),
        label: 'ID-card',
        regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/
    },
    {
        input: document.getElementById('faculty'),
        label: 'Факультет',
        regex: /^[А-ЯІЇЄҐA-Z]{4}$/
    },
    {
        input: document.getElementById('birth-date'),
        label: 'Дата народження',
        regex: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/
    }
];
form.addEventListener('submit', function (event) {
    event.preventDefault();
    let isFormValid = true;

    fields.forEach(function (field) {
        const value = field.input.value.trim();
        if (field.regex.test(value)) {
            field.input.classList.remove('error');
            field.input.classList.add('valid');
        } else {
            field.input.classList.remove('valid');
            field.input.classList.add('error');
            isFormValid = false;
        }
    });
    if (isFormValid) {
        const resultWindow = window.open('', '_blank', 'width=420,height=340');
        if (resultWindow) {
            let htmlContent = `
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <title>Введені дані</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
                        h2 { margin-top: 0; }
                    </style>
                </head>
                <body>
                    <h2>Введені дані</h2>
            `;
            fields.forEach(function (field) {
                htmlContent += `<p><strong>${field.label}:</strong> ${field.input.value.trim()}</p>`;
            });
            htmlContent += '</body></html>';
            resultWindow.document.write(htmlContent);
            resultWindow.document.close();
        }
    }
});
const table = document.getElementById('grid-table');
const colorPicker = document.getElementById('color-picker');
const TARGET_CELL = ((108 - 1) % 36) + 1;
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
let counter = 1;
for (let r = 0; r < 6; r++) {
    const row = document.createElement('tr');
    for (let c = 0; c < 6; c++) {
        const cell = document.createElement('td');
        cell.textContent = counter;
        if (counter === TARGET_CELL) {
            cell.addEventListener('mouseover', function () {
                cell.style.backgroundColor = getRandomColor();
            });
            cell.addEventListener('click', function () {
                cell.style.backgroundColor = colorPicker.value;
            });
            cell.addEventListener('dblclick', function () {
                const chosenColor = colorPicker.value;
                for (let rowIdx = 0; rowIdx < 6; rowIdx++) {
                    for (let colIdx = c; colIdx < 6; colIdx += 2) {
                        table.rows[rowIdx].cells[colIdx].style.backgroundColor = chosenColor;
                    }
                }
            });
        }
        row.appendChild(cell);
        counter++;
    }
    table.appendChild(row);
}