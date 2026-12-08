<script>
    import { CDN_URL } from '$app/env/public';
    import ImageViewer from '#lib/components/imageViewer.svelte'
</script>

# Pathtracer

### -> *[Try here](/pathtracer)*

---

Pathtracer made in WebGPU.

---

![]({CDN_URL}/pathtracer/pathtraced_raymarching_4.webp)
![]({CDN_URL}/pathtracer/raytracing2.png)
![]({CDN_URL}/pathtracer/raytracing1.png)
![]({CDN_URL}/pathtracer/pathtracer_raymarcher_balls_smooth_union.png)
![]({CDN_URL}/pathtracer/pathtraced_raymarching_3.png)

<ImageViewer
    images={[
        `${CDN_URL}/pathtracer/pathtraced_raymarching_0.png`,
        `${CDN_URL}/pathtracer/pathtraced_raymarching_1.png`,
        `${CDN_URL}/pathtracer/pathtraced_raymarching_2.png`,
        `${CDN_URL}/pathtracer/pathtraced_raymarching_wip.png`,
        `${CDN_URL}/pathtracer/image7.png`,
        `${CDN_URL}/pathtracer/image8.png`,
    ]}
/>

<video src="{CDN_URL}/pathtracer/fractal.mp4" controls style="border-radius: 8px;" preload="metadata"></video>

---

*JS* - *WebGPU* - *WGSL*
