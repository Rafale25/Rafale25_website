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
    const isSingleImage = $derived(images.length == 1)

    let i = $state(0)
    let viewer = null
    let imageViewerEnabled = $state(false);

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const scale = useMotionValue(1)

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

{#snippet NavigationArrows()}
{#if !isSingleImage}
    <button onclick={() => increment(-1)} class="absolute left-0 top-1/2 -translate-y-1/2 px-2 py-4 rounded-r-sm bg-gray-500/40 cursor-pointer hover:brightness-150 transition-all duration-50">
        <span>&lt;</span>
    </button>
    <button onclick={() => increment(1)} class="absolute right-0 top-1/2 -translate-y-1/2 px-2 py-4 rounded-l-sm bg-gray-500/40 cursor-pointer hover:brightness-150 transition-all duration-50">
        <span>&gt;</span>
    </button>
{/if}
{/snippet}

<div class="carousel relative z-0 text-white w-full h-auto aspect-[{aspectRatio}]">
    <button class="block m-0 p-0 w-full h-full"
        onclick={enableViewer}
    >
        <img class="w-full h-full m-0 object-cover" alt="" src={images[i]}/>
    </button>

    {@render NavigationArrows()}

    <!-- <button
        title="Fullscreen"
        aria-label="Fullscreen"
        class="absolute cursor-pointer flex right-0 w-8 h-auto self-end {imageViewerEnabled && "hidden"}"
        onclick={() => {imageViewerEnabled = !imageViewerEnabled}}>
        <img class="m-0" alt="fullscreen icon" src="/enlarge.svg"/>
    </button> -->
</div>

<!-- Fullscreen viewer -->
 <LazyMotion features={pinchFeatures}>
    <div
        bind:this={viewer}
        class="fixed z-9999 flex flex-col px-8 py-4 gap-3 left-0 top-0 bottom-0 right-0 justify-center-safe items-center text-white w-screen h-screen bg-black/75
        {!imageViewerEnabled && "hidden"}"
    >
        <button
            title="Quit Fullscreen"
            aria-label="QuitFullscreen"
            class="cursor-pointer self-end min-w-10 min-h-10 bg-gray-500/40 {!imageViewerEnabled && "hidden"} cursor-pointer hover:brightness-150 transition-all duration-50 rounded-sm"
            onclick={disableViewer}>
            &#66327;
        </button>

        <div class="flex w-full my-auto h-full min-h-0 min-w-0">
            <motion.img
                style={{ x, y, scale }}
                src={images[i]}
                alt="Zoomable image"
                class="flex m-0 w-full h-auto object-contain touch-none"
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

            <!-- <img class="m-0 w-full h-full object-contain" alt="" src={images[i]}/> -->
        </div>

        {@render NavigationArrows()}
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
