<style lang="stylus">
.el-breadcrumb__item,.el-breadcrumb__inner,.el-breadcrumb__separator
    font-weight 500 !important
    font-size 16px
    color #303133 !important
</style>

<template lang="pug">
.breadcrumb
    el-breadcrumb(separator='-')
        template(v-for='b in breadcrumb')
            el-breadcrumb-item {{b}}
</template>
<script>
export default {
    name: 'breadcrumb',

    props: {
        breadcrumb: {
            type: Array,
            default: () => {
                return ['一级','二级']
            }
        }
    }
}
</script>
