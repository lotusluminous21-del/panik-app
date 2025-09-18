const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'panik_events_database.json');

function hashString(input) {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = ((hash << 5) - hash) + input.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

function chooseSchedule(seed) {
    const options = ['Every Friday', 'Every Saturday', 'Every Friday & Saturday', 'Every Wednesday'];
    return options[seed % options.length];
}

function isConcert(category, title) {
    const c = (category || '').toLowerCase();
    const t = (title || '').toLowerCase();
    if (c.includes('concert')) return true;
    if (t.includes('concert')) return true;
    return false;
}

function update() {
    const raw = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(raw);

    const updated = data.map((e) => {
        const id = String(e.event_id || e.id || e.title || '');
        const title = String(e.title || '');
        const seed = hashString(id + '|' + title);

        const concert = isConcert(e.category, title);
        if (concert) {
            // Concerts: set a deterministic date in Oct–Dec 2025 and a fixed time
            const month = 10 + (seed % 3); // Oct=10, Nov=11, Dec=12
            const day = 1 + (seed % 28);
            const date = `${2025}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            e.event_date = date;
            e.event_time = '20:00';
            e.category = 'Concert';
            if (e.schedule) delete e.schedule;
        } else {
            // Live stages: no concrete date/time; use a recurring schedule string
            e.event_date = '';
            e.event_time = '';
            e.category = 'Live Stage';
            e.schedule = chooseSchedule(seed);
        }
        return e;
    });

    fs.writeFileSync(filePath, JSON.stringify(updated, null, 2), 'utf8');
}

update();


