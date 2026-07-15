/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * styleLoader.js
 *
 * Description:
 * Handles RTL style injection and removal.
 *
 * Version:
 * 1.0.1
 * ==========================================================
 */

"use strict";

const STYLE_ID = "rtl-fix-style";

/**
 * Inject RTL styles.
 */
function injectStyle() {

    if (document.getElementById(STYLE_ID)) {
        return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
        html,
        body {
            direction: rtl !important;
            text-align: right !important;
        }

        .ds-markdown,
        .ds-markdown--block,
        .chat-content,
        .message-content {
            direction: rtl !important;
            unicode-bidi: plaintext !important;
            text-align: right !important;
        }
    `;

    document.head.appendChild(style);

    console.log("[RTL Fix] RTL Enabled.");

}

/**
 * Remove RTL styles.
 */
function removeStyle() {

    const style = document.getElementById(STYLE_ID);

    if (style) {

        style.remove();

    }

    console.log("[RTL Fix] RTL Disabled.");

}