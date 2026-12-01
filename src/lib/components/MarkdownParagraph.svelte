<script>
    let { children } = $props();
</script>

<div class="md-paragraph">
    {@render children()}
</div>

<style>
    .md-paragraph {
        display: block;
        margin-block-start: 1em;
        margin-block-end: 1em;
    }
</style>
