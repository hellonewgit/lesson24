
const user = {
    name: 'Dima',
    age: 25
}

localStorage.setItem('user', JSON.stringify(user));

const userData = localStorage.getItem('user'); // получение данных из localStorage
const parsedUser = userData ? JSON.parse(userData) : null; // преобразование строки обратно в объект

console.log(parsedUser); // { name: 'Dima', age: 25 } или null, если данных нет

function saveLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

saveLocalStorage('settings', { theme: 'dark', fontSize: 14 });

function getLocalStorage(key, fallback) {
    const data = localStorage.getItem(key);

    try {
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        return fallback;
    }
}