/**
页面头部
isShowTool： 是否需要添加 删除工具 默认true
title：标题名称（必须）
isCustomTool: true
customEvent:function :自定义按钮事件
customConfig: Object: {desc: '保存'，type： 参照elementUI中button}
**/
<template lang="pug">
    .header.flex
        .flex
            el-breadcrumb(class="crumbs")
                el-breadcrumb-item {{title}}
        // 右侧的按钮
        div(v-if="isShowTool")
            el-button(size="mini" type="success"  @click="editRow()") 新增
            el-button(v-if="isDelete" size="mini" type="danger" @click="deleteRow()") 删除所选
        div(v-if="isCustomTool")
            el-button(size="mini" :type="customConfig.type"  @click="customEvent") {{customConfig.desc}}
</template>

<script type="text/ecmascript-6">
export default {
    name: "TableHeader",
    props: {
        title: {
            type: String,
            default: function () {
                return ''
            }
        },
        isShowTool: {
            type: Boolean,
            default: () => {
                return true
            }
        },
        isDelete: {
            type: Boolean,
            default: () => {
                return true
            }
        },
        isCustomTool: {
            type: Boolean,
            default: () => {
                return false
            }
        },
        customConfig: {
            type: Object,
            default: () => {
                return {
                    desc: '保存',
                    type: 'success'
                }
            }
        }
    },
    methods: {
        /**
             * 新增数据
             */
        editRow() {
            this.$emit('editRow')
        },
        /**
             * 删除所选数据
             */
        deleteRow() {
            this.$emit('deleteRow')
        },
        /**
             * 自定义按钮事件
             */
        customEvent() {
            this.$emit('customEvent')
        }
    }
}
</script>

<style lang="stylus" scoped>
    .header
        padding 0 0 0 8px
</style>