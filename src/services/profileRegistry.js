/**
 * ==========================================================
 * RTL Fix
 * Profile Registry
 * ==========================================================
 */

"use strict";

const ProfileRegistry = {

    profiles: new Map(),

    register(profile) {

        this.profiles.set(

            profile.id,

            profile

        );

    },

    unregister(profileId) {

        this.profiles.delete(profileId);

    },

    get(profileId) {

        return this.profiles.get(profileId) ?? null;

    },

    has(profileId) {

        return this.profiles.has(profileId);

    },

    all() {

        return [...this.profiles.values()];

    }

};

Object.freeze(ProfileRegistry);

globalThis.ProfileRegistry = ProfileRegistry;