<style lang="stylus" scoped>
.under-construction
    text-align center
    font-size 2em
    color tomato
    padding-top 100px
</style>
<template lang="pug">
.under-construction
    div 【开发中】
    div {{$route.path}}
</template>
<script>
export default {
    name: 'under-construction'
}
</script>
