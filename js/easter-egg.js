document.addEventListener('DOMContentLoaded', () => {
    const glove = document.getElementById('mjGlove');
    const overlay = document.getElementById('mjOverlay');
    if (!glove || !overlay) return;

    const audio = new Audio('assets/music/mj-easter-egg.mp3');
    let active = false;

    glove.addEventListener('click', () => {
        if (active) return;
        active = true;
        document.body.classList.add('mj-mode');
        overlay.style.display = 'flex';
        audio.play().catch(() => {});

        setTimeout(() => {
            document.body.classList.remove('mj-mode');
            overlay.style.display = 'none';
            active = false;
        }, 10000); // 10 секунд
    });
});