<template lang="pug">
    div(class="content-page mg0")
        div.comm_content_header
            h3.comm_content_header_title {{isFormPage?pageTitle:''}}河湖档案
                el-button.comm_back(v-show="isFormPage" size="mini" icon="el-icon-arrow-left"  @click="goBack()") 返回
            div.comm_content_btns(v-show="!isFormPage")
                el-button(size="mini" type="success" @click="editRow()") 新增
                el-button(size="mini" type="danger" @click="deleteRow()") 删除
        div.comm_content_div
            //- div.comm_filter_div(v-show="!isFormPage")
            //-     div.comm_filter_items
            //-         ul.comm_filter_item
            //-         .comm_filter_item
            //-              el-input(v-model="queryValue" @blur="getData('search')"  @keyup.enter.native="getData('search')" placeholder="请输入流域名称或者代码搜索" size="mini" suffix-icon="el-icon-search")
            side-layout(v-if="!isFormPage")
                div(slot="fpi-left" class="tree-div" )
                    administrative-basin(@clickType="clickType" @clickTab="onClickTab" ref="tree" :tabs="tabs" :isShowRoot="false" @emitTreeData="getTreeData" :isReGetData="isrRefresh")
                div(slot="fpi-right" style="padding:0 0 0 16px;")
                    div.el_table_no_border
                        //- table-header(title="河湖档案" @editRow="editRow" @deleteRow="deleteRow")
                        table-data(:dataFormat="tableColumn" :tableData="tableData" :allowEdit="allowEdit" :allowDeleteData="allowDeleteData" :handleSelectionChange="handleSelectionChange" @editRow="editRow" @deleteRow="deleteRow")
                            //- .search-items(slot="table-tools")
                            //-     .search-item
                            //-         el-input(v-model="queryValue" @blur="getData('search')"  @keyup.enter.native="getData('search')" placeholder="请输入流域名称或者代码搜索" size="mini" suffix-icon="el-icon-search")
                            //-     div()
                            el-pagination(slot="table-pagination" @size-change="handleSizeChange" :current-page.sync="currentPage"
                            :page-size="pageSize"  layout="total, sizes, prev, pager, next, jumper" :total="total")
            fpi-lazy(time="200" :style="{height: isFormPage? '100%': 'auto'}")
                ArchivesAdd(ref="refArchivesAdd" :pageInfo="pageInfo" :isFormPage="isFormPage" @page:back="enterTablePage" @page:secondSubmit="secondSubmit" v-show="isFormPage" class="" style="height: 100%")
</template>

