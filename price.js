// price.js — все функции про цены/суммы (одна тема)
export function subtotal(items) {
    return items.reduce((sum, p) => sum + p.price * p.qty, 0);
}

export function applyDiscount(total, percent) {
    return total - total * (percent / 100);
}

export function formatCurrency(value) {
    return `${value.toFixed(2)} ₽`;
}