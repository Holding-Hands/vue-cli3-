<style lang="stylus" scoped>
.root-scrollbar
    position relative
    height 100%
    min-width 100%
</style>

<template lang="pug" scoped>
.root-scrollbar(ref="scrollbar")
    slot
</template>

<script>
import PerfectScrollbar from 'perfect-scrollbar'

export default {
    name: 'IScrollbar',
    components: {
    },
    data () {
        return {

        }
    },
    created () {
        this.ps = undefined
    },
    mounted () {
        this.$nextTick(() => {
            this.ps = new PerfectScrollbar(this.$refs.scrollbar, {
                wheelSpeed: 2,
                minScrollbarLength: 20
            })
        })
    },
    methods: {
        // 滚动条滚到顶端
        gotoTop () {
            this.$refs.scrollbar.scrollTop = 0
        }
    }
}
</script>
