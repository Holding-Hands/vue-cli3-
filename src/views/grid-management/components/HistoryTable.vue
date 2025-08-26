<!--
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-03 11:12:23
 * @LastEditors: admin
-->
<template lang="pug">
    .container
        el-table(:data="enterOutData" border style="width: 100%" size="mini")
            el-table-column(prop="'year'" :label="'年度'" align="center" )
                template(slot-scope="scope")  {{scope.row['year']}}
            el-table-column(prop="'level'" :label="'控制级别'" align="center" )
                template(slot-scope="scope")
                    .cotainer-flowNumber(v-if="scope.row.edit")
                        el-select(v-model="scope.row.level" size="mini" style="width: 110px" @change="emitTableData")
                            el-option(:value="item.level" :label="item.level" v-for="(item, index) in yearLevelOptions" :key="index")
                    span(v-else) {{scope.row['level']}}
            el-table-column(label="操作" align="center" width="120")
                template(slot-scope="scope")
                    .cotainer-operate
                        a(class="operate save" @click="saveRow(scope,scope.$index)" v-if="scope.row.edit") 保存
                        a(class="operate cancel" @click="cancelRow(scope,scope.$index)" v-if="scope.row.edit") 取消
                        a(class="operate edit" @click="eidtRow(scope,scope.$index)" v-if="!scope.row.edit") 编辑
</template>

<script>
export default {
    name: "HistoryTable",
    props: {
        tableData: {
            type: Array,
            default: () => {
                return [
                    {
                        year: '2014年',
                        level: '国家级',
                        edit: false,  // 是否可以编辑
                    },{
                        year: '2015年',
                        level: '国家级',
                        edit: false,
                    }
                ]
            }
        },
        // 表头信息
        theadColumns: {
            type: Array,
            default: () => {
                return []
            }
        },
    },
    data () {
        return {
            enterOutData: [],
            yearLevelOptions: [
                {
                    value: 1,
                    level: '国家级',
                    // level: [{
                    //     name: '国家级',
                    // },{
                    //     name: '其他级'
                    // }]
                },
                {
                    value: 2,
                    level: '其他级'
                }
            ],
        }
    },
    watch: {
        tableData: {
            deep: true,
            handler (val) {
                this.enterOutData = val
            },
            immediate: true
        },
    },
    methods: {
        /**
         * 边界下拉列表数据
         */
        emitTableData (row) {
            if (row) {
                console.log(row)
            }
        },
        /**
         * @name: eidtRow
         * @test: test font
         * @msg: 编辑
         * @param {*} row
         * @return {*}
         */
        eidtRow(row,index) {
            this.$set(this.enterOutData[index],'edit',true)
            this.enterOutData = [...this.enterOutData]
            this.$emit('editRow')
        },
        /**
         * @name: saveRow
         * @test: test font
         * @msg: 保存
         * @param {*} row
         * @return {*}
         */
        saveRow(row,index) {
            this.$set(this.enterOutData[index],'edit',false)
            this.enterOutData = [...this.enterOutData]
            this.$emit('saveRow')
        },
        /**
         * 取消
         * @param row
         */
        cancelRow (row,index) {
            this.$set(this.enterOutData[index],'edit',false)
            this.enterOutData = [...this.enterOutData]
        },
    }
}
</script>

<style scoped lang="stylus">
.cotainer-operate
    .operate
        color #409EFF
        margin-right 15px
        cursor pointer
        &:last-child 
            margin-right 0px
</style>
