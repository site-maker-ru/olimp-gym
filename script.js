const terms = document.querySelectorAll('input[name="term"]');
const coach = document.getElementById('coach');
const student = document.getElementById('student');
const totalOut = document.getElementById('gymTotal');

function updateGymPrice() {
    let base = 2200;
    terms.forEach(t => { if (t.checked) base = Number(t.value); });
    if (student.checked) base = Math.round(base * 0.85);
    if (coach.checked) base += 2800;
    totalOut.textContent = base.toLocaleString('ru-RU');
}

terms.forEach(t => t.addEventListener('change', updateGymPrice));
coach.addEventListener('change', updateGymPrice);
student.addEventListener('change', updateGymPrice);

const tabs = document.querySelectorAll('.tab');
const items = document.querySelectorAll('.sched-item');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const d = tab.dataset.day;
        items.forEach(el => {
            el.style.display = (d === 'all' || el.dataset.day === d) ? 'flex' : 'none';
        });
    });
});
