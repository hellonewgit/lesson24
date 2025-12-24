// View
export function renderList(items, container) {
    container.innerHTML = items
        .map(item => `<li><a href="#">${item}</a></li>`)
        .join('');
}