<template lang="pug">
    .select-con
        el-select( v-model="currentValue" :filterable="allowSearch && searchType == 'E'" placeholder="请选择" :style="{width: width+'px'}" @change="change" :disabled="disabled")
            div(class="input-con" v-if ="allowSearch && searchType == 'F'")
                el-input(placeholder="请选择" v-model="listSearchKey" clearable)
            el-option(v-for="(item, index) in listData" class="option" :key="index" :label="item.label" :value="item.value" :style="{paddingLeft: item.level * 16 + 'px'}")
</template>

<script type="text/ecmascript-6">
export default {
    name: "FpiSelect",
    props: {
        value: {
            type: [Number,  String, Boolean, Array],
            default: function() {
                return ''
            }
        },
        allowSearch: {
            type: Boolean,
            default: function() {
                return false
            }
        },
        // 启用搜索---- E： 启用element的输入框搜索  F： 下拉option列表的搜索框
        searchType: {
            type: String,
            default: function () {
                return 'E'
            }
        },
        width: {
            type: Number,
            default: function () {
                return 320
            }  
        },
        // 下拉列表的数据
        optionData: {
            type: Array,
            default: function() {
                return []
            }
        },
        // 是否需要层级显示
        isLevel: {
            type: Boolean,
            default: function () {
                return false
            }
        },
        // 唯一标识
        selectId: {
            type: [String, Number],
            default: function() {
                return ''
            }
        },
        disabled: {
            type: Boolean,
            default: function() {
                return false
            }
        }
    },
    data() {
        return {
            keyWord: '',
            listData: null,
            listSearchKey: '',
            currentValue: null
        }
    },
    watch: {
        optionData: {
            handler(val) {
                this.listData = this.isLevel ? this.init(val, ["id", "pid", "label", "value"]) : val
            },
            immediate: true,
            deep: true
        },
        value: {
            handler(val) {
                this.currentValue = null
                this.currentValue = val
            },
            immediate: true,
            deep: true,
        }
    },
    created() {
        this.listData = this.isLevel ? this.init(this.optionData, ["id", "pid", "label", "value"]) : this.optionData
    },
    methods: {
        /**
             * 初始化数据(递归扁平化数据，添加层级)
             * @returns {Array}
             */
        init (data, keys, level = 1) {
            const that = this
            return data.reduce((arr, x) => [
                ...arr,
                keys.reduce((o, k) => (o[k] = x[k], o), { level }),
                ...that.init(x.children || [], keys, level + 1),
            ], [])
        },
        /**
             * 数值选择完毕
             * @param data
             */
        change(data) {
            this.$emit('getSelectData', data, this.selectId)
        }
    }
}
</script>

<style lang="stylus" scoped>
.select-con
    .el-select-dropdown__list
        .input-con
            padding 8px !important
    .option
        &:hover
            color #ffffff
</style>