<style lang="stylus" scoped>
.time-range
    display flex
    align-items center
    flex-wrap nowrap
    .type-radio
        display flex
        align-items center
        flex-wrap nowrap
        .type-item
            font-size 12px
            color rgba(255,255,255,0.5)
            line-height 12px
            margin-left 16px
            cursor pointer
            white-space nowrap
            &.active
                color #00E3FF
    .blue-select-popper
        z-index 100 !important
</style>
<template lang="pug">
.time-range.flex
    .type-radio(v-if="mode === 'radio'")
        span.type-item(v-for="item in type" :class="curTimeType === map[item].timeType ?'active':''" @click="curTimeType = map[item].timeType") {{map[item].name}}
    .type-select(v-if="mode === 'select'")
        el-select(v-model="curTimeType" class="blue-select blue-select-border" popper-class="blue-select-popper" style="width: 80px")
            el-option(v-for="(item, index) in type"
                :key="index"
                :label="map[item].name"
                :value="item")
    .type-button(v-if="mode === 'button'")
        el-radio-group(v-model="curTimeType" size="mini" class="blue-radio-btn")
            el-radio-button(v-for="item in type"
                :label="item" :key="item") {{map[item].name}}
    .time-picker(:style="{marginLeft:pickerLeft+'px'}")
            QCalendar(v-if="curTimeType === 'quarter'" :propTime.sync='selectTime')
            year-range(v-if="curTimeType === 'year'" v-model="selectTime" style="z-index: 25")
            el-date-picker(v-else-if="curTimeType === 'month'" size='mini' :clearable="false" v-model='selectTime' v-bind='curOptions' :picker-options="pickerOptions" class="blue-time-range")
            el-date-picker(v-else-if="curTimeType === 'day'" size='mini' :clearable="false" v-model='selectTime' v-bind='curOptions' class="blue-time-range")
</template>

