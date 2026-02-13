function toggleTheme() {
    const body = document.body;
    const button = document.querySelector('.btn-theme');
    
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        button.textContent = '☀️ Modo Claro';
        localStorage.setItem('theme', 'dark');
    } else {
        button.textContent = '🌙 Modo Escuro';
        localStorage.setItem('theme', 'light');
    }
}

// Restaurar tema ao carregar a página
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.querySelector('.btn-theme').textContent = '☀️ Modo Claro';
    }
});
