const theme = document.querySelector('#theme');
theme.onclick = () => {
    const night = document.body.classList.toggle('night');
    theme.textContent = night ? '☀' : '☾';
    theme.setAttribute('aria-pressed', night);
};

// Türkçe içerik HTML dosyasında, İngilizce karşılıkları burada.
const translations = {
'nav a':['About','Journey','Projects','Contact'],
'h1':['Hi, I’m<br><span class="serif-italic">Leylifer.</span>'],
'.hero-desc':['I study computer engineering at Bilecik Şeyh Edebali University. I want to start my career as a data analyst and later move into data science and machine learning.'],
'.hero-actions a':['View projects','Get in touch ↓'],
'h2':['What makes me <em>curious?</em>','My learning <em>journey.</em>','Selected <em>projects.</em>','Let’s build <em>together.</em>'],
'.section-subtitle':['Which words do learners struggle to remember? How does the time between reviews affect recall? I want to use data to answer questions like these in the apps I build.'],
'.focus-card h3':['Data analysis','Computer vision','Web and mobile'],
'.focus-card p':['I’m learning SQL in a data science bootcamp. I want to explore datasets with Python and share my findings through clear charts.','I built a finger counter with Python, OpenCV and MediaPipe and tested it in over 30 trials under different lighting conditions.','Building BBClub taught me how to manage event announcements. On Kampüsün Nabzı, I learned to connect an Android interface to a REST API.'],
'.timeline-year':['2024 — Present','2026','Ongoing'],
'.timeline h3':['BSc in Computer Engineering','Campus projects','Embedded systems & computer vision'],
'.timeline p':['My second-year coursework includes object-oriented programming and digital design.','I built the BBClub website and developed the Android side of Kampüsün Nabzı in a team of two.','I explore hardware with Arduino and image processing with OpenCV and MediaPipe.'],
'.project-info p':['Students can request help anonymously and find events on a campus map. I designed the Android interface, connected it to my teammate’s API and tested the app.','I designed and built our student club’s website from scratch. Students can browse events and announcements on mobile and desktop.'],
'.project-link':['View on GitHub ↗','Visit website ↗'],
'.quote-text':['“The best ideas come when you stay <em>curious.</em>”'],
'.footer-desc':['I’m looking for a data analyst internship where I can work with real-world datasets. Get in touch about internships or projects we could work on together.'],
'.footer-bottom span':['© 2026 Leylifer. All rights reserved.'],
'.back-to-top':['Back to top ↑']
};
const language = document.querySelector('#lang');
const texts = [];
for (const [selector, values] of Object.entries(translations)) {
    document.querySelectorAll(selector).forEach((el,i) => {
        texts.push({el, tr:el.innerHTML, en:values[i]});
    });
}
language.onclick = () => {
    const english = document.documentElement.lang === 'tr';
    document.documentElement.lang = english ? 'en' : 'tr';
    language.textContent = english ? 'TR' : 'EN';
    texts.forEach(item => item.el.innerHTML = english ? item.en : item.tr);
};

// Görsel hazır olunca selam ver. Dokununca hareketi yeniden başlat.
const character = document.querySelector('.figure');
const hand = character.querySelector('.wave');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let greeting;
function waveHello() {
    if (greeting?.playState === "running") return;
    const angles = [0, -6, 4, -2, 0];
    greeting = hand.animate(angles.map(angle => ({
        transform: 'rotate(' + angle + 'deg)', easing: 'ease-in-out'
    })), {duration: 1650});
}
character.addEventListener('click', waveHello);
character.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !reduced.matches) waveHello();
});
const artwork = new Image();
artwork.onload = () => {
    function autoWave() {
        if (!reduced.matches && !document.hidden &&
            character.getBoundingClientRect().bottom > 0 &&
            greeting?.playState !== 'running') waveHello();
    }
    setTimeout(autoWave, 350);
    setInterval(autoWave, 18000);
};
artwork.src = getComputedStyle(hand).backgroundImage.slice(5,-2);
