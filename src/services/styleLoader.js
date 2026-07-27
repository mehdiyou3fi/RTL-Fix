/**
 * ==========================================================
 * RTL Fix
 * Style Loader
 * ==========================================================
 */

"use strict";

const STYLE_ID = "rtl-fix-style";

/**
 * Build CSS from profile.
 */
async function buildStyle() {

    const site = await getCurrentSite();

    let css = `
html,
body{
direction:rtl!important;
text-align:right!important;
}
`;

    if (!site) {

        return css;

    }

    const profile = site.profile;

    if (!profile) {

        return css;

    }

    if (
        Array.isArray(profile.selectors) &&
        profile.selectors.length > 0
    ) {

        css += `

${profile.selectors.join(",")}

{
direction:rtl!important;
text-align:right!important;
unicode-bidi:plaintext!important;
}

`;

    }

    if (profile.css) {

        css += "\n" + profile.css;

    }

    return css;

}

/**
 * Inject style.
 */
async function injectStyle() {

    let style = document.getElementById(STYLE_ID);

    if (!style) {

        style = document.createElement("style");

        style.id = STYLE_ID;

        document.head.appendChild(style);

    }

    style.textContent = await buildStyle();

    console.log("[RTL Fix] RTL Enabled.");

}

/**
 * Remove style.
 */
function removeStyle() {

    document.getElementById(STYLE_ID)?.remove();

    console.log("[RTL Fix] RTL Disabled.");

}