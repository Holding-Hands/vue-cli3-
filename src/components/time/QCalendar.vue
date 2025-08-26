v   <style lang="stylus" scoped>
    .root
        position relative
        width 216px
        height 28px
        .el-input
            >>>.el-input__inner
                height 28px
                line-height 28px
                border 1px solid #DCDFE6
                border-radius 4px
                font-size 12px
                padding 0 8px
        .container
            position absolute
            z-index 999
            background-color #ffffff
            margin 5px 0
            border 1px solid #d1dbe5
            border-radius 2px
            color #48576a
            white-space nowrap
            user-select none
            >div
                display inline-block
            .pre-container
                border-right 1px solid #d1dbe5
            .header
                margin 12px
                text-align center
                line-height 20px
                color #48576a
                i
                    width 24px
                    height 22px
                    line-height 22px
                    text-align center
                    margin 0 4px
                    vertical-align middle
                    cursor pointer
                    font-size 8px
                    &:hover
                        background-color #eeeeee
                .time
                    vertical-align middle
                    width 70px
                    margin 0 40px
                    display inline-block
                    font-size 14px
                    position relative
                    text-align left
            table
                margin 15px
                width 218px
                height 200px
                color #48576a
                tbody
                    tr
                        width 224px
                        height 72px
                        td
                            padding 20px 3px
                            cursor pointer
                            .cell
                                text-align center
                                height 32px
                                line-height 32px
                                color #48576a
                                &:hover
                                    background-color #e4e8f1
                                &.active
                                    background-color #20a0ff!important
                                    color #fff
                                &.disabled
                                    background-color #f4f4f4!important
                                    color #ccc
                                    cursor not-allowed

</style>

<template lang="pug">
    .root(ref="q-calendar")
        el-input(:value="showQuater" suffix-icon="el-icon-date" @focus="inputBlur = true" @blur="inputBlur = false" size="small")
        .container(v-show="show"  @mousemove="calendarBlur = true" ref="q-calendar-popper" :style="popperStyle")
            .pre-container
                .header
                    i(class="el-icon-d-arrow-left" @click="handleYear(-1,0)")
                    .time
                        span {{moment(currentPreTime).format('YYYY')}} 年
                    i(class="el-icon-d-arrow-right"  @click="handleYear(1,0)")
                table
                    tbody
                        tr
                            td
                                .cell(:class="{disabled: moment(currentPreTime).startOf('year') > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[0]) >= moment(currentPreTime).startOf('year') && moment(selectTime[0]) < moment(currentPreTime).startOf('year').quarter(2) }" @click="adjustment(1,0)") 第一季度
                            td
                                .cell(:class="{disabled: moment(currentPreTime).startOf('year').quarter(1) > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[0]) >= moment(currentPreTime).startOf('year').quarter(2) && moment(selectTime[0]) < moment(currentPreTime).startOf('year').quarter(3) }" @click="adjustment(2,0)") 第二季度
                        tr
                            td
                                .cell(:class="{disabled: moment(currentPreTime).startOf('year').quarter(1) > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[0]) >= moment(currentPreTime).startOf('year').quarter(3) && moment(selectTime[0]) < moment(currentPreTime).startOf('year').quarter(4) }" @click="adjustment(3,0)") 第三季度
                            td
                                .cell(:class="{disabled: moment(currentPreTime).startOf('year').quarter(1) > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[0]) >= moment(currentPreTime).startOf('year').quarter(4) && moment(selectTime[0]) < moment(currentPreTime).startOf('year').add(1,'y').subtract(1,'ms') }" @click="adjustment(4,0)") 第四季度
            .next-container
                .header
                    i(class="el-icon-d-arrow-left" @click="handleYear(-1,1)")
                    .time
                        span {{moment(currentNextTime).format('YYYY')}} 年
                    i(class="el-icon-d-arrow-right"  @click="handleYear(1,1)")
                table
                    tbody
                        tr
                            td
                                .cell(:class="{disabled: moment(currentNextTime).startOf('year') > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[1]) >= moment(currentNextTime).startOf('year') && moment(selectTime[1]) < moment(currentNextTime).startOf('year').quarter(2) }" @click="adjustment(1,1)") 第一季度
                            td
                                .cell(:class="{disabled: moment(currentNextTime).startOf('year').quarter(1) > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[1]) >= moment(currentNextTime).startOf('year').quarter(2) && moment(selectTime[1]) < moment(currentNextTime).startOf('year').quarter(3) }" @click="adjustment(2,1)") 第二季度
                        tr
                            td
                                .cell(:class="{disabled: moment(currentNextTime).startOf('year').quarter(1) > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[1]) >= moment(currentNextTime).startOf('year').quarter(3) && moment(selectTime[1]) < moment(currentNextTime).startOf('year').quarter(4) }" @click="adjustment(3,1)") 第三季度
                            td
                                .cell(:class="{disabled: moment(currentNextTime).startOf('year').quarter(1) > moment().subtract(1,'quarters').startOf('quarter'), active: moment(selectTime[1]) >= moment(currentNextTime).startOf('year').quarter(4) && moment(selectTime[1]) < moment(currentNextTime).startOf('year').add(1,'y').subtract(1,'ms') }" @click="adjustment(4,1)") 第四季度

</template>

