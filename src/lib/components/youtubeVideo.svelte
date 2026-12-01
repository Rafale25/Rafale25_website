<script>
    let {
        videoId,
        title = "Watch video on YouTube",
        aspectRatio = "16 / 9",
    } = $props();

    let playing = $state(false);

    const youtubeUrl = `https://youtu.be/${videoId}`;
    const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
</script>

<div class="youtube-facade">
    {#if playing}
        <iframe
            class="video-embed"
            src={embedUrl}
            {title}
            style:aspect-ratio={aspectRatio}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
        ></iframe>
    {:else}
        <a
            class="thumbnail"
            href={youtubeUrl}
            onclick={(event) => {
                event.preventDefault();
                playing = true;
            }}
            aria-label={`Play ${title}`}
        >
            <img
                src={thumbnailUrl}
                alt={title}
                style:aspect-ratio={aspectRatio}
                loading="lazy"
            />

            <span class="play-button" aria-hidden="true">
                <svg viewBox="0 0 68 48">
                    <path
                        fill="#f00"
                        d="M66.52 7.74a8 8 0 0 0-5.64-5.65C55.9.58 34 .58 34 .58S12.1.58 7.12 2.09a8 8 0 0 0-5.64 5.65C0 12.73 0 24 0 24s0 11.27 1.48 16.26a8 8 0 0 0 5.64 5.65C12.1 47.42 34 47.42 34 47.42s21.9 0 26.88-1.51a8 8 0 0 0 5.64-5.65C68 35.27 68 24 68 24s0-11.27-1.48-16.26Z"
                    />
                    <path fill="#fff" d="m27 34 18-10-18-10z" />
                </svg>
            </span>
        </a>
    {/if}
</div>

<style>
    .youtube-facade {
        position: relative;
        width: 100%;
    }

    .thumbnail {
        display: block;
        position: relative;
        text-decoration: none;
    }

    .thumbnail img,
    .video-embed {
        display: block;
        width: 100%;
        height: auto;
        border: 0;
    }

    .thumbnail img {
        object-fit: cover;
    }

    .play-button {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 68px;
        transform: translate(-50%, -50%);
        transition: transform 0.2s ease;
    }

    .thumbnail:hover .play-button {
        transform: translate(-50%, -50%) scale(1.12);
    }

    .play-button svg {
        display: block;
        width: 100%;
    }

    .watch-link {
        position: absolute;
        bottom: 1rem;
        left: 0;
        padding: 1rem;
        background: #333;
        color: white;
        font-family: Arial, sans-serif;
        text-decoration: none;
    }

    .watch-link strong {
        margin-left: 0.25rem;
    }
</style>
