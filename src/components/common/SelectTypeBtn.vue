<template lang="pug">
ul.comm_filter_item
    li.comm_filter_item_li(v-for='(item, index) in tabs' v-show="item.show" :key="index" :class="[selectedTab.label === item.label ? 'active' : '', tabs.length===1 ? 'comm_filter_item_li-only' : '']" @click.stop="clickTabType(item,index)") {{item.value}}
</template>
<script>
import { getStorageMenuConfig } from "../../scripts/utils/utils";
export default {
    props: {
        // 可传入选框内容
        tabsProp: {
            type: Array,
            default: () => {
                return [];
            }
        }
    },
    watch: {
        // 监听如果tabs传入情况
        tabsProp: {
            handler: val => {
                if (val.length) {
                    this.tabs = val.filter(item => item.show);
                    this.tabs.lenght && this.clickTabType(this.tabs[0], 0);
                }
            },
            immediate: true
        }
    },
    data() {
        return {
            tabs: [], // 筛选框数据
            selectedTab: {
                // 当前选中
                label: ""
            }
        };
    },
    mounted() {
        !this.tabsProp.length && this.getTabData();
    },
    methods: {
        // 获取tab
        async getTabData() {
            const currTab = await getStorageMenuConfig();
            this.tabs = currTab.filter(item => item.show);
            this.tabs.length && this.clickTabType(this.tabs[0], 0);
        },
        // 点击事件
        clickTabType(item, index) {
            this.selectedTab = item;
            this.$emit("clickTabType", item, index);
        }
    }
};
</script>
<style scoped lang="stylus">
ul.comm_filter_item
    display flex
    justify-content center
    li.comm_filter_item_li
        display block
        width 64px
        height 28px
        line-height 26px
        text-align center
        cursor pointer
        border 1px solid #DCDFE6
        color #303133
        font-size 12px
        &:nth-child(1)
            border-radius 4px 0px 0px 4px
            border-right 0px
        &:nth-child(2)
            border-radius 0px 4px 4px 0px
            border-left 0px
        &.active
            color #ffffff
            background #409EFF
    .comm_filter_item_li-only
        border-radius 4px !important
        border-right 0px
</style>
