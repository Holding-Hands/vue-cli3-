<template lang="pug">
    .blue-year-range(ref="year-range")
        .year-range-editor
            el-input(:value="startYear" @focus="rangeFocus = true" @blur="rangeFocus = false")
            span(class="year-range-separator") -
            el-input(:value="endYear" @focus="rangeFocus = true" @blur="rangeFocus = false")
            i(class="el-icon-date")
        transition(name="popperFade")
            .year-range-popper(v-show="show"  @mousemove="popperFocus = true" ref="year-popper" :style="popperStyle")
                .pre-year-container
                    .container-head
                        i(class="el-icon-d-arrow-left" @click="handleYear(-1,0)")
                        .pre-year-range
                            span {{preYearPre}}年
                            span -
                            span {{preYearPre+9}}年
                        i(class="el-icon-d-arrow-right" @click="handleYear(1,0)")
                    .container-body
                        .year-item(v-for="count in 10" :class="{'active':parseInt(startYear) === (preYearPre+count - 1),'disabled':preYearPre+count -4 >= startYear}" @click="chooseYear(preYearPre+count-1,0)") {{preYearPre+count-1}}
                .next-year-container
                    .container-head
                        i(class="el-icon-d-arrow-left" @click="handleYear(-1,1)")
                        .pre-year-range
                            span {{nextYearPre}}年
                            span -
                            span {{nextYearPre+9}}年
                        i(class="el-icon-d-arrow-right" @click="handleYear(1,1)")
                    .container-body
                        .year-item(v-for="count in 10" :class="{'active':parseInt(endYear) === (nextYearPre+count- 1),'disabled':(nextYearPre+count-6) >= startYear}" @click="chooseYear(nextYearPre+count-1,1)") {{nextYearPre+count-1}}
</template>

<script>
import { offsetTop, offsetLeft } from 'script/utils/utils'
export default {
    name: "YearRange",
    props: {
        value: Array,
        timeType: String
    },
    data (){
        return {
            startYear: '', // 开始年
            endYear: '', // 结束年
            rangeFocus: false, // input获得焦点
            popperFocus: false, // 选择年
            preYearPre: '', // 开始年开始
            nextYearPre: '', // 结束年结束
            curYear: moment().year(), // 当前年
            popperStyle: {
                left: 0
            },
            updateCount: 0
        }
    },
    computed: {
        show (){
            if (!this.rangeFocus && !this.popperFocus && this.updateCount > 1){
                this.updateTime()
            }
            this.updateCount = this.updateCount + 1
            return this.rangeFocus || this.popperFocus
        }
    },
    watch: {
        value (){
            if (this.value && this.value.length > 1) {
                this.startYear = moment(this.value[0]).year()
                this.endYear = moment(this.value[1]).year()
            }
        },
        startYear (){
            if (parseInt(this.startYear) >= 100){
                const startStr = this.startYear + ""
                const startNum = parseInt(startStr.substring(startStr.length - 1))
                this.preYearPre = parseInt(startStr) - startNum
            }
        },
        endYear (){
            if (parseInt(this.endYear) >= 100) {
                const endStr = this.endYear + ""
                const endNum = parseInt(endStr.substring(endStr.length - 1))
                this.nextYearPre = parseInt(endStr) - endNum
            }
        }
    },
    mounted (){
        if (this.value && this.value.length > 1){
            this.startYear = moment(this.value[0]).year()
            this.endYear = moment(this.value[1]).year()
        } else {
            const curYearPre = moment().year() + ""
            const lastNum = curYearPre.substring(curYearPre.length - 1)
            this.nextYearPre = moment().year() - parseInt(lastNum)
            this.preYearPre = this.nextYearPre - 10
        }
        const _this = this
        document.addEventListener('click', function (e) {
            const evt = e || window.event
            let elem = evt.toElement || evt.relatedTarget
            while (elem) { // 循环判断至跟节点，防止点击的是div子元素
                if (elem === _this.$refs["year-popper"]) {
                    return
                }
                elem = elem.parentNode
            }
            _this.popperFocus = false
        })
        this.$nextTick(() => {
            this.initSize()
        })
    },
    methods: {
        initSize (){
            const box = this.$refs["year-range"]
            const screenHeight = document.documentElement.clientHeight
            const screenWidth = document.documentElement.clientWidth
            const boxTop = offsetTop(box)
            const boxLeft = offsetLeft(box)
            if (screenHeight - boxTop - 28 > 290){
                this.popperStyle.top = "30px"
            } else {
                this.popperStyle.bottom = "30px"
            }
            if (boxLeft < (647 - 216) / 2){
                this.popperStyle.left = 0
            } else if ((screenWidth - 220 - boxLeft) < (647 - 216) / 2){
                this.popperStyle.left = -(644 + boxLeft - screenWidth + 2 + 100) + "px"
            } else {
                this.popperStyle.left = -(647 - 216) / 2 + 100 + "px"
            }
        },
        updateTime (){
            const inputVal = []
            if (this.startYear !== ''){
                inputVal.push(moment(this.startYear + "-01-01").toDate())
            }
            if (this.endYear !== ''){
                inputVal.push(moment(this.endYear + "-12-31").toDate())
            }
            this.$emit('input', inputVal)
        },
        handleYear (num, type){ // 年翻页
            if (type === 0){
                this.preYearPre = this.preYearPre + 10 * num
            } else if (type === 1){
                this.nextYearPre = this.nextYearPre + 10 * num
            }
        },
        chooseYear (year, type){ // 选择年
            if (type === 0){
                if (this.endYear && this.endYear < year){
                    this.startYear = this.endYear
                    this.endYear = year
                } else {
                    this.startYear = year
                }
            } else if (type === 1){
                if (year > this.startYear + 4) {
                    return false
                }
                if (this.startYear && this.startYear > year){
                    this.endYear = this.startYear
                    this.startYear = year
                } else {
                    this.endYear = year
                }
                this.rangeFocus = false
                this.popperFocus = false
            }
        }
    }
}
</script>

