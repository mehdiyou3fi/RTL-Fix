"use strict";

const DeepSeekProfile = {

    name: "DeepSeek",

    selectors: [

        "body"

    ]

};

ProfileRegistry.register(

    "chat.deepseek.com",

    DeepSeekProfile

);

globalThis.DeepSeekProfile = DeepSeekProfile;