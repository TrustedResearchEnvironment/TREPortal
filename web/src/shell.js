import { watchCurrentUser } from './auth.js';

const pages = {
    '#welcome': { title: 'Welcome', src: 'Dashboards/Welcome/Matrix/welcome.html' },
    '#data-sources': { title: 'Data Sources', src: 'AdminDashboards/DataSource/dataSourcePlatformAdmin.html' },
    '#manage-data-sets': { title: 'Manage Data Sets', src: 'AdminDashboards/ManageDataSets/manageDataSets.html' },
    '#approver': { title: 'Approver', src: 'Dashboards/Approver/approver.html' },
    '#email-templates': { title: 'Email Templates', src: 'AdminDashboards/EmailTemplate/emailTemplatePlatformAdmin.html' },
    '#meta-data': { title: 'Meta-Data', src: 'AdminDashboards/MetaData/metaDataPlatformAdmin.html' },
    '#requests-hub': { title: 'Requests Hub', src: 'Dashboards/RequestsHub/RequestHub.html' },
    '#admin-request-hub': { title: 'Admin Request Hub', src: 'AdminDashboards/AdminRequestHub/AdminRequestHub.html' },
};

const container = document.getElementById('content-frames');
const frames = new Map();
const buildVersion = document.getElementById('build-version');

if (buildVersion) {
    buildVersion.textContent = `Commit ${__TRE_COMMIT_HASH__}`;
    buildVersion.title = 'Frontend commit deployed in this container';
}

function showPage() {
    const hash = pages[location.hash] ? location.hash : '#welcome';
    const page = pages[hash];

    if (!frames.has(hash)) {
        const frame = document.createElement('iframe');
        frame.className = 'flex-grow-1 border-0 w-100';
        frame.title = page.title;
        frame.src = page.src;
        container.appendChild(frame);
        frames.set(hash, frame);
    }

    frames.forEach((frame, key) => { frame.hidden = key !== hash; });
    document.title = `${page.title} - TRE Portal`;
}

const userBox = document.getElementById('sidebar-user');
const userName = document.getElementById('sidebar-user-name');

window.addEventListener('hashchange', showPage);
showPage();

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
