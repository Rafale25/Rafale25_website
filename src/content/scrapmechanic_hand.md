<script>
    import VideoWrapper from '#lib/components/videoWrapper.svelte'
</script>

# Camera controlled hand - Scrap Mechanic

[Github](https://github.com/Rafale25/Camera-controlled-hand-ScrapMechanic)

---

This project is a mechanic hand built in [Scrap Mechanic](https://store.steampowered.com/app/387990/Scrap_Mechanic/) controlled through a camera with a hand detection software.

The software is built in Python. It uses [OpenCV](https://opencv.org/) to communicate with the camera and [Mediapipe](https://developers.google.com/edge/mediapipe/solutions) to do the hand recognition.
The 3D visualisation is done throught [Moderngl](https://moderngl.readthedocs.io/en/latest/).

To communication the hand data with the game, this steam workshop mod is used:\
[Syringe - Foreign Application I/O Bridge](https://steamcommunity.com/sharedfiles/filedetails/?id=1771470800)

---

![](https://uwjsmorezfnlutlzzebh.supabase.co/storage/v1/object/public/public_storage/sm-hand-detection-thumbnail.png)

<!-- <video src="https://uwjsmorezfnlutlzzebh.supabase.co/storage/v1/object/public/public_storage/Hand_Tracking.mp4" controls style="border-radius: 8px;" bind:volume preload="metadata"></video> -->
<!-- <video src="https://uwjsmorezfnlutlzzebh.supabase.co/storage/v1/object/public/public_storage/ScrapMechanic-hand.mp4" controls style="border-radius: 8px;" bind:volume preload="metadata"></video> -->

<VideoWrapper videoId="pdIvYXba9r8"/>

---

*Python* - *OpenCV* - *Mediapipe* - *ModernGL*