<script>
import { offsetTop, offsetLeft } from 'script/utils/utils'
export default {
    name: 'QCalendar',

    props: {
        propTime: {
            type: Array,
            default: () => {
                return [moment().subtract(4, 'quarters').startOf('quarter'), moment().subtract(1, 'quarters').startOf('quarter')]
            }
        }
    },
    data () {
        return {
            // currentQuater: moment().quarter(),
            // 当前季度的时间
            currentPreTime: moment().subtract(4, 'quarters').startOf('quarter').toDate(),
            // 下一季度的时间
            currentNextTime: moment().subtract(1, 'quarters').startOf('quarter').toDate(),
            selectTime: [moment().subtract(4, 'quarters').startOf('quarter').toDate(), moment().subtract(1, 'quarters').startOf('quarter').toDate()],
            inputBlur: false,
            calendarBlur: false,
            moment: moment,
            updateCount: 0,
            popperStyle: {
                left: 0
            }
        }
    },
    computed: {
        showQuater: function (){
            return moment(this.selectTime[0]).format('YYYY') + '年第' + moment(this.selectTime[0]).quarter() + '季度 - ' + moment(this.selectTime[1]).format('YYYY') + '年第' + moment(this.selectTime[1]).quarter() + '季度'
        },
        show: function (){
            if (!this.inputBlur && !this.calendarBlur && this.updateCount > 1){
                this.$emit('update:propTime', this.selectTime)
            }
            this.updateCount++
            return this.inputBlur || this.calendarBlur
        }
    },

    watch: {
        selectTime (newV) {
            this.currentPreTime = this.selectTime[0]
            this.currentNextTime = this.selectTime[1]
        }
    },

    mounted (){
        if (this.propTime && this.propTime.length > 1){
            const times = []
            times.push(new Date(moment(this.propTime[0]).format('YYYY-MM-DD')))
            times.push(new Date(moment(this.propTime[1]).format('YYYY-MM-DD')))
            this.selectTime = times
        }
        const _this = this
        document.addEventListener('click', function (e) {
            const evt = e || window.event
            let elem = evt.toElement || evt.relatedTarget
            while (elem) { // 循环判断至跟节点，防止点击的是div子元素
                if (elem === _this.$refs["q-calendar-popper"]) {
                    return
                }
                elem = elem.parentNode
            }
            _this.calendarBlur = false
        })
        this.$nextTick(() => {
            this.initSize()
        })
    },
    methods: {
        initSize (){
            const box = this.$refs["q-calendar"]
            const screenHeight = document.documentElement.clientHeight
            const screenWidth = document.documentElement.clientWidth
            const boxTop = offsetTop(box)
            const boxLeft = offsetLeft(box)
            if (screenHeight - boxTop - 28 > 267){
                this.popperStyle.top = "30px"
            } else {
                this.popperStyle.bottom = "30px"
            }
            if (boxLeft < (499 - 216) / 2){
                this.popperStyle.left = 0
            } else if ((screenWidth - 220 - boxLeft) < (499 - 216) / 2){
                this.popperStyle.left = -(499 + boxLeft - screenWidth + 2) + "px"
            } else {
                this.popperStyle.left = -(499 - 216) / 2 + "px"
            }
        },
        adjustment (val, type){
            let start = new Date(moment(this.selectTime[0]).format('YYYY-MM-DD'))
            let end = new Date(moment(this.selectTime[1]).format('YYYY-MM-DD'))
            const times = []
            if (type === 0){
                if (moment(this.currentPreTime).startOf('year').quarter(val) <= moment().subtract(-3, 'quarters').startOf('quarter')){
                    console.log(555)
                    start = moment(this.currentPreTime).startOf('year').quarter(val).toDate()
                }
            } else if (type === 1){
                if (moment(this.currentNextTime).startOf('year').quarter(val) <= moment().subtract(-3, 'quarters').startOf('quarter')){
                    end = moment(this.currentNextTime).startOf('year').quarter(val).toDate()
                }
                this.inputBlur = false
                this.calendarBlur = false
            }
            const startYear = start.getFullYear()
            const endYear = end.getFullYear()
            const startMonth = start.getMonth() + 1 || 1
            const endMonth = end.getMonth() + 1 || 1
            const currentQuarter = parseInt((startMonth + 2) / 3)
            const endQuarter = parseInt((endMonth + 2) / 3)
            const num = endYear - startYear > 0 ? (4 - currentQuarter) + endQuarter + 1 + (4 * (endYear - startYear - 1)) : (Math.abs(endQuarter - currentQuarter) + 1)
            // const num = moment(this.selectTime[1]).diff(moment(this.selectTime[0]), 'quarter')
            console.log(num)
            // const num = moment(end).diff(moment(start), 'quarter')
            // const num = endYear != startYear ? 4 - currentQuarter + endQuarter + 1 : Math.abs(endQuarter - currentQuarter) + 1
            if (num > 4) {
                start = start
                end = start
            }
            if (start && end && start > end){
                const temp = start
                start = end
                end = temp
            }
            times.push(start)
            times.push(end)
            this.selectTime = times
        },
        handleYear (v, type) {
            if (type === 0){
                this.currentPreTime = moment(this.currentPreTime).add(v, 'y').toDate()
            } else if (type === 1){
                this.currentNextTime = moment(this.currentNextTime).add(v, 'y').toDate()
            }
        }

    }
}
</script>
