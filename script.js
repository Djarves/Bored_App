const app = document.querySelector('.js-app');
const button = document.querySelector('.js-btn');
const title = document.querySelector('.js-title');
const activityNode = document.querySelector('.js-activity');

button.addEventListener('click', async function () {
    const response = await fetch('https://apis.scrimba.com/bored/api/activity');
    const data = await response.json();

    activityNode.innerText = data.activity;

    // меняем заголовок
    title.innerText = 'Отличная идея!';

    // меняем стиль
    app.classList.remove('dark');
    app.classList.add('light');
});