const calendar = document.getElementById('calendar');
const monthTitle = document.getElementById('monthTitle');

const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');

const timesDiv = document.getElementById('times');

const reserveForm = document.getElementById('reserveForm');
const dateField = document.getElementById('dateField');
const timeField = document.getElementById('timeField');
const msg = document.getElementById('msg');


const today = new Date();

today.setHours(0, 0, 0, 0);


let currentMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);


const hours = [
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00'
];


// České státní svátky
function getCzechHolidays(year) {

    const holidays = [
        `${year}-01-01`,
        `${year}-05-01`,
        `${year}-05-08`,
        `${year}-07-05`,
        `${year}-07-06`,
        `${year}-09-28`,
        `${year}-10-28`,
        `${year}-11-17`,
        `${year}-12-24`,
        `${year}-12-25`,
        `${year}-12-26`
    ];

    const easter = getEasterDate(year);

    const goodFriday = new Date(easter);
    goodFriday.setDate(goodFriday.getDate() - 2);

    const easterMonday = new Date(easter);
    easterMonday.setDate(easterMonday.getDate() + 1);

    holidays.push(formatDate(goodFriday));
    holidays.push(formatDate(easterMonday));

    return holidays;
}


// Výpočet Velikonoc
function getEasterDate(year) {

    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);

    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(year, month - 1, day);
}


// YYYY-MM-DD
function formatDate(date) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}


// Vykreslení kalendáře
function renderCalendar() {

    calendar.innerHTML = '';

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const holidays = getCzechHolidays(year);

    const monthNames = [
        'Leden',
        'Únor',
        'Březen',
        'Duben',
        'Květen',
        'Červen',
        'Červenec',
        'Srpen',
        'Září',
        'Říjen',
        'Listopad',
        'Prosinec'
    ];

    monthTitle.textContent = `${monthNames[month]} ${year}`;


    const firstDay = new Date(year, month, 1);

    let startDay = firstDay.getDay();

    if (startDay === 0) {
        startDay = 6;
    } else {
        startDay--;
    }


    const daysInMonth = new Date(
        year,
        month + 1,
        0
    ).getDate();


    // Prázdná políčka před prvním dnem
    for (let i = 0; i < startDay; i++) {

        const empty = document.createElement('div');

        empty.classList.add(
            'calendar-day',
            'empty'
        );

        calendar.appendChild(empty);
    }


    // Dny měsíce
    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(year, month, day);

        date.setHours(0, 0, 0, 0);

        const dateString = formatDate(date);

        const button = document.createElement('button');

        button.type = 'button';
        button.textContent = day;

        button.classList.add('calendar-day');


        // Víkend
        const dayOfWeek = date.getDay();

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            button.classList.add('weekend');
        }


        // Svátek
        if (holidays.includes(dateString)) {

            button.classList.add('holiday');

            button.title = 'Státní svátek';
        }


        // Dnešní datum
        if (date.getTime() === today.getTime()) {
            button.classList.add('today');
        }


        // Minulé dny
        if (date < today) {

            button.disabled = true;

            button.classList.add('past');

        } else {

            button.addEventListener('click', () => {
                selectDate(dateString);
            });

        }


        calendar.appendChild(button);
    }
}


// Výběr dne
function selectDate(date) {

    timesDiv.innerHTML = '';
    msg.textContent = '';

    fetch(`${bookingSlotsUrl}?date=${date}`)

        .then(response => response.json())

        .then(data => {

            const booked = data.ok ? data.times : [];


            const title = document.createElement('h2');

            title.textContent = `Dostupné časy – ${date}`;

            timesDiv.appendChild(title);


            const timesContainer = document.createElement('div');

            timesContainer.classList.add('times-list');


            hours.forEach(hour => {

                const button = document.createElement('button');

                button.type = 'button';
                button.textContent = hour;

                button.classList.add('time-button');


                if (booked.includes(hour)) {

                    button.disabled = true;

                    button.classList.add('booked');

                    button.textContent = `${hour} – obsazeno`;

                } else {

                    button.addEventListener('click', () => {

                        dateField.value = date;
                        timeField.value = hour;

                        reserveForm.style.display = 'block';

                        reserveForm.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });

                    });

                }

                timesContainer.appendChild(button);
            });


            timesDiv.appendChild(timesContainer);
        });
}


// Předchozí měsíc
prevMonth.addEventListener('click', () => {

    const newMonth = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
        1
    );

    const current = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    if (newMonth >= current) {

        currentMonth = newMonth;

        renderCalendar();
    }
});


// Další měsíc
nextMonth.addEventListener('click', () => {

    currentMonth = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1
    );

    renderCalendar();
});


// Odeslání rezervace
reserveForm.addEventListener('submit', async function(e) {

    e.preventDefault();

    const data = new FormData(reserveForm);

    const obj = Object.fromEntries(data.entries());


    const response = await fetch(
        createReservationUrl,
        {
            method: 'POST',

            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRFToken': getCookie('csrftoken')
            },

            body: new URLSearchParams(obj)
        }
    );


    if (response.ok) {

        msg.style.color = 'green';

        msg.textContent =
            'Rezervace byla úspěšně vytvořena. Děkuji.';

        const selectedDate = dateField.value;

        reserveForm.reset();

        reserveForm.style.display = 'none';


        if (selectedDate) {
            selectDate(selectedDate);
        }

    } else {

        const data = await response.json();

        msg.style.color = 'red';

        msg.textContent =
            data.error ||
            JSON.stringify(data.errors || data);
    }
});


// CSRF cookie
function getCookie(name) {

    const value = `; ${document.cookie}`;

    const parts = value.split(`; ${name}=`);

    if (parts.length === 2) {
        return parts.pop().split(';').shift();
    }
}


// Inicializace
renderCalendar();