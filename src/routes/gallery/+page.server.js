import { CDN_URL } from '$app/env/public';

export const load = async () => {
    const url = CDN_URL + '/medias.json'

    const res = await fetch(url)

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    const medias = await res.json()

    return {
        medias
    }
}

// export const load = async () => {
//     const username = ''
//     const pwd = ''

//     var headers = new Headers({
//         'Authorization': `Basic ${btoa(username + ':' + pwd)}`
//     });

//     const res = await fetch('', {headers: headers})

//     if (!res.ok) {
//         throw new Error(`HTTP ${res.status}: ${res.statusText}`);
//     }

//     const data = await res.json()

//     console.log(data)

//     return {
//         // screenshots,
//     }
// }