<script>
import QCalendar from './QCalendar'
import YearRange from "./YearRange"
const year = new Date().getFullYear()
const map = {// dateTimeRangePicker 绑定
    year: {
        format: 'yyyy',
        name: '年',
        type: 'yearrange',
        timeType: 'year',
        shortHand: 'y',
        default: [moment().add(0, 'years').startOf('year').toDate(), moment().add(4, 'years').endOf('year').toDate()]
    },
    quarter: {
        format: 'yyyy',
        name: '季',
        type: 'quarterrange',
        timeType: 'quarter',
        shortHand: 'Q',
        default: [moment(`${year}`).add(0, 'quarters').startOf('quarter').toDate(), moment(`${year}`).add(3, 'quarters').startOf('quarter').toDate()]
    },
    month: {
        format: 'yyyy-MM',
        name: '月',
        type: 'monthrange',
        timeType: 'month',
        shortHand: 'M',
        default: [moment(`${year}-01`).add(0, 'months').startOf('month').toDate(), moment(`${year}-12`).add(0, 'months').endOf('month').toDate()]
    },
    day: {
        format: 'yyyy-MM-dd',
        name: '日',
        type: 'daterange',
        timeType: 'day',
        shortHand: 'd',
        default: [moment().add(-30, 'days').startOf('day').toDate(), moment().add(-1, 'days').endOf('day').toDate()],
        default1: [moment().add(-7, 'days').startOf('day').toDate(), moment().add(-1, 'days').endOf('day').toDate()] // select button 7
    },
    hour: {
        format: 'yyyy-MM-dd HH',
        name: '小时',
        type: 'datetimerange',
        timeType: 'hour',
        shortHand: 'h',
        default: [moment().add(-24, 'hours').startOf('hour').toDate(), moment().add(-1, 'hours').endOf('hour').toDate()]
    }
}
export default {
    name: 'TimeRange',
    components: {
        YearRange,
        QCalendar
    },
    props: {
        value: Array, // date
        type: {
            type: Array,
            default: () => {
                return ['year', 'quarter', 'month']
            }
        }, // ['year','quarter','month','day','hour'],//时间类型
        mode: {
            type: String,
            default: 'select'
        }, // radio select button 时间类型样式
        timeType: {
            type: String,
            default: () => {
                return 'year'
            }
        }
    },
    data () {
        return {
            map,
            curTimeType: '',
            selectTime: [],
            curOptions: {// 当前dateTimeRangePicker绑定属性
                format: 'yyyy-MM-dd HH',
                type: 'datetimerange'
            },
            pickerOptions: this.disabled(),
            isComplete: true,
            pickerLeft: 16, // marginLeft
            timeFlag: false
        }
    },
    watch: {
        value (){
            if (this.value.length > 0){
                this.selectTime = this.value
            } else {
                this.selectTime = map[this.curTimeType].default
            }
        },
        type (){
            this.curTimeType = this.type[this.type.length - 1]
        },
        curTimeType () {
            if (this.curTimeType === 'quarter' || this.curTimeType === 'year'){
                this.selectTime = map[this.curTimeType].default
            } else {
                this.isComplete = false
                const newOptions = {}
                // 当前绑定属性 格式化format 时间范围类型type
                _.forOwn(this.curOptions, (item, key) => {
                    newOptions[key] = map[this.curTimeType][key]
                })
                this.curOptions = newOptions
                if (this.curTimeType === 'day' && (this.mode === 'select' || this.mode === 'button')){
                    this.selectTime = map[this.curTimeType].default1
                } else {
                    this.selectTime = map[this.curTimeType].default
                }

                this.$nextTick(() => {
                    this.isComplete = true
                })
            }
        },
        selectTime (val){
            console.log(val)
            this.updateTime()
        }
    },
    mounted () {
        this.curTimeType = this.type[0]
        if (this.value.length > 0){
            this.selectTime = this.value
        } else {
            this.selectTime = map[this.curTimeType].default
        }
    },
    methods: {
        disabled () {
            const vm = this
            return {
                disabledDate (time) {
                    switch (vm.curTimeType) {
                    case 'hour':
                        return time.getTime() >= moment().startOf("hour").valueOf()
                    case 'day':
                        return time.getTime() >= moment().startOf("day").valueOf() + 7 * 86400000
                    case 'month':
                        return time.getFullYear() > new Date().getFullYear()
                    }
                }
            }
        },
        updateTime () {
            if (this.timeFlag) {
                return false
            }
            if (this.curTimeType == 'month') {
                const num = moment(this.selectTime[1]).diff(moment(this.selectTime[0]), 'months')
                if (num > 12) {
                    console.log(this.selectTime)
                    const tempTime = JSON.parse(JSON.stringify(this.selectTime))
                    this.selectTime = []
                    this.selectTime.push(tempTime[0])
                    this.selectTime.push(tempTime[0])
                }
            }
            if (this.curTimeType == 'quarter') {
                const startYear = moment(this.selectTime[0]).year()
                const endYear = moment(this.selectTime[1]).year()
                console.log(startYear, endYear)
                const startMonth = moment(this.selectTime[0]).month() + 1 || 1
                const endMonth = moment(this.selectTime[1]).month() + 1 || 1
                console.log(startMonth, endMonth)
                const currentQuarter = parseInt((startMonth + 2) / 3)
                const endQuarter = parseInt((endMonth + 2) / 3)
                console.log(currentQuarter, endQuarter)
                // const num = moment(end).diff(moment(start), 'quarter')
                const num = endYear - startYear > 0 ? ((4 - currentQuarter) + endQuarter + 1 + (4 * (endYear - startYear - 1))) : (endQuarter - currentQuarter + 1)
                // const num = moment(this.selectTime[1]).diff(moment(this.selectTime[0]), 'quarter')
                console.log(num)
                if (num > 4) {
                    const tempTime = JSON.parse(JSON.stringify(this.selectTime))
                    this.selectTime = []
                    this.selectTime.push(tempTime[0])
                    this.selectTime.push(tempTime[0])
                }
            }
            this.timeFlag = true
            this.$emit('input', this.selectTime)
            this.$emit('change', { type: this.curTimeType, time: this.selectTime })
            this.curTimeType = this.curTimeType
            setTimeout(() => {
                this.timeFlag = false
            }, 50)
        },
        /**
         * 组件初始化
         */
        reSetTime () {
            this.curTimeType = 'year'
        }
    }
}
</script>
