(() => {
    const stage = document.querySelector('#manifesto-stage');
    const modal = document.querySelector('#manifesto-modal');
    const title = document.querySelector('#window-title');
    const content = document.querySelector('#window-content');
    const closeButton = document.querySelector('.window-close');
    const words = [...document.querySelectorAll('.manifesto-word')];
    const copy = {
        irony: ['IRONY', `<p>Nie pozostało nam nic tylko śmiać się lub płakać!</p><p>(To taki mechanizm obronny — wiem, bo studiuję psychologię ☝️🤓)</p><img src="manifesto/irony.jpg" alt="Inspiracja do hasła irony">`],
        entertainment: ['ENTERTAINMENT', `<p><em>Od każdego według jego zdolności, każdemu według jego potrzeb!</em> Jeśli Szanowny Odbiorca czytał może Junga czy tych dwóch typów od „Anty-Edypa”, to może odczytać inteligentne teorie filozoficzne i wielkie idee zawarte w projekcie, a jak nie, to przynajmniej się pośmieje:).</p><p><em>That's entertainment!</em></p><iframe src="https://www.youtube.com/embed/t6gX37d2eP8" title="That's entertainment" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`],
        pop: ['POP CULTURE', `<p>Moją aspiracją życiową jest doktoryzować się z wiedzy o popkulturze.</p><p>Wykład 1. Paris Hilton na otwarciu galerii Silesia w Gliwicach.</p><iframe src="https://www.youtube.com/embed/0jyOSLJa774" title="Paris Hilton w Gliwicach" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`],
        text: ['TEXT', `<p>Chcę pisać teksty jak Bob Dylan.</p><button type="button" class="dylan-trigger" aria-label="Bob Dylan i papież"><img class="dylan-image" src="manifesto/bob_dylan_i_papiez.png" alt="Bob Dylan i papież"></button>`],
        news: ['HOT NEWS', `<p>Na tym kanale podejmujemy tylko tematy AKTUALNE oraz WAŻNE społecznie! Profesjonalna krytyka polityczno-ekonomiczna.</p><p>█■█ █ ▀█▀</p><iframe src="https://www.youtube.com/embed/plyyWC36whI" title="Hot News" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`],
        money: ['MONEY', `<p>Nie robię sztuki dla pieniędzy — postawa antykapitalistyczna(!). Natomiast chciałabym być bogata, także może Zachęta? Mocak? <button type="button" class="sound-link" data-sound="halo">Halo?!</button></p><video controls preload="auto" playsinline><source src="${new URL('manifesto/digger.mp4', document.baseURI).href}" type="video/mp4">Twoja przeglądarka nie obsługuje wideo.</video>`],
        video: ['WIDEO', `<p>To fajne medium do opowiadania historii.</p><iframe src="https://www.youtube.com/embed/uSP-ewdJYJc" title="Wideo — opowiadanie historii" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><p>FILMWEB: <a href="https://www.filmweb.pl/user/Tori_Rarity" target="_blank" rel="noreferrer">Tori_Rarity</a></p><p>PS. Niniejszym zarządzam powstanie ruchu „zmartwychwstańmy telewizję pls”.</p>`]
    };
    const sounds = {
        dylan: document.querySelector('#manifesto-dylan-audio'),
        halo: document.querySelector('#manifesto-halo-audio')
    };

    function open(key, trigger) {
        const entry = copy[key];
        if (!entry || !modal.hidden) return;
        title.textContent = entry[0];
        content.innerHTML = entry[1];
        const dylanButton = content.querySelector('.dylan-trigger');
        if (dylanButton) dylanButton.addEventListener('click', () => playSound('dylan'));
        const haloButton = content.querySelector('[data-sound="halo"]');
        if (haloButton) haloButton.addEventListener('click', () => playSound('halo'));
        modal.hidden = false;
        document.body.classList.add('modal-open');
        const page = document.querySelector('.manifesto-page');
        const pageRect = page.getBoundingClientRect();
        const wordRect = trigger.getBoundingClientRect();
        const windowElement = modal.querySelector('.manifesto-window');
        const gap = 10;
        const margin = 12;
        const maxWidth = Math.max(0, pageRect.width - margin * 2);
        const maxHeight = Math.max(0, pageRect.height - margin * 2);
        windowElement.style.width = `${Math.min(540, maxWidth)}px`;
        windowElement.style.maxHeight = `${maxHeight}px`;
        const windowRect = windowElement.getBoundingClientRect();
        const left = Math.max(pageRect.left + margin, Math.min(pageRect.right - windowRect.width - margin,
            wordRect.left + wordRect.width / 2 - windowRect.width / 2));
        let top = wordRect.bottom + gap;
        if (top + windowRect.height > pageRect.bottom - margin) top = wordRect.top - windowRect.height - gap;
        top = Math.max(pageRect.top + margin, Math.min(pageRect.bottom - windowRect.height - margin, top));
        windowElement.style.left = `${left - pageRect.left}px`;
        windowElement.style.top = `${top - pageRect.top}px`;
        closeButton.focus();
    }
    function close() {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        Object.values(sounds).forEach(sound => { sound.pause(); sound.currentTime = 0; });
    }
    words.forEach(word => {
        word.addEventListener('click', () => open(word.dataset.key, word));
    });
    closeButton.addEventListener('click', close);
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) close(); });
    function playSound(name) {
        const sound = sounds[name];
        if (!sound) return;
        Object.values(sounds).forEach(other => { if (other !== sound) other.pause(); });
        sound.currentTime = 0;
        const playback = sound.play();
        if (playback) playback.catch(error => console.error(`Nie udało się odtworzyć ${name}:`, error));
    }

    // DVD screensaver-style motion, with each word bouncing off the panel edges.
    let movers = [];
    function placeWords() {
        const bounds = stage.getBoundingClientRect();
        movers = words.map((el, index) => {
            const width = el.offsetWidth, height = el.offsetHeight;
            const maxX = Math.max(0, bounds.width - width), maxY = Math.max(0, bounds.height - height);
            const angle = (index * 1.71) + .45;
            return { el, x: Math.random() * maxX, y: Math.random() * maxY, vx: Math.cos(angle) * (12 + index * .6), vy: Math.sin(angle) * (12 + index * .6), maxX, maxY };
        });
    }
    function animate(now) {
        if (!movers.length) placeWords();
        const dt = Math.min(.04, (now - (animate.previous || now)) / 1000); animate.previous = now;
        movers.forEach(m => {
            m.x += m.vx * dt; m.y += m.vy * dt;
            if (m.x <= 0 || m.x >= m.maxX) { m.vx *= -1; m.x = Math.max(0, Math.min(m.maxX, m.x)); }
            if (m.y <= 0 || m.y >= m.maxY) { m.vy *= -1; m.y = Math.max(0, Math.min(m.maxY, m.y)); }
            m.el.style.transform = `translate(${m.x}px, ${m.y}px)`;
        });
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
    window.addEventListener('resize', placeWords);
})();
