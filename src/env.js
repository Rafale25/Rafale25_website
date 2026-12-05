import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    PUBLIC_LIVECHAT_URL: {
        public: true
    }
});