<script>
import PubSub from 'pubsub-js'
import AdministrativeBasin from "./common/AdministrativeBasin"
import SideLayout from "comp/layout/SideLayout"
import TableHeader from "comp/table-page/TableHeader"
import TableData from "comp/table-page/TableData"
import ArchivesAdd from "./archives-page/ArchivesAdd"
import { archivesApi as Api, getRegionData, getWateredData } from 'script/api'
import { confirmDelete, responseMsg } from "script/utils/api-response"
import { PageInfo } from "../entries/common"
const tableColumn = [
    { prop: "name", label: "流域名称" },
    { prop: "code", label: "流域代码", width: "150" },
    { prop: "regionName", label: "所属区划" },
    { prop: "parentName", label: "所属上级流域" },
    { prop: "waterTypeLabel", label: "水体类型" }
]
const waterType = new Map()
const localCode = {}
export default {
    name: "Archives",
    components: { SideLayout, AdministrativeBasin, TableHeader, TableData, ArchivesAdd },
    data () {
        return {
            tabs: [
                {
                    label: 'area',
                    value: '区域',
                    show: false,
                    api: getRegionData
                },
                {
                    label: 'basin',
                    value: '流域',
                    show: true,
                    api: getWateredData
                },
            ],
            treeData: null,
            tableColumn: tableColumn,
            tableData: [],
            // 但前树节点
            currentDataType: {
                node: {},
                label: ''
            },
            pageSize: 10,
            currentPage: 1,
            queryValue: '',
            total: 0,
            // pageTitle: '',
            buttonItems: [{ label: '行政', value: 0 }, { label: '水系', value: 1 }],
            form: {
                monitoringMethods: 1, // 检测方式
                regionId: '',
                watershedId: ''
            },
            selectedRow: [],
            oldCode: '',
            pageInfo: new PageInfo(),
            currentRow: {},
            isrRefresh: false,
            tempCurrentNode: null, // 缓存树节点
            tabType: 'area', // 当前type 类型
        }
    },
    computed: {
        isFormPage () {
            return !(this.pageInfo.pageFlag === 1)
        },
        /**
         * @name: pageTitle
         * @test: test font
         * @msg: 标题类型
         * @param {*}
         * @return {*}
         */
        pageTitle () {
            if (this.pageInfo.addPageFlag === 1) {
                return '新增'
            } else {
                return '编辑'
            }
        },
    },
    watch: {
        currentPage (val) {
            this.getData()
        }
    },
    methods: {
        /**
         * @name: goBack
         * @test: test font
         * @msg: 返回
         * @param {*}
         * @return {*}
         */
        goBack() {
            this.$refs.refArchivesAdd.goBack()
        },
        /**
         * 编辑档案/新增档案
         * @param row {Object} 行数据
         */
        editRow (row) {
            if (row) {
                const codes = window.ENV.sysConfig.basinCode.split(',')
                if (codes.includes(row.row.code)) {
                    this.$message.warning('根节点不允许编辑')
                    return
                }
            }
            const data = row
            this.currentRow = row
            const currentNode = this.currentDataType
            this.tempCurrentNode = this.currentDataType.node
            PubSub.publish('formPage:enter', { treeData: this.treeData, other: row })
            this.pageInfo = new PageInfo({ pageFlag: 2, addPageFlag: row ? 2 : 1, query: { currentNode, treeData: this.treeData, row: row } })
        },
        /**
         * 第二次提交
         */
        secondSubmit (waterType, rowData) {
            const row = this.currentRow
            const currentNode = this.currentDataType
            PubSub.publish('formPage:enter', { treeData: this.treeData, other: row, waterType })
            this.pageInfo = new PageInfo({ pageFlag: 2, addPageFlag: 2, query: { currentNode, treeData: this.treeData, row: row } })
        },
        /**
         * 当前行是否可删除
         * @param row {object}
         * @returns {boolean}
         */
        allowDeleteData (row) {
            return (row.childNum === undefined || row.childNum <= 0)
        },
        /**
         * 是否允许编辑
         **/
        allowEdit(row) {
            const codes = window.ENV.sysConfig.basinCode.replace(/\s+/g,"").split(',')
            return !codes.includes(row.code.replace(/\s+/g,""))
        },
        /**
         * 获取树结构当前数据
         * @param currentType {Object}
         * @param currentNode {Object}
         * @returns {boolean}
         */
        clickType (currentType, currentNode) {
            this.currentDataType.type = currentType.label
            this.currentDataType.node = currentNode
            PubSub.publish('treeNode:change', { currentType, currentNode })
            this.getData()
            return false
        },
        /**
         * 多选
         * @param val
         * @returns {string}
         */
        handleSelectionChange (val) {
            const selectedIds = []
            if (val.length < 1) {
                this.selectedRow = []
            }
            for (let i = 0; i < val.length; i++) {
                selectedIds.push(
                    val[i].id
                )
            }
            this.selectedRow = selectedIds
            return selectedIds.join(",")
        },
        /**
         * 点击删除河湖档案
         * @param data {?object}
         * @returns {boolean}
         */
        deleteRow (data) {
            const ids = data != null ? [data.row.id.toString()] : this.selectedRow
            if (ids.length === 0 || !ids) {
                this.$message({
                    message: "请先选择要删除的数据！",
                    type: "warning"
                })
                return false
            }
            this.$confirm("此操作将永久删除该数据, 是否继续?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            }).then(() => {
                this.tempCurrentNode = null
                this.$delete(Api.deleteArchivesData, ids, 'bims').then(response => {
                    window.localStorage.removeItem('basin')
                    // s后动干预树组件数据重新进行初始化
                    this.isrRefresh = true
                    responseMsg(response.success, "删除", this.getData)
                    setTimeout(() => {
                        this.isrRefresh = false
                    }, 500)
                })
            }).catch(() => { })
            return false
        },
        /**
         * 获取档案列表数据
         */
        async getData (flag) {
            if (/^[`~!#--%^&*()_+?,.\/;']/.test(this.queryValue)) {
                this.$message({ message: "不能以数据库特殊字符开头查询!", type: "error" })
                return
            }
            if (flag == "search") {
                this.currentPage = 1
            }
            const url = this.currentDataType.type == 'area' ? Api.getAreaArchivesList : Api.getBasinArchivesList
            const response = await this.$get(url, {
                id: this.currentDataType.node && this.currentDataType.node.id || -1,
                queryStr: this.queryValue,
                offset: this.currentPage - 1,
                limit: this.pageSize
            })
            this.tableData = response.entries
            this.tableData.forEach((item) => {
                item.editFlag = 1
                item.waterTypeLabel = waterType.get(item.waterType)
            })
            this.total = response.total
            const totalPageNumber = Math.ceil(this.total / this.pageSize)
            if (totalPageNumber < this.currentPage && this.total !== 0) {
                this.currentPage = totalPageNumber
                this.getData()
            } else if (this.total === 0) {
                this.currentPage = 1
            }
            return false
        },
        /**
         * pageSize变化
         * @param val
         * @returns {boolean}
         */
        handleSizeChange (val) {
            this.pageSize = val
            this.getData()
            return false
        },
        /**
         * 树结构数据
         * @param treeData
         */
        getTreeData (treeData) {
            if (this.tempCurrentNode) {
                this.$refs.tree.initPropsData(this.tempCurrentNode.id, this.tabType)
            }
            this.treeData = treeData
            PubSub.publish('treeNodeData:update', { treeData })
        },
        /**
         * 返回主页面
         */
        enterTablePage () {
            this.isrRefresh = true
            this.pageInfo = new PageInfo()
            this.currentRow = {}
            setTimeout(() => {
                this.isrRefresh = false
                this.getData()
            }, 100)
            // this.getData()
        },
        /**
         * 点击区域流域 
         * @param type 类型 
         */
        onClickTab(type) {
            this.tabType = type
        }
    },
    created () {
        waterType.set('A', '河流').set('G', '湖泊').set('B', '水库')
    }
}
</script>

<style scoped lang="stylus">

</style>
