const startDate = new Date(2025, 0, 4, 0, 0, 0); 

function updateTimer() {
    const now = new Date();
    const diff = now - startDate; // Разница в миллисекундах

    // Базовая математика для перевода миллисекунд в нормальное время
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Вставляем значения в HTML
    document.getElementById('days').innerText = days;
    // Добавляем нолик спереди, если число меньше 10 (чтобы было 09, а не 9)
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
}

// Запускаем функцию каждую секунду (1000 мс)
setInterval(updateTimer, 1000);

// Вызываем один раз сразу, чтобы не ждать первую секунду
updateTimer();