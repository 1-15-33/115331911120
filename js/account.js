document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. ГЛОБАЛЬНАЯ ЗАГРУЗКА ТЕМЫ И ШРИФТА
    // ==========================================
    const globalTheme = localStorage.getItem('globalTheme');
    if (globalTheme) {
        document.body.className = '';
        if (globalTheme === 'dark-blue') document.body.classList.add('theme-dark-blue');
        if (globalTheme === 'anime-dark') document.body.classList.add('theme-anime-dark');
        if (globalTheme === 'gamer') document.body.classList.add('theme-gamer');
    }

    const globalFont = localStorage.getItem('globalFont');
    if (globalFont) {
        document.body.classList.remove('font-oswald', 'font-rounded', 'font-playfair', 'font-bebas');
        if (globalFont === 'oswald') document.body.classList.add('font-oswald');
        if (globalFont === 'rounded') document.body.classList.add('font-rounded');
        if (globalFont === 'playfair') document.body.classList.add('font-playfair');
        if (globalFont === 'bebas') document.body.classList.add('font-bebas');
    }

    // ==========================================
    // 2. БЛОК РЕГИСТРАЦИИ
    // ==========================================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const passwordInput = document.getElementById('password');
        const generateBtn = document.getElementById('generateBtn');
        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');
        const togglePass = document.getElementById('togglePass');

        if (generateBtn && passwordInput) {
            generateBtn.addEventListener('click', () => {
                const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
                let newPass = "";
                for (let i = 0; i < 14; i++) newPass += chars.charAt(Math.floor(Math.random() * chars.length));
                passwordInput.value = newPass;
                passwordInput.type = 'text';
                if (togglePass) togglePass.textContent = '🙈';
                if (strengthFill) updateStrength(newPass);
                navigator.clipboard.writeText(newPass).catch(() => {});
            });
        }

        if (togglePass && passwordInput) {
            togglePass.addEventListener('click', () => {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    togglePass.textContent = '🙈';
                } else {
                    passwordInput.type = 'password';
                    togglePass.textContent = '👁';
                }
            });
        }

        const updateStrength = (val) => {
            let score = 0;
            if (val.length >= 4) score++;
            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;
            let width = (score / 5) * 100;
            let color = '#ff4d4d';
            let text = 'Слабый';
            if (score >= 3) { color = '#facc15'; text = 'Средний'; }
            if (score >= 4) { color = '#22d3ee'; text = 'Хороший'; }
            if (score === 5) { color = '#22c55e'; text = 'Надежный'; }
            if (strengthFill) { strengthFill.style.width = width + '%'; strengthFill.style.backgroundColor = color; }
            if (strengthText) { strengthText.textContent = 'Сложность: ' + text; strengthText.style.color = color; }
        };

        if (passwordInput) passwordInput.addEventListener('input', (e) => updateStrength(e.target.value));

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = registerForm.username.value.trim();
            const password = registerForm.password.value;
            if (username.length < 2 || password.length < 4) return alert('Имя от 2 символов, пароль от 4.');
            localStorage.setItem('user_' + username, btoa(password));
            localStorage.setItem('currentUser', username);
            window.location.href = 'account.html';
        });
    }

    // ==========================================
    // 3. БЛОК ВХОДА
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = loginForm.username.value.trim();
            const password = loginForm.password.value;
            if (localStorage.getItem('user_' + username) === btoa(password)) {
                localStorage.setItem('currentUser', username);
                window.location.href = 'account.html';
            } else {
                alert('Неверное имя или пароль.');
            }
        });
    }

    // ==========================================
    // 4. АВАТАРКА И КНОПКИ В ШАПКЕ
    // ==========================================
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const profileBtn = document.getElementById('profileBtn');
    const headerAvatar = document.getElementById('headerAvatar');
    const currentUser = localStorage.getItem('currentUser');

    if (currentUser) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (profileBtn) profileBtn.style.display = 'inline-block';
        const savedAvatar = localStorage.getItem('account_avatar_' + currentUser);
        if (headerAvatar && savedAvatar) headerAvatar.src = savedAvatar;
    } else {
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (registerBtn) registerBtn.style.display = 'inline-block';
        if (profileBtn) profileBtn.style.display = 'none';
    }

    // ==========================================
    // 5. БЛОК КАБИНЕТА
    // ==========================================
    const authRequired = document.getElementById('authRequired');
    const socialBox = document.getElementById('socialBox');
    const accountName = document.getElementById('accountName');
    const logoutBtn = document.getElementById('logoutBtn');

    if (authRequired && socialBox) {
        if (!currentUser) {
            authRequired.style.display = 'block';
            socialBox.style.display = 'none';
            return;
        } else {
            authRequired.style.display = 'none';
            socialBox.style.display = 'block';
            if (accountName) accountName.textContent = 'Привет, ' + currentUser + '!';
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            window.location.href = '../index.html';
        });
    }

    if (!currentUser) return;

    // ==========================================
    // 6. УСТАНОВКА ФОНА, АВАТАРА, ТЕМЫ, АНИМАЦИИ И ШРИФТА
    // ==========================================
    const bgInput = document.getElementById('bgInput');
    const avatarInput = document.getElementById('avatarInput');
    const userAvatar = document.getElementById('userAvatar');
    const profileBg = document.getElementById('profileBg');
    const themeSelect = document.getElementById('themeSelect');
    const animSelect = document.getElementById('animSelect');
    const fontSelect = document.getElementById('fontSelect');

    // Фон кабинета
    if (bgInput) {
        bgInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target.result;
                if (file.type.startsWith('video/')) {
                    profileBg.style.background = 'none';
                    profileBg.innerHTML = `<video autoplay loop muted playsinline style="width:100%; height:100%; object-fit:cover; position:absolute; top:0; left:0;"><source src="${dataUrl}" type="video/mp4"></video>`;
                } else {
                    profileBg.style.background = `url(${dataUrl}) center/cover`;
                    profileBg.innerHTML = '';
                }
                localStorage.setItem('account_bg_' + currentUser, dataUrl);
            };
            reader.readAsDataURL(file);
        });
    }

    const savedBg = localStorage.getItem('account_bg_' + currentUser);
    if (savedBg && profileBg) {
        if (savedBg.startsWith('data:video')) {
            profileBg.style.background = 'none';
            profileBg.innerHTML = `<video autoplay loop muted playsinline style="width:100%; height:100%; object-fit:cover; position:absolute; top:0; left:0;"><source src="${savedBg}" type="video/mp4"></video>`;
        } else {
            profileBg.style.background = `url(${savedBg}) center/cover`;
        }
    }

    // Тема
    if (themeSelect) {
        const savedTheme = localStorage.getItem('globalTheme') || 'default';
        themeSelect.value = savedTheme;
        applyTheme(savedTheme);
        themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));
    }

    function applyTheme(theme) {
        localStorage.setItem('globalTheme', theme);
        document.body.className = '';
        if (theme === 'dark-blue') document.body.classList.add('theme-dark-blue');
        if (theme === 'anime-dark') document.body.classList.add('theme-anime-dark');
        if (theme === 'gamer') document.body.classList.add('theme-gamer');
    }

    // Анимация
    if (animSelect) {
        const savedAnim = localStorage.getItem('globalAnim') || 'network';
        animSelect.value = savedAnim;
        animSelect.addEventListener('change', (e) => {
            localStorage.setItem('globalAnim', e.target.value);
            window.location.reload();
        });
    }

    // Шрифт
    if (fontSelect) {
        const savedFont = localStorage.getItem('globalFont') || 'default';
        fontSelect.value = savedFont;
        applyFont(savedFont);
        fontSelect.addEventListener('change', (e) => {
            const font = e.target.value;
            localStorage.setItem('globalFont', font);
            applyFont(font);
        });
    }

    function applyFont(font) {
        document.body.classList.remove('font-oswald', 'font-rounded', 'font-playfair', 'font-bebas');
        if (font === 'oswald') document.body.classList.add('font-oswald');
        if (font === 'rounded') document.body.classList.add('font-rounded');
        if (font === 'playfair') document.body.classList.add('font-playfair');
        if (font === 'bebas') document.body.classList.add('font-bebas');
    }

    // Аватар
    if (avatarInput) {
        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => {
                userAvatar.src = event.target.result;
                localStorage.setItem('account_avatar_' + currentUser, event.target.result);
            };
            reader.readAsDataURL(file);
        });
    }
    const savedAvatar = localStorage.getItem('account_avatar_' + currentUser);
    if (savedAvatar && userAvatar) userAvatar.src = savedAvatar;

    // ==========================================
    // 7. СОХРАНЕНИЕ ПРОФИЛЯ (ВОЗРАСТ, БИО И Т.Д.)
    // ==========================================
    const inputAge = document.getElementById('inputAge');
    const inputBday = document.getElementById('inputBday');
    const inputBio = document.getElementById('inputBio');
    const inputRecs = document.getElementById('inputRecs');
    const inputResume = document.getElementById('inputResume');
    const inputContacts = document.getElementById('inputContacts');
    const saveProfileBtn = document.getElementById('saveProfileBtn');

    const savedProfile = JSON.parse(localStorage.getItem('profile_' + currentUser) || '{}');
    if (inputAge) inputAge.value = savedProfile.age || '';
    if (inputBday) inputBday.value = savedProfile.bday || '';
    if (inputBio) inputBio.value = savedProfile.bio || '';
    if (inputRecs) inputRecs.value = savedProfile.recs || '';
    if (inputResume) inputResume.value = savedProfile.resume || '';
    if (inputContacts) inputContacts.value = savedProfile.contacts || '';

    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => {
            const profile = {
                age: inputAge?.value || '',
                bday: inputBday?.value || '',
                bio: inputBio?.value || '',
                recs: inputRecs?.value || '',
                resume: inputResume?.value || '',
                contacts: inputContacts?.value || ''
            };
            localStorage.setItem('profile_' + currentUser, JSON.stringify(profile));
            alert('Профиль сохранён!');
        });
    }

    // ==========================================
    // 8. РЕДАКТИРОВАНИЕ ГЛАВНОЙ СТРАНИЦЫ
    // ==========================================
    const inputMainName = document.getElementById('inputMainName');
    const inputMainStatus = document.getElementById('inputMainStatus');
    const inputMainTitle = document.getElementById('inputMainTitle');
    const inputMainQuote = document.getElementById('inputMainQuote');
    const inputMainQuoteAuthor = document.getElementById('inputMainQuoteAuthor');
    const inputMainAboutTitle = document.getElementById('inputMainAboutTitle');
    const inputMainAboutText1 = document.getElementById('inputMainAboutText1');
    const inputMainAboutText2 = document.getElementById('inputMainAboutText2');
    const inputMainStatAge = document.getElementById('inputMainStatAge');
    const inputMainStatRank = document.getElementById('inputMainStatRank');
    const inputMainStatSchool = document.getElementById('inputMainStatSchool');
    const saveMainBtn = document.getElementById('saveMainBtn');

    const savedMain = JSON.parse(localStorage.getItem('mainContent') || '{}');
    if (inputMainName) inputMainName.value = savedMain.name || '';
    if (inputMainStatus) inputMainStatus.value = savedMain.status || '';
    if (inputMainTitle) inputMainTitle.value = savedMain.title || '';
    if (inputMainQuote) inputMainQuote.value = savedMain.quote || '';
    if (inputMainQuoteAuthor) inputMainQuoteAuthor.value = savedMain.quoteAuthor || '';
    if (inputMainAboutTitle) inputMainAboutTitle.value = savedMain.aboutTitle || '';
    if (inputMainAboutText1) inputMainAboutText1.value = savedMain.aboutText1 || '';
    if (inputMainAboutText2) inputMainAboutText2.value = savedMain.aboutText2 || '';
    if (inputMainStatAge) inputMainStatAge.value = savedMain.statAge || '';
    if (inputMainStatRank) inputMainStatRank.value = savedMain.statRank || '';
    if (inputMainStatSchool) inputMainStatSchool.value = savedMain.statSchool || '';

    if (saveMainBtn) {
        saveMainBtn.addEventListener('click', () => {
            const main = {
                name: inputMainName?.value || '',
                status: inputMainStatus?.value || '',
                title: inputMainTitle?.value || '',
                quote: inputMainQuote?.value || '',
                quoteAuthor: inputMainQuoteAuthor?.value || '',
                aboutTitle: inputMainAboutTitle?.value || '',
                aboutText1: inputMainAboutText1?.value || '',
                aboutText2: inputMainAboutText2?.value || '',
                statAge: inputMainStatAge?.value || '',
                statRank: inputMainStatRank?.value || '',
                statSchool: inputMainStatSchool?.value || ''
            };
            localStorage.setItem('mainContent', JSON.stringify(main));
            alert('Главная страница обновлена!');
        });
    }

    // ==========================================
    // 9. СОЦСЕТЬ (ПОСТЫ)
    // ==========================================
    const publishBtn = document.getElementById('publishBtn');
    const postText = document.getElementById('postText');
    const postImage = document.getElementById('postImage');
    const postVideo = document.getElementById('postVideo');
    const feed = document.getElementById('feed');

    if (!publishBtn || !feed) return;

    const DB_NAME = 'GymnastAppDB';
    const STORE_NAME = 'posts';

    const openDB = () => {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    };

    const loadPosts = async () => {
        try {
            const db = await openDB();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const store = tx.objectStore(STORE_NAME);
                const request = store.getAll();
                request.onsuccess = () => {
                    const allPosts = request.result;
                    resolve(allPosts.filter(p => p.user === currentUser).reverse());
                };
                request.onerror = () => reject(request.error);
            });
        } catch (e) {
            console.error("Ошибка БД:", e);
            return [];
        }
    };

    const savePost = async (post) => {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.add(post);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    };

    const deletePost = async (id) => {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.delete(id);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    };

    const renderPosts = async () => {
        feed.innerHTML = '';
        const posts = await loadPosts();
        
        if (posts.length === 0) {
            feed.innerHTML = '<p style="text-align:center; color:#94a3b8; width:100%;">Пока нет публикаций. Создай первую!</p>';
            return;
        }

        posts.forEach((post) => {
            const card = document.createElement('div');
            card.className = 'post-card';
            
            let mediaHTML = '';
            if (post.image) mediaHTML = `<img src="${post.image}" alt="Фото" class="post-media">`;
            if (post.video) mediaHTML = `<video src="${post.video}" controls class="post-media"></video>`;

            const likesKey = 'likes_' + post.id;
            let likes = parseInt(localStorage.getItem(likesKey) || '0');
            let liked = localStorage.getItem('liked_' + post.id) === 'true';

            card.innerHTML = `
                <div class="post-header">
                    <strong>${post.author}</strong>
                    <span class="post-date">${post.date}</span>
                </div>
                <p class="post-text">${post.text || ''}</p>
                ${mediaHTML}
                <div class="post-footer">
                    <button class="like-btn ${liked ? 'liked' : ''}" data-id="${post.id}">
                        ❤️ <span class="like-count">${likes}</span>
                    </button>
                    <button class="delete-btn" data-id="${post.id}">Удалить</button>
                </div>
            `;
            feed.appendChild(card);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = parseInt(e.target.dataset.id);
                await deletePost(id);
                renderPosts();
            });
        });

        document.querySelectorAll('.like-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('.like-btn').dataset.id);
                const likesKey = 'likes_' + id;
                const likedKey = 'liked_' + id;
                let likes = parseInt(localStorage.getItem(likesKey) || '0');
                let liked = localStorage.getItem(likedKey) === 'true';

                if (liked) {
                    likes = Math.max(0, likes - 1);
                    btn.classList.remove('liked');
                } else {
                    likes++;
                    btn.classList.add('liked');
                }
                localStorage.setItem(likesKey, likes);
                localStorage.setItem(likedKey, !liked);
                btn.querySelector('.like-count').textContent = likes;
            });
        });
    };

    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    publishBtn.addEventListener('click', async () => {
        const text = postText.value.trim();
        const imageFile = postImage.files[0];
        const videoFile = postVideo.files[0];

        if (!text && !imageFile && !videoFile) {
            return alert('Напиши текст или прикрепи файл.');
        }

        let imageBase64 = null;
        let videoBase64 = null;

        try {
            if (imageFile) imageBase64 = await fileToBase64(imageFile);
            if (videoFile) {
                if (videoFile.size > 50 * 1024 * 1024) {
                    return alert('Видео слишком большое (макс. 50 МБ).');
                }
                videoBase64 = await fileToBase64(videoFile);
            }

            const newPost = {
                user: currentUser,
                author: currentUser,
                date: new Date().toLocaleString('ru-RU'),
                text: text,
                image: imageBase64,
                video: videoBase64
            };

            await savePost(newPost);
            
            postText.value = '';
            postImage.value = '';
            postVideo.value = '';
            
            renderPosts();
        } catch (error) {
            console.error(error);
            alert('Ошибка при сохранении.');
        }
    });

    renderPosts();
});
