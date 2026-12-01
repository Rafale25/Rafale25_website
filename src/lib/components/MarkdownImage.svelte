<script>
    import ImageViewer from '#lib/components/imageViewer.svelte'

    let { src, alt, title } = $props()
</script>

<ImageViewer images={[src]} />
