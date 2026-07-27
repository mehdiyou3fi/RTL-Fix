/**
 * ==========================================================
 * RTL Fix
 * Profile Registry
 * ==========================================================
 */

"use strict";

const ProfileRegistry = {

    profiles: new Map(),

    register(hostname, profile) {

        this.profiles.set(

            hostname,

            profile

        );

    },

    unregister(hostname) {

        this.profiles.delete(hostname);

    },

    get(hostname) {

        return this.profiles.get(hostname) ?? null;

    },

    has(hostname) {

        return this.profiles.has(hostname);

    },

    all() {

        return [...this.profiles.entries()];

    }

};

/*
==========================================
Built-in Profiles
==========================================
*/

ProfileRegistry.register(

    "chat.deepseek.com",

    DeepSeekProfile

);

globalThis.ProfileRegistry = ProfileRegistry;