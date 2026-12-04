document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.playlist-item');
    let currentAudio = null;
    let currentBtn = null;

    items.forEach(item => {
        const btn = item.querySelector('.play-btn');
        const src = item.dataset.src;

        btn.addEventListener('click', () => {
            if (currentAudio && currentBtn === btn) {
                if (currentAudio.paused) {
                    currentAudio.play();
                    btn.textContent = '❚❚';
                } else {
                    currentAudio.pause();
                    btn.textContent = '▶';
                }
                return;
            }

            if (currentAudio) {
                currentAudio.pause();
                if (currentBtn) currentBtn.textContent = '▶';
            }

            currentAudio = new Audio(src);
            currentAudio.play();
            btn.textContent = '❚❚';
            currentBtn = btn;

            currentAudio.addEventListener('ended', () => {
                btn.textContent = '▶';
                currentAudio = null;
                currentBtn = null;
            });
        });
    });
});