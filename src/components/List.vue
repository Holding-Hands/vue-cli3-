/**
    左侧列表导航
    currentItem： 当前高亮item
    list： item列表
**/
<template lang="pug">
    .list
        el-row(v-for="(item, index) in list" :key="index" :class="currentItem.index === index ? 'list-current list-item' : 'list-item'" @click.native="clickItem(item, index)")
            el-col(:span="6")
                img(v-if= "item.imgName" :src="require(`image/factor/${item.imgName}.png`)")
            el-col(:span="18")
                span {{item.label}}
</template> 

<script type="text/ecmascript-6">
    export default {
        name: "List",
        data() {
            return {
                currentIndex: 0
            }
        },
        watch: {
            currentItem: {
                handler(val) {
                    this.currentItem = val
                },
                deep: true
            },
        },
        props: {
            list: {
                type: Array,
                default: ()=> {
                    return []
                }
            },
            currentItem: {
                type: Object,
                default: () => {
                    return {
                        index: 0,
                        item: null
                    }
                }
            }
            
        },
        methods: {
            /**
             * 列表点击事件
             * @param data
             * @param index
             */
            clickItem(data, index) {
                this.$emit('clickType', data, index)
            },
        }
    }
</script>

<style lang="stylus" scoped>
    .list
        color #606266
        padding-top 16px
        width 100%
        .list-item
            height 32px
            cursor pointer
            padding 8px 24px
        .list-current
            background rgba(255, 255, 255, 1);
</style>