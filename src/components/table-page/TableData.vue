/**
    组件说明 ： table使用
    dataFormat ： 表格配置
    tableData 数据
    tableTitle: table的标题
    allowDelete: 是否允许删除（多选框） 默认true
    allowIndex: 是否显示index
    isHandle ：能否对没一行数据操作
    allowEdit : 能否对当前行编辑
    customTable:是否自定义表格 默认false 一般用于多级表头的配置
    filters: 单元格数据格式化 Object
    isAllowDeleteData: 是否允许删除
    checkedArr 默认选中的数据 数组格式  id的集合
    checkedLabel 默认id
    type: ['radio', 'checkbox']  单选多选
**/
<template lang="pug">
    .content
        slot(name="table-tools")
        .content-title {{tableTitle}}
        .content-main
            el-table(:data="tableDataOptions" border size="mini" v-if="!customTable" ref="dataTable" @select="select" @selection-change="handleSelectionChange")
                el-table-column(type="selection" v-if="allowDelete" width="50" align="center" :selectable="allowDeleteData")
                el-table-column(v-if="allowIndex" width="80" align="center" label="序号")
                    template(slot-scope="scope")
                        span {{scope.$index + 1}}
                template(v-for="item in dataFormat")
                    el-table-column(:label="item.label" :prop="item.prop" :width="item.width" align="center" )
                        template(slot-scope="scope")
                            template(v-if="item.prop==='color'")
                                template(v-if="scope.row.color != null")
                                    div(class='color-box' :style='`background-color:${scope.row.color};`')
                            template(v-else)
                                div(v-if="filters[item.prop]") {{scope.row[item.prop]}}
                                div(v-else) {{scope.row[item.prop]}}
                el-table-column(label="操作"  align="center" width="140" v-if="isHandle")
                    template( slot-scope="scope")
                        a(v-show="allowEdit(scope.row)" class="operate edit" @click="editRow(scope)") 编辑
                        a(v-show="!allowEdit(scope.row)" class="operate edit" style="color: #DCDFE6; cursor: no-drop; margin-left: 0") 编辑
                        a(v-if="allowDeleteData(scope.row)" class="operate delete" @click="deleteRow(scope)") 删除
            template(v-if="customTable")
                slot(name="custom-table")
        .pagination.txt-right
            slot(name="table-pagination")
</template>

<script type="text/ecmascript-6">
export default {
    name: "TableData",
    props: {
        checkedLabel: {
            type: String,
            default: () => {
                return 'id'
            }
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
        customTable: {
            type: Boolean,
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
        select: {
            type: Function,
            default: () => {}
        },
        allowDeleteData: {
            type: Function,
            default: () => {
                () => { return true }
            }
        },
        allowEdit: {
            type: Function,
            default: () => {
                () => { return true }
            }
        },
        checkedArr: {
            type: Array,
            default: () => {
                return []
            }
        }

    },
    data () {
        return {
            tableDataOptions: []
        }
    },
    watch: {
        tableData: {
            handler (val) {
                this.tableDataOptions = val
                this.checked()
            },
            deep: true
        },
        checkedArr: {
            handler (val) {
                console.log(val)
                this.checkedArr = val
                if (val.length === 0) {
                    this.clearChecked()
                }
            },
            deep: true
        },
        dataFormat: {
            handler(val) {
                try {
                    this.$refs.dataTable.doLayout()
                }catch (e) {
                    console.log(e)
                }
                
            }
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
            this.$nextTick(() => {
                data.forEach((item, index) => {
                    for (let i = 0, len = checkedArr.length; i < len; i++) {
                        if (Number(checkedArr[i]) == Number(item[this.checkedLabel])) {
                            console.log(this.tableDataOptions[index])
                            this.$refs.dataTable.toggleRowSelection(this.tableDataOptions[index])
                        }
                    }
                })
            })

            // this.$refs.dataTable = tempDemo
        },
        /**
             * 清除表格的选中
             */
        clearChecked () {
            this.$nextTick(() => {
                this.$refs.dataTable.clearSelection()
            })
        }

    }
}
</script>

<style lang="stylus" scoped>
.content
    margin-top 0px
    .content-title
        padding-left 8px
    .color-box
        width 20px
        height 20px
        margin 0 auto
    .content-main
        margin-top 0px
    .search-items
        display flex
        justify-content space-between
        .search-item
            display flex
        .el-select
        .el-input
            margin-right 8px
        .el-input
            width 214px
        .el-select
            width 144px
.pagination
    margin: 16px 0 0 0
// >>>.el-table
//     th
//         border-right 0px
//         height 40px
//         border-top 0px
//         border-bottom 0px
// >>>.el-table
//     td 
//         border-right 0px
//         border-left 0px
//         height 40px
// >>>.el-table--group
//     border none
// >>>.el-table--border
//     border none
//     &::after 
//         width 0px
</style>
