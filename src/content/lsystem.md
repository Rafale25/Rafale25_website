<script>
    import { CDN_URL } from '$app/env/public';
    import ImageViewer from '#lib/components/imageViewer.svelte'
</script>

# L-system Visualizer

[Github](https://github.com/Rafale25/L-System-Explorer)

---

Learn more about L-System [here](https://en.wikipedia.org/wiki/L-system).

---

<ImageViewer
    images={[
        `${CDN_URL}/lsystem/image00.png`,
        `${CDN_URL}/lsystem/image01.png`,
        `${CDN_URL}/lsystem/image02.png`
    ]}
    aspectRatio="1/1"
/>

---

*Python* - *ModernGL*
