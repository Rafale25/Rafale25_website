<script>
    import ImageViewer from '#lib/components/imageViewer.svelte'

    let volume = $state(0.1);
</script>

# Minecraft Wish

[Github](https://github.com/Rafale25/minecraft-clone)

---

This is a *Minecraft* inspired *graphic programming* project focused on rendering techniques using *modern OpenGL*.\
It features multiplayer, 3D chunks, a large view distance, volumetric lighting and lua scripting.

## Technical features

- Multiplayer
- Ambiant occlusion (baked into vertices)
- Multithreaded chunk meshing
- Cascaded shadow mapping
- Vertex packing
- Frustum culling
- Indirect rendering + Vertex pulling
- Reversed Z-buffer (infinite view distance, aka no far-plane)
- Lua scripting
- Volumetrics Lighting (godrays)

---

Some screenshots at different point of time during development.

![](https://vps.rafale25.dev/cdn/MinecraftWish/Showcase/minecraft_01.webp)
![](https://vps.rafale25.dev/cdn/MinecraftWish/Showcase/minecraft_02.webp)
![](https://vps.rafale25.dev/cdn/MinecraftWish/Showcase/minecraft_03.webp)
![](https://vps.rafale25.dev/cdn/MinecraftWish/Showcase/minecraft_04.webp)
![](https://vps.rafale25.dev/cdn/MinecraftWish/Showcase/minecraft_05.webp)
![](https://vps.rafale25.dev/cdn/MinecraftWish/Showcase/minecraft_06.webp)

<video src="https://uwjsmorezfnlutlzzebh.supabase.co/storage/v1/object/public/public_storage/minecraft_clone/mc_badapple.mp4" controls style="border-radius: 8px;" bind:volume preload="metadata"></video>

<ImageViewer images={[
    "https://vps.rafale25.dev/cdn/MinecraftWish/image100.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image101.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image102.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image103.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image106.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image107.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image108.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image109.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image111.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image112.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image113.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image115.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image121.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image126.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image129.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image134.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image137.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image138.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image139.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image140.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image142.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image143.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image144.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image18.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image20.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image25.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image35.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image36.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image37.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image39.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image43.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image50.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image52.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image65.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image66.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image67.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image68.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image69.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image72.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image76.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image77.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image78.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image80.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image81.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image82.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image83.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image84.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image85.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image86.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image87.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image88.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image89.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image90.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image91.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image92.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image93.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image95.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image99.webp"
]}/>


---

*C++* - *OpenGL* - *GLSL*
