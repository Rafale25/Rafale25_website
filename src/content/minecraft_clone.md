<script>
    import { CDN_URL } from '$app/env/public';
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

![]({CDN_URL}/MinecraftWish/showcase/minecraft_01.webp)
![]({CDN_URL}/MinecraftWish/showcase/minecraft_02.webp)
![]({CDN_URL}/MinecraftWish/showcase/minecraft_03.webp)
![]({CDN_URL}/MinecraftWish/showcase/minecraft_04.webp)
![]({CDN_URL}/MinecraftWish/showcase/minecraft_05.webp)
![]({CDN_URL}/MinecraftWish/showcase/minecraft_06.webp)

<video src="{CDN_URL}/MinecraftWish/showcase/mc_badapple.mp4" controls style="border-radius: 8px;" bind:volume preload="metadata"></video>

<ImageViewer images={[
    `${CDN_URL}/MinecraftWish/image018.webp`,
    `${CDN_URL}/MinecraftWish/image020.webp`,
    `${CDN_URL}/MinecraftWish/image025.webp`,
    `${CDN_URL}/MinecraftWish/image035.webp`,
    `${CDN_URL}/MinecraftWish/image036.webp`,
    `${CDN_URL}/MinecraftWish/image037.webp`,
    `${CDN_URL}/MinecraftWish/image039.webp`,
    `${CDN_URL}/MinecraftWish/image043.webp`,
    `${CDN_URL}/MinecraftWish/image050.webp`,
    `${CDN_URL}/MinecraftWish/image052.webp`,
    `${CDN_URL}/MinecraftWish/image065.webp`,
    `${CDN_URL}/MinecraftWish/image066.webp`,
    `${CDN_URL}/MinecraftWish/image067.webp`,
    `${CDN_URL}/MinecraftWish/image068.webp`,
    `${CDN_URL}/MinecraftWish/image069.webp`,
    `${CDN_URL}/MinecraftWish/image072.webp`,
    `${CDN_URL}/MinecraftWish/image076.webp`,
    `${CDN_URL}/MinecraftWish/image077.webp`,
    `${CDN_URL}/MinecraftWish/image078.webp`,
    `${CDN_URL}/MinecraftWish/image080.webp`,
    `${CDN_URL}/MinecraftWish/image081.webp`,
    `${CDN_URL}/MinecraftWish/image082.webp`,
    `${CDN_URL}/MinecraftWish/image083.webp`,
    `${CDN_URL}/MinecraftWish/image084.webp`,
    `${CDN_URL}/MinecraftWish/image085.webp`,
    `${CDN_URL}/MinecraftWish/image086.webp`,
    `${CDN_URL}/MinecraftWish/image087.webp`,
    `${CDN_URL}/MinecraftWish/image088.webp`,
    `${CDN_URL}/MinecraftWish/image089.webp`,
    `${CDN_URL}/MinecraftWish/image090.webp`,
    `${CDN_URL}/MinecraftWish/image091.webp`,
    `${CDN_URL}/MinecraftWish/image092.webp`,
    `${CDN_URL}/MinecraftWish/image093.webp`,
    `${CDN_URL}/MinecraftWish/image095.webp`,
    `${CDN_URL}/MinecraftWish/image099.webp`,
    `${CDN_URL}/MinecraftWish/image100.webp`,
    `${CDN_URL}/MinecraftWish/image101.webp`,
    `${CDN_URL}/MinecraftWish/image102.webp`,
    `${CDN_URL}/MinecraftWish/image103.webp`,
    `${CDN_URL}/MinecraftWish/image106.webp`,
    `${CDN_URL}/MinecraftWish/image107.webp`,
    `${CDN_URL}/MinecraftWish/image108.webp`,
    `${CDN_URL}/MinecraftWish/image109.webp`,
    `${CDN_URL}/MinecraftWish/image111.webp`,
    `${CDN_URL}/MinecraftWish/image112.webp`,
    `${CDN_URL}/MinecraftWish/image113.webp`,
    `${CDN_URL}/MinecraftWish/image115.webp`,
    `${CDN_URL}/MinecraftWish/image121.webp`,
    `${CDN_URL}/MinecraftWish/image126.webp`,
    `${CDN_URL}/MinecraftWish/image129.webp`,
    `${CDN_URL}/MinecraftWish/image134.webp`,
    `${CDN_URL}/MinecraftWish/image137.webp`,
    `${CDN_URL}/MinecraftWish/image138.webp`,
    `${CDN_URL}/MinecraftWish/image139.webp`,
    `${CDN_URL}/MinecraftWish/image140.webp`,
    `${CDN_URL}/MinecraftWish/image142.webp`,
    `${CDN_URL}/MinecraftWish/image143.webp`,
    `${CDN_URL}/MinecraftWish/image144.webp`,
    `${CDN_URL}/MinecraftWish/image146.png`,
    `${CDN_URL}/MinecraftWish/image147.png`,
]}/>


---

*C++* - *OpenGL* - *GLSL*
