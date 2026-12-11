const siteRoot = document.currentScript
    ? new URL('..', document.currentScript.src).href
    : '/';

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="margin: 0;"><h1><a href="${siteRoot}" style="text-decoration: none; color: inherit;">Kelly McManus</a></h1></div>
                    <div>
                        <button style="background-color: #fae0e0" onclick="window.location.href='${siteRoot}';">About</button>
                        <button style="background-color: #f7f8d2" onclick="window.location.href='${siteRoot}blog.html';">Blog</button>
                        <button style="background-color: #d9f3dc" onclick="window.location.href='${siteRoot}list.html';">Lists</button>
                        <button style="background-color: #d9ebfb" onclick="window.location.href='${siteRoot}cv.html';">CV</button>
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