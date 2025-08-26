/**
    组件说明： tabList   用于tab切换的头部布局
    tabList： tab数组
    field： 关键字段 默认 label value
    current： 当前高亮tab
    @change: clickTab  ------ 点击事件
**/
<template lang="pug">
    .control-comp
        span(v-for="(item, index) in tabList" :key="index" :class="['base-button',  {'current-button': item.label == currentTab}]" :value="item.value" @click="clickTab(item.label)") {{item.label}}
</template>
<script type="text/ecmascript-6">
export default {
    name: "TabList",
    props: {
        tabList: {
            type: Array,
            default: function() {
                return []
            }
        },
        field: {
            type: Array,
            default: function() {
                return ['label', 'value']
            }
        },
        current: {
            type: String,
            default: function() {
                return '基础信息'
            }
        }
    },
    data() {
        return {
            currentTab: ''
        }
    },
    watch: {
        current: {
            handler(val) {
                this.currentTab  = val
            },
            immediate: true,
            deep: true,
        }
    },
    created() {
        this.currentTab = this.current
    },
    methods: {
        clickTab(item) {
            this.$emit('clickTab', item)
        }
    }
}
</script>

<style lang="stylus" scoped>
 .control-comp
     margin-top 8px
     display flex
     justify-content center
     &:last-child
        border-radius 0 4px 4px 0
        margin-left -1px
     .base-button
        border 1px solid #DCDFE6
        border-radius 4px
        -webkit-box-shadow none !important
        box-shadow none !important
        width 68px
        height 28px
        line-height 28px
        text-align center
        cursor pointer
        &:last-child
            border-radius 0 4px 4px 0
            margin-left -1px
     .current-button
        color #FFFFFF
        background-color #409EFF
        border-color #409EFF
</style>