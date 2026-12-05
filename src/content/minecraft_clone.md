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
    "https://vps.rafale25.dev/cdn/MinecraftWish/image018.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image020.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image025.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image035.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image036.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image037.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image039.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image043.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image050.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image052.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image065.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image066.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image067.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image068.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image069.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image072.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image076.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image077.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image078.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image080.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image081.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image082.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image083.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image084.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image085.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image086.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image087.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image088.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image089.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image090.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image091.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image092.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image093.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image095.webp",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image099.webp",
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
    "https://vps.rafale25.dev/cdn/MinecraftWish/image146.png",
    "https://vps.rafale25.dev/cdn/MinecraftWish/image147.png",
]}/>


---

*C++* - *OpenGL* - *GLSL*
