/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * config.js
 *
 * Description:
 * Supported website profiles.
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

const SITE_CONFIG = {

    deepseek: {

        id: "deepseek",

        name: "DeepSeek",

        hosts: [
            "chat.deepseek.com"
        ],

        selectors: [
            ".ds-markdown",
            ".ds-markdown--block",
            ".chat-content",
            ".message-content"
        ]

    }

};