<script>
    import { onMount } from "svelte";

    let { videoId } = $props();

    let playing = $state(false);

    const youtubeUrl = `https://youtu.be/${videoId}`;
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;

    let title = $state("")
    let thumbnailUrl = $state("")
    let authorName = $state("")

    onMount(async () => {
        const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

        const endpoint = new URL("https://www.youtube.com/oembed");
        endpoint.searchParams.set("url", videoUrl);
        endpoint.searchParams.set("format", "json");

        const res = await fetch(endpoint);

        if (!res.ok) {
            throw new Error(`HTTP error: ${res.status}`);
        }

        const data = await res.json();

        title = data.title
        thumbnailUrl = data.thumbnail_url
        authorName = data.author_name
        console.log(data);
    });
</script>

<div class="relative w-full">
    {#if playing}
        <iframe
            class="block w-full h-auto border-0 aspect-video"
            src={embedUrl}
            {title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
        ></iframe>
    {:else}
        <a
            class="block relative"
            href={youtubeUrl}
            onclick={(event) => {
                event.preventDefault();
                playing = true;
            }}
            aria-label={`Play ${title}`}
        >
            <img
                class="w-full object-cover aspect-video"
                src={thumbnailUrl}
                alt={title}
                loading="lazy"
            />

            <span
                class="absolute top-1/2 left-1/2 w-30 -translate-1/2"
                aria-hidden="true"
            >
                <svg viewBox="0 0 68 48">
                    <path
                        fill="#f00"
                        d="M66.52 7.74a8 8 0 0 0-5.64-5.65C55.9.58 34 .58 34 .58S12.1.58 7.12 2.09a8 8 0 0 0-5.64 5.65C0 12.73 0 24 0 24s0 11.27 1.48 16.26a8 8 0 0 0 5.64 5.65C12.1 47.42 34 47.42 34 47.42s21.9 0 26.88-1.51a8 8 0 0 0 5.64-5.65C68 35.27 68 24 68 24s0-11.27-1.48-16.26Z"
                    />
                    <path fill="#fff" d="m27 34 18-10-18-10z" />
                </svg>
            </span>
        </a>

        <a
            class="watch-link absolute flex flex-col left-0 top-0 m-2 px-3 py-1 bg-black/40 rounded-md no-underline font-sans text-white"
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
        >
            <span class="text-2xl font-bold">{title}</span>
            <span class="text-sm">{authorName}</span>
        </a>
    {/if}
</div>

<style>
</style>
