import {defineProxyService} from '@webext-core/proxy-service';
import type {SearchProvider, State} from "../types.js";
import {Status} from "../config.js";

class ConnectionService {
    async  checkApiStatus(url: string, apiKey: string | null, provider: SearchProvider) {
        const options = {
            method: 'GET',
            headers: {
                ...(apiKey ? {Authorization: "Bearer " + apiKey} : {})
            },
        };

        let statusText = '';
        let status: State;
        let text = ' ';

        try {
            if (provider === 'silverbullet-rest') {
                const resp = await fetch(url + "/.ping", options);
                const data = await resp.text();
                if (resp.ok && data.trim() === 'OK') {
                    statusText = "✅ Successfully connected to SilverBullet REST API";
                    status = Status.search;
                } else if (resp.status === 401 || resp.status === 403) {
                    statusText = '🔑 Could reach SilverBullet - API token is not valid. Please check the SilverBullet API token.';
                    text = '🔑';
                    status = Status.noauth;
                } else {
                    statusText = '❗ Could not reach SilverBullet REST API - Make sure SilverBullet is running and check your protocol and port settings.';
                    status = Status.error;
                }
            } else {
                statusText = '💡 Select a Search Provider';
                status = Status.error;
                text = '❓';
            }
        } catch (e: any) {

            text = ' ';
            status = Status.offline;

            statusText = '❗ Could not reach SilverBullet REST API - Make sure SilverBullet is running and check your protocol and port settings!';
        }

        return {
            status, statusText, text, provider
        };
    }
}

export const [registerConnectionService, getConnectionService] = defineProxyService(
    'ConnectionService',
    () => new ConnectionService(),
);