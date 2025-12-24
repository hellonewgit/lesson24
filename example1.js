import { addItem } from './model.js';
import { renderList } from './view.js';

const formEl = document.querySelector('.form');
const inputEl = document.querySelector('.input');
const listEl = document.querySelector('.list');
const buttonEl = document.querySelector('.button');

let items = [];

renderList(items, listEl);

formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputValue = inputEl.value.trim();

    items = addItem(items, inputValue); // Чистая логика
    renderList(items, listEl); // Отрисовка

    inputEl.value = '';
});

