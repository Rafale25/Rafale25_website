<script>
    import { onMount } from 'svelte';
    import {
        LazyMotion,
        motion,
        useMotionValue,
        animate,
        pinchFeatures
    } from '@humanspeak/svelte-motion';

    let { images, aspectRatio = '16/9' } = $props()
    const isMultipleImages = $derived(images.length > 1)

    // if (!isMultipleImages)
    //     aspectRatio = 'auto'

    let i = $state(0)
    let viewer = null
    let imageViewerEnabled = $state(false);

    let bilinearFiltering = $state(true);

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const scale = useMotionValue(1)

    const maxDelta = 4
    let startX
    let startY
    let isDragging = false


    function resetViewerViewport() {
        x.jump(0)
        y.jump(0)
        scale.jump(1)
        // animate(x, 0, { type: 'spring', stiffness: 300, damping: 30 })
        // animate(y, 0, { type: 'spring', stiffness: 300, damping: 30 })
        // animate(scale, 1, { type: 'spring', stiffness: 300, damping: 30 })
    }

    function resetViewerViewportAnimate() {
        animate(x, 0, {
            type: 'tween',
            duration: 0.1,
            ease: 'easeOut'
        });

        animate(y, 0, {
            type: 'tween',
            duration: 0.1,
            ease: 'easeOut'
        });
    }

    function increment(v) {
        i += v
        if (i < 0)
            i = images.length - 1
        if (i >= images.length)
            i = 0
        resetViewerViewport()
    }

    $effect(() => {
        document.documentElement.dataset.hideScrollbars = String(imageViewerEnabled);
        document.documentElement.dataset.disableScrolling = String(imageViewerEnabled);
    });

    onMount(() => {
        function handleWheel(e) {
            e.preventDefault();

            // const inc = Math.sign(e.deltaY)
            // increment(inc)
        }

        viewer.addEventListener('wheel', handleWheel, {
            passive: false
        })

        return () => {
            viewer?.removeEventListener('wheel', handleWheel);
        };
    })

    function enableViewer(e) {
        e.currentTarget.blur()
        imageViewerEnabled = true
    }

    function disableViewer(e) {
        imageViewerEnabled = false
        resetViewerViewport()
    }

    function onKeyDown(e) {
        if (e.repeat) return;

        if (e.key == 'Escape' && imageViewerEnabled) {
            e.preventDefault()
            e.stopPropagation()
            disableViewer()
        }
    }

</script>

<svelte:window onkeydown={onKeyDown} />

<div class="carousel relative z-0 text-white w-full h-auto"
    style:aspect-ratio={aspectRatio}
