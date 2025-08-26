<template lang="pug">
    .timeSelect
        el-select(v-model="timeType" class="blue-select blue-select-border" popper-class="blue-select-popper")
            el-option(v-for="item in timeTypeList"
                :key="item.value"
                :label="item.label"
                :value="item.value")
        el-date-picker(v-model="timeValue"
            :type="timeType" placeholder="" :picker-options="pickerOptions" class="selfDate" :format="timeFormat" @change="changeTime")
</template>

<script>
export default {
    name: "TimeSelect",
    props: {
        types: {
            type: Array,
            default: ['hour', 'date', 'week', 'month', 'year']
        }, // ['hour','date','week','month','year']事件类型
        defaultType: {
            type: String,
            default: 'hour'
        }// 默认类型
    },
    data (){
        return {
            timeType: '', // 当前时间类型
            timeTypeList: [],
            timeTypeListData: {
                hour: {
                    label: '小时',
                    value: 'hour'
                },
                date: {
                    label: '日',
                    value: 'date'
                },
                week: {
                    label: '周',
                    value: 'week'
                },
                month: {
                    label: '月',
                    value: 'month'
                },
                year: {
                    label: '年',
                    value: 'year'
                }
            },
            timeValue: undefined, // 时间值
            pickerOptions: this.disabled(),
            timeFormat: ''// 时间格式
        }
    },
    watch: {
        timeType (){
            switch (this.timeType){
            case "hour":
                this.timeFormat = "yyyy-MM-dd HH"
                this.timeValue = moment().subtract(1, 'hour').endOf('hour')
                break
            case "date":
                this.timeFormat = "yyyy-MM-dd"
                this.timeValue = moment().subtract(1, 'day').endOf('day')
                break
            case "week":
                this.timeFormat = "yyyy-W周"
                this.timeValue = moment().subtract(1, 'week').endOf('week')
                break
            case "month":
                this.timeFormat = "yyyy-MM"
                this.timeValue = moment().subtract(1, 'month').endOf('month')
                break
            case "year":
                this.timeFormat = "yyyy"
                this.timeValue = moment().subtract(1, 'year').endOf('year')
                break
            }
            this.$emit('change', this.timeType, this.timeValue)// ‘hour’  Date
        }
    },
    mounted (){
        if (this.types && this.types.length > 0){
            for (let i = 0; i < this.types.length; i++){
                const type = this.types[i]
                this.timeTypeList.push(this.timeTypeListData[type])
            }
        }
        this.timeType = this.defaultType
    },
    methods: {
        disabled () {
            const _this = this
            return {
                disabledDate (time) {
                    switch (_this.timeType){
                    case "hour":
                        return time.getTime() >= moment().startOf("hour").valueOf()
                    case "date":
                        return time.getTime() >= moment().startOf("day").valueOf()
                    case "week":
                        return time.getTime() >= moment().startOf("week").valueOf()
                    case "month":
                        return time.getTime() >= moment().startOf("month").valueOf()
                    case "year":
                        return time.getTime() >= moment().startOf("year").valueOf()
                    }
                }
            }
        },
        changeTime (val){
            this.$emit('change', this.timeType, val)// ‘hour’  Date
        }
    }
}
</script>

<style lang="stylus" scoped>
    .blue-select-border
        width 64px !important
        >>>.el-input__inner
            width 64px !important
    .selfDate
        width 144px !important
        margin-left 8px
        >>>.el-input__inner
            height 28px
            line-height 28px
            text-align center
            background-color rgba(0,226,255,0.2)
            font-size 14px
            color #ffffff
            padding 7px 12px
            border-radius 2px
            border 0
</style>
