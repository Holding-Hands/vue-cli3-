/**
* 基础列表头部组件
* 包括的内容：
* 1. 头部的title，可支持一级或多级标题
* 2. isButton 表示标题后按钮是否显示，一般多用于详情页
* 3. buttonParam 表示标题后按钮的属性
* 4. slot(name='tab') 基础列表的tab切换或其他功能
* 5. slot(name='header-right') 列表头部右边的的操作按钮
*
*/

<style lang="stylus" scoped>
.header
    height 57px
    display flex
    justify-content space-between
    align-items center
    padding-left 8px
    border-bottom 1px solid #DCDFE6
    .left
        justify-content flex-start
    .right
        .el-button + .el-button
            margin-left 8px
</style>

<template lang="pug">
.header
    .left.flex
        .title
            Breadcrumb(:breadcrumb="titleList")
        .button.mgl-8(v-if='isButton')
            el-button(:type='buttonParam.type' :icon='buttonParam.icon' size='mini' @click='go') {{buttonParam.text}}
        .tab.mgl-8
            slot(name='tab')
    .right
        slot(name='header-right')
</template>

<script>
import Breadcrumb from 'comp/form/Breadcrumb'
export default {
    name: 'Header',
    components: {
        Breadcrumb
    },

    props: {
        titleList: {
            type: Array,
            default: () => {
                return ['一级', '二级']
            }
        },
        isButton: {
            type: Boolean,
            default: false
        },

        buttonParam: {
            type: Object,
            default: () => {
                return {
                    text: '返回列表',
                    type: 'plain',
                    icon: 'el-icon-arrow-left'
                }
            }
        }
    },

    methods: {
        go (){
            this.$emit('go')
        }
    }
}
</script>
