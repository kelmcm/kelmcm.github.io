const siteRoot = document.currentScript
    ? new URL('..', document.currentScript.src).href
    : '/';

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="margin: 0;"><h1>Kelly McManus</h1></div>
                    <div>
                        <a href="${siteRoot}">About</a>
                        <a href="${siteRoot}blog.html">Blog</a>
                        <a href="${siteRoot}list.html">Lists</a>
                        <a href="${siteRoot}cv.html">CV</a>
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