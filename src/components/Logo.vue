<template>
    <div class="logoSvg">
    
    </div>
</template>

<script type="text/ecmascript-6">
    export default {
        name: "Logo"
    };
</script>

<style lang="stylus" rel="stylesheet/stylus" scoped>
    .logoSvg
        display inline-block
        width 24px !important
        height 24px !important
        vertical-align top
        margin-right 8px
        /* cursor auto !important */
        .svg-hover
            &:hover
                fill #8EF0FF
</style>