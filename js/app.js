


const VERSION = document.querySelector('meta[name="app-version"]')?.content || '1';

document.addEventListener('htmx:configRequest', (e) => {
    e.detail.parameters['v'] = VERSION;
});