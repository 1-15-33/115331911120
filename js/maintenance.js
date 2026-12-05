document.addEventListener('DOMContentLoaded', () => {
    // Проверяем, не находимся ли мы уже на странице с ошибкой (чтобы не зациклиться)
    if (window.location.pathname.includes('maintenance.html')) return;

    // Создаём модалку
    const modal = document.createElement('div');
    modal.id = 'maintenanceModal';
    modal.className = 'agreement-modal';
    modal.style.display = 'flex';
    modal.style.zIndex = '9999';
    modal.innerHTML = `
        <div class="agreement-content" style="max-width: 550px; text-align: center;">
            <h2 style="color: var(--cyan); margin-bottom: 1rem;">🛠 Поддержка временно приостановлена</h2>
            <p style="color: var(--text-dim); margin-bottom: 1.5rem; font-size: 1.1rem;">
                Администрация сайта уходит на подготовку к <strong>picoCTF</strong>. 
                Поддержка сайта будет временно прекращена <strong>до конца апреля / мая</strong>.
            </p>
            <p style="color: var(--text-dim); margin-bottom: 1.5rem; font-size: 0.95rem;">
                Сайт продолжит работать в режиме чтения. Если что-то сломается — не чините, я вернусь и всё починю. 
            </p>
            <div class="agreement-actions" style="display: flex; gap: 1rem; justify-content: center;">
                <button class="contact-btn" id="maintenanceClose" style="padding: 0.8rem 2rem;">Понятно</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('maintenanceClose').addEventListener('click', () => {
        modal.style.display = 'none';
    });
});