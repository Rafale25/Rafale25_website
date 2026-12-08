<script>
    import { CDN_URL } from '$app/env/public';
    import ImageViewer from '#lib/components/imageViewer.svelte'
    import VideoWrapper from '#lib/components/videoWrapper.svelte'
</script>

# Run Hunt Repeat

[Github](https://github.com/Rafale25/Run-Hunt-Repeat)
-
[Itchio](https://rafale25.itch.io/run-hunt-repeat)
-
[LudumDare submission](https://ldjam.com/events/ludum-dare/51/run-hunt-repeat)

---

Game made for the [Ludum Dare 51](https://ldjam.com/events/ludum-dare/51) gamejam in collaboration with [IQuant](https://github.com/IntQuant).\
Theme: "*Every 10 seconds*"


---

### Gameplay

It plays in 2 phases that switches every 10 seconds.
One phase you hunt the enemies, the other they hunt you.

The goal is to survive as long as possible.

---

<ImageViewer images={[
    `${CDN_URL}/runhuntrepeat/image1.png`,
    `${CDN_URL}/runhuntrepeat/image2.png`,
    `${CDN_URL}/runhuntrepeat/image3.png`,
    `${CDN_URL}/runhuntrepeat/image4.png`,
    `${CDN_URL}/runhuntrepeat/image5.png`,
    `${CDN_URL}/runhuntrepeat/image6.png`,
]}/>


<VideoWrapper videoId="4MJfUBbZ75A"/>

---

*Python* - *OpenCV* - *Mediapipe* - *ModernGL*
