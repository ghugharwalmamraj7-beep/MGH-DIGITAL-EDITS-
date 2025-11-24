
import { FORMSPREE_ENDPOINT } from '../constants';

export const postToFormspree = async <T,>(payload: T): Promise<Response> => {
    return fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
    });
};
