/**
    组件说明 ： table使用
    dataFormat ： 表格配置
    tableData 数据
    tableTitle: table的标题
    allowDelete: 是否允许删除（多选框） 默认true
    allowIndex: 是否显示index
    isHandle ：能否对没一行数据操作(操作栏是否显示)
    allowEdit : 能否对当前行编辑
    customTable:是否自定义表格 默认false 一般用于多级表头的配置
    filters: 单元格数据格式化 Object
    isAllowDeleteData: 是否允许删除
    checkedArr 默认选中的数据 数组格式  id的集合
    type: ['radio', 'checkbox']  单选多选
**/
<template lang="pug">
    .content
        slot(name="table-tools")
        .content-title {{tableTitle}}
        .content-main
            el-table(:data="tableDataOptions" border size="mini" v-if="!customTable" ref="dataTable" @selection-change="handleSelectionChange")
                el-table-column(type="selection" v-if="selectType == 'checkbox'" width="50" align="center" :selectable="allowDeleteData")
                el-table-column(width="80" align="center" v-else)
                    template( slot-scope="scope")
                        el-radio(:label="scope.row.userIdStr" :disabled="(scope.row.disabled) ? true: false" v-model="templateRadio" @change.native="getTemplateRow(scope.$index,scope.row)") &nbsp
                el-table-column( v-if="allowIndex" width="80" align="center" label="序号")
                    template(slot-scope="scope")
                        span {{scope.$index + 1}}
                template(v-for="item in dataFormat")
                    el-table-column(:label="item.label" :prop="item.prop" :width="item.width" align="center" )
                        template(slot-scope="scope")
                            div() {{scope.row[item.prop]}}
                el-table-column(label="操作"  align="center" width="140" v-if="isHandle")
                    template( slot-scope="scope")
                        a( v-show="allowEdit" class="operate edit" @click="editRow(scope)") 编辑
                        a(v-show="allowDeleteData(scope.row)" class="operate delete" @click="deleteRow(scope)") 删除
            template(v-if="customTable")
                slot(name="custom-table")
        .pagination.txt-right
            slot(name="table-pagination")
</template>

<script type="text/ecmascript-6">
export default {
    name: "FuctionTable",
    props: {
        radioValue: {
            type: [Number, String]
        },
        // table配置
        dataFormat: {
            type: Array,
            default: () => {
                return []
            }
        },
        tableData: {
            type: Array,
            default: () => {
                return []
            }
        },
        allowDelete: {
            type: Boolean,
            default: () => {
                return true
            }
        },
        tableTitle: {
            type: String,
            default: () => {
                return ''
            }
        },
        allowIndex: {
            type: Boolean,
            default: () => {
                return false
            }
        },
        isHandle: {
            type: Boolean,
            default: () => {
                return true
            }
        },
        allowEdit: {
            type: Boolean,
            default: () => {
                return true
            }
        },
        customTable: {
            type: false,
            default: () => {
                return false
            }
        },
        filters: {
            type: Object,
            default: () => {
                return {}
            }
        },
        handleSelectionChange: {
            type: Function,
            default: () => {}
        },
        allowDeleteData: {
            type: Function,
            default: () => {() => { return true }}
        },
        checkedArr: {
            type: Array,
            default: () => {
                return []
            }
        },
        type: {
            type: String,
            default: () => {
                return 'checkbox'
            }
        }

    },
    data () {
        return {
            tableDataOptions: [],
            selectType: '',
            templateRadio: ''
        }
    },
    watch: {
        tableData: {
            handler (val) {
                if (val.length == 0) {
                    this.tableDataOptions = []
                } else {
                    this.tableDataOptions = val
                }
                if (this.checkedArr.length > 0) {
                    this.$nextTick(() => {
                        this.checked()
                    })
                }
            },
            immediate: true,
            deep: true
        },
        type: {
            handler (val) {
                this.selectType = val
            },
            immediate: true,
            deep: true
        },
        radioValue: {
            handler (val) {
                this.templateRadio = val
            },
            immediate: true
        },
        checkedArr: {
            handler (val) {
                this.checkedArr = val
                if (val.length > 0) {
                    console.log(val)
                    this.$nextTick(() => {
                        this.checked()
                    })
                }
            },
            immediate: true,
            deep: true
        }
    },
    mounted () {
        this.$nextTick(() => {
            if (this.checkedArr.length != 0) this.checked()
        })
    },
    methods: {
        /**
             * 编辑数据
             * @param data
             * @returns {boolean}
             */
        editRow (data) {
            this.$emit('editRow', data)
            return false
        },
        /**
             * 删除这一行数据
             * @param data
             * @returns {boolean}
             */
        deleteRow (data) {
            this.$emit('deleteRow', data)
            return false
        },
        /**
             * 数据选中
             * @param data
             * @returns {boolean}
             */
        checked (){
            const data = this.tableDataOptions
            const checkedArr = this.checkedArr
            const tempDemo = this.$refs.dataTable
            data.forEach((item, index) => {
                for (let i = 0, len = data.length; i < len; i++) {
                    if (checkedArr[i] == item.userIdStr) {
                        tempDemo.toggleRowSelection(this.tableDataOptions[index], true)
                    }
                }
            })
            this.$refs.dataTable = tempDemo
        },
        /**
             * 单选
             * @param data
             * @returns {boolean}
             */
        getTemplateRow (index, row){ // 获取选中数据
            // this.templateSelection = row;
            console.log(row)
            console.log(index)
            this.$emit('radioSelection', row)
        }

    }
}
</script>

<style lang="stylus" scoped>
.content
    .content-title
        padding-left 8px
    .color-box
        width 20px
        height 20px
        margin 0 auto
    .search-items
        display flex
        justify-content space-between
        .search-item
            display flex
        .el-select
        .el-input
            margin-right 8px
        .el-input
            width 200px
        .el-select
            width 144px
.pagination
    margin: 16px 0 0 0
</style>
