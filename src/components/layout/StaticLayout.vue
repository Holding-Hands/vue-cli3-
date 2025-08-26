
<template lang="pug">
    el-container(class="side-layout mg0")
        el-aside(width="182px" class="aside-left")
            el-scrollbar(style="height:100%;" class="fpi-scroll")
                slot(name="fpi-left")
        el-main(style="padding: 0")
            el-scrollbar(style="height:100%;" class="fpi-scroll")
                slot(name="fpi-right")
    
</template>

<script type="text/ecmascript-6">
export default {
    name: "StaticLayout"
}
</script>

<style lang="stylus" scoped>
    .side-layout
        height 100%
        .aside-left
            background rgba(242, 246, 252, 1);
</style>