/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * styleLoader.js
 *
 * Description:
 * Handles RTL style injection and removal.
 * ==========================================================
 */

"use strict";

/**
 * ID of injected style element.
 */
const STYLE_ELEMENT_ID = "rtl-fix-style";

/**
 * Inject RTL styles.
 */
function injectStyle() {

    // جلوگیری از تزریق چندباره
    if (document.getElementById(STYLE_ELEMENT_ID)) {
        return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ELEMENT_ID;

    style.textContent = `
        html,
        body {
            direction: rtl !important;
            text-align: right !important;
        }
    `;

    document.head.appendChild(style);

    console.log("[RTL Fix] Style injected.");

}

/**
 * Remove injected styles.
 */
function removeStyle() {

    const style = document.getElementById(STYLE_ELEMENT_ID);

    if (!style) {
        return;
    }

    style.remove();

    console.log("[RTL Fix] Style removed.");

}