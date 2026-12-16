import * as bootstrap from 'bootstrap';
import { watchCurrentUser } from './auth.js';

const frame = document.getElementById('content-frame');
const sidebarEl = document.getElementById('sidebar');
const links = [...document.querySelectorAll('#sidebar-nav .nav-link')];
const buildVersion = document.getElementById('build-version');

if (buildVersion) {
    buildVersion.textContent = `Commit ${__TRE_COMMIT_HASH__}`;
    buildVersion.title = 'Frontend commit deployed in this container';
}

function showPage() {
    const link = links.find((l) => l.getAttribute('href') === location.hash) ?? links[0];

    links.forEach((l) => {
        const active = l === link;
        l.classList.toggle('active', active);
        if (active) l.setAttribute('aria-current', 'page');
        else l.removeAttribute('aria-current');
    });

    const src = link.dataset.src;
    if (frame.getAttribute('src') !== src) frame.setAttribute('src', src);
    document.title = `${link.textContent.trim()} - TRE Portal`;

    bootstrap.Offcanvas.getInstance(sidebarEl)?.hide();
}

const userBox = document.getElementById('sidebar-user');
const userName = document.getElementById('sidebar-user-name');

if (links.length) {
    window.addEventListener('hashchange', showPage);
    showPage();
}

if (userBox) watchCurrentUser((user) => {
    if (!user) {
        userName.textContent = '';
        userBox.removeAttribute('title');
        userBox.hidden = true;
        return;
    }

    const { name, username } = user;
    userName.textContent = name;
    userBox.title = username;
    userBox.hidden = false;
}).catch(() => {});
