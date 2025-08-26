<style lang="stylus" scoped>
.left-panel
    position absolute
    left 0
    width 100%
    height calc(100% - 48px)
    .left
        position absolute
        left 0
        background-color #ffffff
        border-right 1px solid #C0CCDA
        overflow-y auto
    .control-bar
        cursor ew-resize
        width 2px
        position absolute
        left 220px
        z-index 2
    .right
        position absolute
        left 220px
        right 0
        background-color #ffffff
        padding 0 16px 16px
        .content
            background-color #ffffff
    & > div
        top 0
        bottom 0
</style>

<template lang="pug">
.left-panel.mg0(:style="{'top': session$.hideMenus ? 0 : '32px','height': session$.hideMenus ? '100%' : 'calc(100% - 32px)'}")
    .left(:style='{"width": left}' ref='left' v-if="showLeft")
        i-scrollbar(ref="scroll")
            slot(name='panel')
    .control-bar(:style='{"left": left}' ref='line')
    .right.flex-v(:style='{"left": left}' ref='right')
        slot(name='title')
        .content.flex-1
            slot(name='content' :tableHeight='tableHeight')
</template>

<script>
import iScrollbar from "comp/common/iScrollbar"
export default {
    name: 'LeftPanel',
    components: { iScrollbar },
    props: {
        width: {
            default: '200px',
            type: String
        },
        showLeft: {
            default: true,
            type: Boolean
        }
    },
    data () {
        return {
            left: null,
            tableHeight: 0
        }
    },

    watch: {
        showLeft (v) {
            this.left = v ? this.width : 0
        }
    },
    mounted () {
        const vm = this
        vm.left = vm.width
        vm.left = vm.showLeft ? vm.width : 0
        this.$nextTick(() => {
            this.bindControl(left => {
                vm.left = left + 'px'
            })
            const tableWrapperElement = this.$el.querySelector('.content').children[0]
            let oH = 0
            for (let index = 0; index < tableWrapperElement.children.length; index++) {
                const element = tableWrapperElement.children[index]
                if (!element.classList.contains('el-table')) {
                    oH += element.clientHeight
                }
            }
            this.tableHeight = tableWrapperElement.parentElement.clientHeight - oH
        })
    },

    methods: {
        bindControl (cb, min = 220, max = 333) {
            const {
                // left,
                line
                // right
            } = this.$refs
            line.onmousedown = (e) => {
                const disX = e.clientX
                const lineLeft = line.offsetLeft
                document.onmousemove = (e) => {
                    let linePosLeft = lineLeft + (e.clientX - disX)
                    // 边框最小最大的位置
                    if (linePosLeft < min) {
                        linePosLeft = min
                    } else if (linePosLeft > max) {
                        linePosLeft = max
                    }
                    cb(linePosLeft)
                    // 避免拖动时选中文本
                    return false
                }
            }
            document.onmouseup = () => {
                document.onmousemove = null
            }
        },
        unbindControl () {
            document.onmouseup = null
        }
    },
    destroy () {
        this.unbindControl()
    }
}
</script>