<style lang="stylus" scoped>
    .siteSearch-enter,.popperFade-leave-to
        opacity 0
    .popperFade-enter-to,.popperFade-leave
        opacity 1
    .popperFade-enter-active,.popperFade-leave-active
        transition all 0.3s
    .blue-year-range
        height 28px
        border 1px solid #DCDFE6
        width 216px
        border-radius 4px
        padding 4px 12px
        position relative
        padding-right 8px
        .year-range-editor
            font-size 12px
            width 100%
            height 100%
            display flex
            align-items center
            flex-wrap nowrap
            .el-input
                >>>.el-input__inner
                    height 20px
                    line-height 20px
                    background-color transparent
                    border 0
                    padding 0
                    text-align center
            span.year-range-separator
                width 14px
                line-height 20px
            i.el-icon-date
                float right
                font-size 14px
                color #c0c4cc
        .year-range-popper
            position absolute
            color #606266
            border 1px solid #e4e7ed
            box-shadow 0 2px 12px 0 rgba(0,0,0,.1)
            background #fff
            border-radius 4px
            line-height 30px
            margin 5px 0
            white-space nowrap
            z-index 99999 !important
            .pre-year-container
                border-right 1px solid #e4e7ed
            .pre-year-container
            .next-year-container
                display inline-block
                .container-head
                    padding-bottom 12px
                    border-bottom 1px solid #ebeef5
                    margin 12px
                    margin-bottom 0
                    text-align center
                    display flex
                    align-items center
                    justify-content space-between
                    i
                        cursor pointer
                        padding 6px
                    span
                        font-size 16px
                        padding 0 5px
                        color #606266
                .container-body
                    width 292px
                    margin 15px
                    margin-top 0
                    display flex
                    align-items center
                    flex-wrap wrap
                    .year-item
                        width 25%
                        text-align center
                        padding 20px 3px
                        cursor pointer
                        &.disabled
                            color #c0c4cc
                            cursor not-allowed
                        &.active
                            color #409eff
</style>
