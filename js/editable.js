document.addEventListener('DOMContentLoaded', () => {
    const main = JSON.parse(localStorage.getItem('mainContent') || '{}');
    if (!main.name) return; // Если ничего не сохранено — оставляем как есть

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el && value) el.textContent = value;
    };

    setText('mainName', main.name);
    setText('mainStatus', main.status);
    setText('mainTitle', main.title);
    setText('mainQuote', main.quote);
    setText('mainQuoteAuthor', main.quoteAuthor);
    setText('mainAboutTitle', main.aboutTitle);
    setText('mainAboutText1', main.aboutText1);
    setText('mainAboutText2', main.aboutText2);
    setText('mainStatAge', main.statAge);
    setText('mainStatRank', main.statRank);
    setText('mainStatSchool', main.statSchool);
});