>
    <button class="block m-0 p-0 w-full h-full"
        onclick={enableViewer}
    >
        <img class="w-full h-full m-0 object-cover" alt="" src={images[i]}/>
    </button>

    {#if isMultipleImages}
        <button onclick={() => increment(-1)} class="absolute left-0 top-1/2 -translate-y-1/2 px-2 py-4 rounded-r-sm bg-gray-500/40 cursor-pointer hover:brightness-150 transition-all duration-50">
            <span>&lt;</span>
        </button>
        <button onclick={() => increment(1)} class="absolute right-0 top-1/2 -translate-y-1/2 px-2 py-4 rounded-l-sm bg-gray-500/40 cursor-pointer hover:brightness-150 transition-all duration-50">
            <span>&gt;</span>
        </button>

        {#if isMultipleImages}
        <div class="absolute items-center justify-center right-0 bottom-0 self-center px-3 m-1 bg-black/50 rounded-md">
            <span class="text-white">{i + 1} / {images.length}</span>
        </div>
        {/if}
    {/if}
</div>

<!-- Fullscreen viewer -->
 <LazyMotion features={pinchFeatures}>
    <div
        bind:this={viewer}
        class="fixed z-9000 inset-0 w-full h-dvh bg-black/75
        {!imageViewerEnabled && "hidden"}"
    >
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div isQuitButton class="flex flex-col gap-4 w-full h-full py-4"
            onclick={ (e) => {
                if (e.target.hasAttribute('isQuitButton'))
                    disableViewer()
            }}
        >
            <div class="flex flex-row self-end w-fit gap-4 mx-4">
                <button
                    title="Quit Fullscreen"
                    aria-label="QuitFullscreen"
                    onclick={() => bilinearFiltering = !bilinearFiltering}
                    class="px-2 min-w-10 min-h-10 bg-gray-500/40 {!imageViewerEnabled && "hidden"} cursor-pointer hover:brightness-150 transition-all duration-50 rounded-sm">
                    {bilinearFiltering ? 'smooth' : 'pixelated'}
                </button>
                <button
                    title="Quit Fullscreen"
                    aria-label="QuitFullscreen"
                    onclick={disableViewer}
                    class="min-w-10 min-h-10 bg-gray-500/40 {!imageViewerEnabled && "hidden"} cursor-pointer hover:brightness-150 transition-all duration-50 rounded-sm">
                    &#66327;
                </button>
            </div>

            <div isQuitButton class="flex min-h-0 min-w-0 flex-row items-center w-full h-full">

                {#if isMultipleImages}
                    <button onclick={() => increment(-1)} class="hidden sm:flex w-fit h-fit p-4 rounded-sm bg-gray-500/40 cursor-pointer hover:brightness-150 transition-all duration-50">
                        <span>&lt;</span>
                    </button>
                {/if}

                <div class="relative flex w-full h-full sm:m-2 min-h-0 min-w-0 overflow-hidden"
                    onclick={(e) => {
                        if (isDragging) {
                            isDragging = false
                            return
                        }

                        // Ignore clicks when zoomed
                        if (scale.get() > 1.001) return;

                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;

                        if (x < rect.width / 2)
                            increment(-1);
                        else
                            increment(1);
                    }}

                    onmousedown={e => {
                        startX = e.pageX;
                        startY = e.pageY;
                        isDragging = false
                    }}
                    onmousemove={e => {
                        const diffX = Math.abs(e.pageX - startX);
                        const diffY = Math.abs(e.pageY - startY);

                        if (diffX < maxDelta && diffY < maxDelta) {
                            isDragging = true
                        }

                    }}
                >
                    <motion.img
                        style={{ x, y, scale, imageRendering: bilinearFiltering ? 'auto' : 'pixelated' }}
                        src={images[i]}
                        alt="Zoomable image"
                        class="block m-0 w-full h-full min-h-0 min-w-0 object-contain touch-none"
                        drag
                        dragMomentum={false}
                        onDragEnd={() => {
                            if (scale.get() <= 1.001)
                                resetViewerViewportAnimate()
                        }}
                        pinch={{
                            scale: { min: 1, max: 50 },
                            rotate: false,
                            pan: true,
                            elastic: 0,

                            onMove: () => {
                                if (scale.get() <= 1.001)
                                    resetViewerViewportAnimate()
                            }
                        }}
                    />
                </div>

                {#if isMultipleImages}
                    <button onclick={() => increment(1)} class="hidden sm:flex w-fit h-fit p-4 rounded-sm bg-gray-500/40 cursor-pointer hover:brightness-150 transition-all duration-50">
                        <span>&gt;</span>
                    </button>
                {/if}
            </div>

            {#if isMultipleImages}
                <div class="flex items-center justify-center self-center px-4 bg-white/10 rounded-md">
                    <span class="text-gray-200">{i + 1} / {images.length}</span>
                </div>
            {/if}
        </div>

    </div>
</LazyMotion>

<style>
    :global(html[data-hide-scrollbars="true"] *::-webkit-scrollbar) {
        width: 0 !important;
    }

    :global(html[data-disable-scrolling="true"] body) {
        overflow: hidden;
    }
</style>
