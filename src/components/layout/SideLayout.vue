/** sideClassName: 页面有多个可拖动面板时需要传递不同的className **/
<template>
    <div class="side-layout mg0" :style="styleLayout">
        <el-row class="side-layout-row" @mousemove.native="moveFold" @mouseup.native="stop">
            <el-col
                :span="4"
                :class="forbidMove ? 'fpi-left forbidmove-left' : 'fpi-left'"
                :style="styleLeft"
            >
                <ul v-if="showTag" class="ui-category l-tab-new-ul">
                    <li
                        v-for="(item, index) in tagsArray"
                        :key="item.value"
                        class="li-item"
                        :class="{ selected: index === checkedIndex }"
                        @click="tagTreeType(item, index)"
                    >
                        <a class="">{{ item.label }}</a>
                        <i :class="item.icon" />
                    </li>
                </ul>
                <div class="tree-div" :style="styleTagsTree">
                    <el-scrollbar style="height: 100%" class="fpi-scroll">
                        <slot name="fpi-left" />
                    </el-scrollbar>
                </div>
            </el-col>
            <div :style="style" :class="className" @mousedown="start">
                <span v-if="!forbidMove" @click="sidewestBut" />
            </div>
            <el-col
                :span="20"
                class=""
                :class="forbidMove ? 'fpi-right forbidmove-right' : 'fpi-right'"
                :style="styleRight"
            >
                <el-scrollbar style="height: 100%" class="fpi-scroll">
                    <slot name="fpi-right" />
                </el-scrollbar>
            </el-col>
        </el-row>
    </div>
</template>

<script type="text/ecmascript-6">
export default {
    name: "SideLayout",
    props: {
        sideClassName: {
            type: String,
            default: () => {
                return 'sidewest-fold'
            }
        },
        forbidMove: {
            type: Boolean,
            default: () => {
                return false
            }
        },
        showTag: {
            type: Boolean,
            default: false
        },
        tagsArray: {
            type: Array,
            default: function () {
                return [
                    // {
                    //   label: "区域",
                    //   value: "area",
                    //   icon: "icon-analysis"
                    // },
                    // {
                    //   label: "流域",
                    //   value: "valley",
                    //   icon: "icon-platform"
                    // }
                ]
            }
        },
        tagCur: {
            type: Number,
            default: 0
        }
    },
    data () {
        return {
            isSideClassName: true,
            checkedIndex: this.tagCur,
            // 能否拖拽
            canDrag: false,
            x0: 0,
            x1: 0,
            style: null,
            styleLeft: {},
            styleRight: null,
            styleLayout: null,
            styleTagsTree: null,
            isHidden: false
        }
    },
    computed: {
        className () {
            const isHidden = this.isHidden
            const sideClassName = this.sideClassName
            if (!this.forbidMove) {
                return `${isHidden ? 'isHidden' + ' ' + sideClassName : sideClassName}`
            } else {
                return `${isHidden ? 'isHidden' + ' ' + sideClassName + ' ' + 'forbid-left' : sideClassName + ' ' + 'forbid-left'}`
            }
        }
    },
    mounted () {
        if (this.showTag) {
            this.styleTagsTree = "margin-left: 46px;width: 130px;"
        }
    },
    methods: {
        start (e) {
            if (this.forbidMove) {
                return
            }
            // 鼠标左键点击
            if (e.button === 0 && !this.isHidden) {
                this.canDrag = true
                // 记录鼠标指针位置
                this.x0 = e.clientX
            }
        },
        stop (e) {
            if (this.forbidMove) {
                return
            }
            this.canDrag = false
        },
        // 鼠标移动
        moveFold (e) {
            if (this.forbidMove) {
                return
            }
            if (this.canDrag) {
                this.x1 = e.clientX
                const x = this.x1 - this.x0
                const fold = document.querySelector(`.${this.sideClassName}`)
                if (fold.offsetLeft >= 150 || x > 0) {
                    this.style = "left:" + (fold.offsetLeft + x) + "px"
                    this.styleLeft = "width:" + (fold.offsetLeft + x + 10) + "px"
                    // -32减padding
                    this.styleRight = "width:" + (window.innerWidth - (fold.offsetLeft + 10 + x) - 32 - 49) + "px"
                    if (this.showTag) {
                        this.styleTagsTree =
              "margin-left: 46px;width:" + (fold.offsetLeft + x - 36) + "px"
                    }
                    this.x0 = this.x1
                }
            }
        },
        sidewestBut () {
            if (this.forbidMove) {
                return
            }
            if (!this.isHidden) {
                this.isHidden = true
                this.canDrag = false
                this.style = "left:0"
                this.styleLeft = "display:none;"
                this.styleRight = "width:" + (window.innerWidth - 64) + "px"
            } else {
                this.isHidden = false
                this.canDrag = false
                this.style = "left:166px"
                this.styleLeft = "width:176px;"
                this.styleRight = null// "width:" + (window.innerWidth - 264-20) + "px";
                if (this.showTag) {
                    this.styleTagsTree = "margin-left: 46px;width: 130px;"
                }
            }
        },
        tagTreeType (item, index) {
            this.checkedIndex = index
            this.$emit("tagTreeType", item, index)
        }
    }
}
</script>

<style lang="stylus" rel="stylesheet/stylus" scoped>
.side-layout
    height calc(100% - 44px)

    .side-layout-row
        height 100%
        .forbidmove-left
            width 200px !important
            height 100%
        .fpi-left
            width 176px
            height 100%
            border 1px solid #DCDFE6
            border-radius 4px
            box-sizing border-box

            .tree-div
                height 100%
                overflow auto
                overflow-x hidden

            .ui-category
                float left
                width 46px
                font-size 12px
                background-color #f4f4f4
                height 100%
                border-right 1px solid #d7d7d7

                &.l-tab-new-ul
                    .li-item
                        position relative

                        a
                            padding 24px 0 16px 0
                            text-decoration none
                            text-align center
                            display block
                            color #212121
                            zoom 1
                            cursor pointer
                            border-bottom 1px solid #e1e1e1

                            &:hover
                                background #eeeeee

                        i
                            position absolute
                            top 8px
                            left 14px
                            font-size 16px
                            color #212121

                        &.selected
                            background-color #ffffff
                            box-shadow 0 -1px 0 1px #fff

                            a, i
                                color #409EFF
        .forbid-left
            display none
            position absolute
            left 96px !important
            height 100%
            width 10px
            border-right 1px solid #bdbdbd
            cursor w-resize
            box-sizing border-box
            z-index 99
            user-select none
        .sidewest-fold, .sidewest-fold1, sidewest-fold2
            position absolute
            left 166px
            height 100%
            width 10px
            // border-right 1px solid #bdbdbd
            cursor w-resize
            box-sizing border-box
            z-index 99
            user-select none

            &:hover
                border-color #87c6f9

            span
                display inline-block
                position absolute
                height 88px
                width 100%
                top 50%
                margin-top -44px
                transform rotate(0deg)
                cursor pointer
                background url('./arrow1.svg') no-repeat center center

                &:hover
                    background #eef7fe url('./arrow2.svg') no-repeat center center

            &.hidden1
                border 0

                span
                    transform rotate(180deg)
                    height 100%
                    top 0
                    margin-top 0

        .fpi-right
            width calc(100% - 176px)
            height 100%
            overflow auto
        .forbidmove-right
            width calc(100% - 216px) !important
            height 100%
            overflow auto
/****************************
*       滚动条样式          *
* **************************/
.scrollTree
  height 100%
.fpi-scroll .el-scrollbar__wrap
  overflow-x hidden
</style>
