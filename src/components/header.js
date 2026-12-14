const siteRoot = document.currentScript
    ? new URL('..', document.currentScript.src).href
    : '/';

function getCurrentPage() {
    const rootPath = new URL(siteRoot, window.location.href).pathname;
    const currentPath = window.location.pathname;
    const relPath = (currentPath.startsWith(rootPath)
        ? currentPath.slice(rootPath.length)
        : currentPath.replace(/^\/+/, '')
    ).replace(/\/+$/, '').toLowerCase();

    if (relPath === '' || relPath === 'index' || relPath === 'index.html') return 'about';
    if (relPath === 'blog' || relPath === 'blog.html' || relPath.startsWith('blog/')) return 'blog';
    if (relPath === 'list' || relPath === 'list.html' || relPath.startsWith('list/') || relPath.startsWith('lists/')) return 'list';
    if (relPath === 'cv' || relPath === 'cv.html' || relPath.startsWith('cv/')) return 'cv';
    return '';
}

const navItems = [
    { id: 'about', label: 'About', href: siteRoot, color: '#fae0e0', activeColor: '#f0a8a8' },
    { id: 'blog', label: 'Blog', href: `${siteRoot}blog`, color: '#f7f8d2', activeColor: '#f8fa97' },
    { id: 'list', label: 'Lists', href: `${siteRoot}list`, color: '#d9f3dc', activeColor: '#9ad9a2' },
    { id: 'cv', label: 'CV', href: `${siteRoot}cv`, color: '#d9ebfb', activeColor: '#9ac7f2' },
];

class SiteHeader extends HTMLElement {
    connectedCallback() {
        const currentPage = getCurrentPage();
        const buttons = navItems.map(({ id, label, href, color, activeColor }) => {
            const bg = id === currentPage ? activeColor : color;
            return `<button style="background-color: ${bg}" onclick="window.location.href='${href}';">${label}</button>`;
        }).join('\n                        ');

        this.innerHTML = `
            <header>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="margin: 0;"><h1><a href="${siteRoot}" style="text-decoration: none; color: inherit;">Kelly McManus</a></h1></div>
                    <div>
                        ${buttons}
                    </div>
                </div>
                
                <div style="clear: both;">
                    <hr>
                </div>
            </header>
    `;
    }
}

customElements.define('site-header', SiteHeader);