<template lang="pug">
    .container
        el-table(:data="enterOutData" border style="width: 100%" size="mini")
            el-table-column(label="序号" align="center" type="index")
            el-table-column(prop="name" label="名称" align="center")
            el-table-column(prop="code" label="编码" align="center")
            el-table-column(label="类型" align="center" width="110")
                template(slot-scope="scope")
                    .cotainer-flowNumber
                        el-select(v-model="scope.row.type" size="mini" style="width: 90px" @change="emitTableData")
                            el-option(:value="item.value" :label="item.label" v-for="(item, index) in enterOutWaterTypeOptions" :key="index")
            el-table-column(label="交汇处位置" align="center" width="280px")
                template(slot-scope="scope")
                    .cotainer-positin()
                        select-location(class="select-location-com" :inputDisable="false" @input="(arr, id) => getLocationCoord(arr, id, scope)" :containerStyle="locationContainerStyle" :inputStyle="locationInputStyle" :locationId="scope.$index+''" :mapId="scope.$index+''" :value="scope.row.position" :isClear="locationIsClear")
            el-table-column(label="多年平均出入湖水量(万m3)"  align="center")
                template(slot-scope="scope")
                    .cotainer-flowNumber
                        // el-input(v-model="scope.row.flowNumber"  size="mini" @change="emitTableData(scope.row)")
                        el-input-number(v-model="scope.row.flowNumber" size="mini" @change="emitTableData(scope.row)" :precision="2" :step="0.1" :max="10000000")
            el-table-column(label="操作" align="center" width="120")
                template(slot-scope="scope")
                    .cotainer-operate
                        a(class="operate delete" @click="deleteRow(scope)") 删除
            .footer(slot="append" v-show="!waterTypeIsEdit")
                p(@click="addEnterOut()")
                    span(class="add-icon") +
                    span(class="add-word") 新增
        el-dialog(:visible.sync="dialogRemove" v-if="dialogRemove" width="450px")
            span(slot="title" class='title') 请选择
            div(style="overflow: auto;")
                el-scrollbar(style="height:340px;")
                    fpi-tree(:data="treeData2"  :search-show="true" :search-text.sync="searchText" :right-click="false" :filter-node-method="filterNode" :default-expand-all="false" ref="removeTree" node-key="id" @current-change="treeSelected2")
            div(slot="footer")
                el-button(@click="cancelFunMove" size="mini") 取消
                el-button(type="primary" @click="okSelect" size="mini") 确定
</template>

<script>
import { PageInfo } from "entries/common"
import { treeFilter } from "script/utils/utils"

export default {
    name: "LakeArchivesAddTable",
    props: {
        pageInfo: {
            type: Object,
            default: () => {
                return new PageInfo({ pageFlag: 2, query: {}, addPageFlag: 2 })
            }
        },
        tableData: {
            type: Array,
            default: () => {
                return [
                    {
                        name: '马丰河',
                        code: '9999',
                        type: '河流',
                        position: [],
                        flowNumber: 4555
                    }
                ]
            }
        },
        // 是否允许编辑
        waterTypeIsEdit: {
            type: Boolean,
            default: () => {
                return false
            }
        },
        formWaterName: {
            type: String,
            default: ''
        }
    },
    data () {
        return {
            dialogRemove: false,
            locationIsClear: false,
            locationContainerStyle: {
                with: '240px'
            },
            locationInputStyle: {
                width: '100px',
                marginBottom: 0
            },
            searchText: '',
            enterOutWaterTypeOptions: [
                {
                    value: 1,
                    label: '入湖'
                },
                {
                    value: 2,
                    label: '出湖'
                }
            ],
            enterOutData: [],
            defaultExpandedKeys: [],
            // 选择树节点
            selectTree: {}
        }
    },
    computed: {
        treeData2 () {
            const treeData = this.pageInfo.query && this.pageInfo.query.treeData && this.pageInfo.query.treeData.basin ? this.pageInfo.query.treeData.basin : []
            return this.filterTreeData(treeData)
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
        searchText (val) {
            this.$refs.removeTree.filter(val)
        }
    },
    methods: {
        /**
         * 树结构数据筛选
         */
        filterNode (value, data) {
            if (!value) return true
            return data.label.indexOf(value) !== -1
        },
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord (arr, $index, scope) {
            this.enterOutData[Number($index)].position = arr
        },
        /**
         * 删除出入河流
         * @param row
         */
        deleteRow (row) {
            if (row) {
                this.enterOutData.splice(row.$index, 1)
            }
            this.emitTableData()
        },
        /**
         * 添加表格行
         */
        addEnterOut () {
            console.log(444)
            if (!this.waterTypeIsEdit) {
                this.dialogRemove = true
            }
        },
        /**
         * 同步数据
         */
        emitTableData (row) {
            if (row) {
                console.log(row)
            }
            this.$emit('asyncLakeTableData', this.enterOutData)
        },
        /**
         * 取消
         */
        cancelFunMove () {
            this.selectTree = {}
            this.emitTableData()
            this.dialogRemove = false
        },

        okSelect () {
            const data = this.selectTree
            if (!data) {
                return
            }
            if (!(this.enterOutData.find((item, index) => { return item.waterId === data.id }))) {
                this.enterOutData.push({ waterId: data.id, name: data.label, code: data.code, type: 1, position: [], flowNumber: '' })
            }
            this.cancelFunMove()
        },
        /**
         * 树形选择
         */
        treeSelected2 (data) {
            if(data.disabled) {
                this.$refs.removeTree.setCurrentKey(this.selectTree.id)
                this.$message.warning('主要入湖/出湖河流不能选择当前河流及其下级')
                return
            }
            this.selectTree = data
        },
        /**
         * 筛选树信息
         * @param treeData
         */
        filterTreeData(treeData, flag = false) {
            const label = this.formWaterName
            if (!label) return treeData
            const dealTreeData = (tree) =>  {
                for (let i = 0; i  < tree.length;i ++) {
                    let disabled = flag
                    if (tree[i].label === label) {
                        if (!flag) {
                            disabled = true
                        }
                    }
                    tree[i].disabled =  disabled
                    if (tree[i].children && Array.isArray(tree[i].children)) {
                        this.filterTreeData(tree[i].children, disabled)
                    }
                }
            }
            dealTreeData(treeData)
            return treeData
        }
    }
}
</script>

<style scoped lang="stylus">
.container
    margin-top 28px
    .cotainer-positin
        width 86%
    .delete
        color #409eff
        cursor pointer
    .el-table
        .footer
            height 36px
            display flex
            justify-content center
            align-items center
            p
                display flex
                align-items center
                cursor pointer
                .add-icon
                    width 24px
                    height 24px
                    border-radius 50%
                    background #5daf34
                    color #fff
                    font-size 22px
                    line-height 24px
                    display inline-block
                    text-align center
                .add-word
                    padding-left 8px
    .el-dialog
    >>>.el-dialog__body
            padding-top 0
    .cotainer-positin
        >>>.select-location
                width 100%
                .select-longitude
                .select-latitude
                    width 110px !important
                    margin-bottom 0
                .select-latitude
                    margin-left 8px
</style>
