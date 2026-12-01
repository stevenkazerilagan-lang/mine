/* ===== Mobile menu ===== */
const menuIcon = document.getElementById('menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

/* ===== Skills ===== */
class Skill {
    constructor(name, category, level) {
        this.name = name;
        this.category = category;
        this.level = level;              // 0 to 100
    }
    get label() {
        if (this.level >= 80) return 'Advanced';
        if (this.level >= 60) return 'Intermediate';
        return 'Beginner';
    }
}

const skills = [
    new Skill('HTML', 'frontend', 90),
    new Skill('CSS', 'frontend', 80),
    new Skill('JavaScript', 'frontend', 70),
    new Skill('PHP', 'backend', 60),
    new Skill('MySQL', 'backend', 50),
    new Skill('VS Code', 'tools', 85),
    new Skill('Git', 'tools', 40),
];

const skillList = document.getElementById('skillList');

function showSkills(category) {
    skillList.innerHTML = '';

    skills
        .filter(s => category === 'all' || s.category === category)
        .sort((a, b) => b.level - a.level)               // highest first
        .forEach(s => {
            const card = document.createElement('div');
            card.className = 'skill-card';

            const name = document.createElement('h3');
            name.textContent = s.name;

            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.setAttribute('role', 'progressbar');
            bar.setAttribute('aria-valuenow', s.level);
            bar.setAttribute('aria-valuemin', 0);
            bar.setAttribute('aria-valuemax', 100);
            bar.setAttribute('aria-label', s.name + ' skill level');
            const fill = document.createElement('span');
            bar.appendChild(fill);

            const note = document.createElement('small');
            note.textContent = s.level + '% - ' + s.label;

            card.append(name, bar, note);
            skillList.appendChild(card);

            // fill the bar on the next frame so it animates from 0
            requestAnimationFrame(() => { fill.style.width = s.level + '%'; });
        });
}

document.querySelectorAll('.filters button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filters .active').classList.remove('active');
        btn.classList.add('active');
        showSkills(btn.dataset.cat);
    });
});

showSkills('all');

/* ===== Greeting based on the time of day ===== */
const greetingEl = document.getElementById('greeting');
if (greetingEl) {
    const hour = new Date().getHours();
    let greet;
    if (hour < 12) {
        greet = 'Good morning';
    } else if (hour < 18) {
        greet = 'Good afternoon';
    } else {
        greet = 'Good evening';
    }
    greetingEl.textContent = greet + '! Welcome to my portfolio.';
}

/* ===== Typing effect with setInterval ===== */
const typing = document.getElementById('typing');
if (typing) {
    const text = 'I build simple and useful websites.';
    let i = 0;
    const timer = setInterval(() => {
        typing.textContent += text[i];
        i++;
        if (i === text.length) {
            clearInterval(timer);            // stop when all letters are shown
        }
    }, 80);
}

/* ===== Current year in the footer ===== */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ===== Light / dark theme (saved in localStorage) ===== */
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
    // the site is dark by default, so we save "light" mode
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light');
        themeBtn.textContent = 'Dark';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light');
        const isLight = document.body.classList.contains('light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        themeBtn.textContent = isLight ? 'Dark' : 'Light';
    });
}

/* ===== AJAX #3: a Like button for every project ===== */
function makeLikeButton(id) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'like';
    btn.textContent = 'Like (...)';

    fetch('like.php?id=' + id)                           // AJAX GET: current count
        .then(response => response.json())
        .then(data => btn.textContent = 'Like (' + data.likes + ')')
        .catch(() => btn.textContent = 'Like (0)');

    btn.addEventListener('click', () => {
        const body = new FormData();
        body.append('id', id);
        fetch('like.php', { method: 'POST', body: body })  // AJAX POST: add 1
            .then(response => response.json())
            .then(data => btn.textContent = 'Like (' + data.likes + ')');
    });
    return btn;
}

/* ===== AJAX #1: load projects from a JSON file (no page reload) ===== */
class Project {
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.tech = data.tech;           // an array, e.g. ["HTML", "CSS"]
    }
    get techList() {
        return this.tech.join(' | ');
    }
}

function loadProjects() {
    const list = document.getElementById('projectList');
    if (!list) return;

    fetch('data/projects.json')                          // ask the server
        .then(response => response.json())               // read the JSON
        .then(data => {
            list.innerHTML = '';
            data.map(item => new Project(item)).forEach(p => {
                const card = document.createElement('div');
                card.className = 'card';

                const title = document.createElement('h3');
                title.textContent = p.title;
                const desc = document.createElement('p');
                desc.textContent = p.description;
                const tech = document.createElement('small');
                tech.textContent = p.techList;

                card.append(title, desc, tech, makeLikeButton(p.id));
                list.appendChild(card);
            });
        })
        .catch(() => {
            list.innerHTML = "<p class='error'>Could not load the projects. " +
                'Open this page through http://localhost/your-folder/main.php</p>';
        });
}

loadProjects();

/* ===== AJAX #2: contact form + message list ===== */
const form = document.getElementById('contactForm');
const statusMsg = document.getElementById('status');
const messageList = document.getElementById('messageList');

function loadMessages() {
    if (!messageList) return;
    fetch('get_messages.php')                            // AJAX GET
        .then(response => response.json())
        .then(messages => {
            messageList.innerHTML = '';
            messages.forEach(m => {
                const li = document.createElement('li');
                li.textContent = m.name + ' (' + m.time + '): ' + m.message;
                messageList.appendChild(li);
            });
        })
        .catch(() => {});
}

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();                          // NO page reload!
        statusMsg.textContent = 'Sending...';
        statusMsg.className = '';
        fetch('save_message.php', { method: 'POST', body: new FormData(form) })   // AJAX POST
            .then(response => response.json())
            .then(data => {
                statusMsg.textContent = data.reply;
                statusMsg.className = data.ok ? 'ok' : 'error';
                if (data.ok) {
                    form.reset();                        // clear the form
                    loadMessages();                      // refresh only the list
                }
            })
            .catch(() => {
                statusMsg.textContent = 'Network error. Is WAMP running?';
                statusMsg.className = 'error';
            });
    });
}

loadMessages();                                          // load once now
setInterval(loadMessages, 5000);                         // then every 5 seconds