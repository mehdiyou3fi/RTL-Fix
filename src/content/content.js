/**
 * ==========================================================
 * RTL Fix
 * Content Script
 * ==========================================================
 */

"use strict";

console.log("[RTL Fix] Content script loaded.");

/**
 * Listen for messages from background.js
 */
chrome.runtime.onMessage.addListener((message) => {

    console.log("[RTL Fix] Message received:", message);

});