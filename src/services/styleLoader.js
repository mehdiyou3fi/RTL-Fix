"use strict";

const STYLE_ID = "rtl-fix-style";

async function buildStyle() {

    const site = await getCurrentSite();

    let css = `
html,
body{
direction:rtl!important;
text-align:right!important;
}
`;

    if (
        site &&
        Array.isArray(site.selectors)
    ) {

        css += `

${site.selectors.join(",")}

{
direction:rtl!important;
text-align:right!important;
unicode-bidi:plaintext!important;
}

`;

    }

    return css;

}

async function injectStyle() {

    let style = document.getElementById(STYLE_ID);

    if (!style) {

        style = document.createElement("style");

        style.id = STYLE_ID;

        document.head.appendChild(style);

    }

    style.textContent = await buildStyle();

}

function removeStyle() {

    document.getElementById(STYLE_ID)?.remove();

}