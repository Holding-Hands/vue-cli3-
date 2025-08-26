<template lang="pug">
    div(class="content-page mg0")
        div.comm_content_header
            h3.comm_content_header_title {{isFormPage?pageTitle:''}}取水口
                el-button.comm_back(v-show="isFormPage" size="mini" icon="el-icon-arrow-left"  @click="goBack()") 返回
            div.comm_content_btns(v-show="!isFormPage")
                el-button(size="mini" type="success" @click="editRow()") 新增
                el-button(size="mini" type="danger" @click="deleteRow()") 删除
        div.comm_content_div
            div.comm_filter_div(v-show="!isFormPage")
                div.comm_filter_items
                    //- ul.comm_filter_item
                    //-     li.comm_filter_item_li(v-for='(item, index) in tabs' :key="index" :class="selectedTab.label === item.label ? 'active' : ''" @click.stop="clickTabType(item,index)") {{item.value}}
                    select-type-btn(@clickTabType="clickTabType")
                    .comm_filter_item
                         el-input(v-model="queryValue" @blur="getData('search')"  @keyup.enter.native="getData('search')" placeholder="请输入取水口名称" size="mini" suffix-icon="el-icon-search")
                div.comm_filter_items
                    el-button(size="mini" @click='downTemplate()') 模版下载
                    el-upload.upload_file(:http-request="importExcel" :on-change='importChange' :action="uploadUrl" :on-success="uploadSuccess" :before-upload="beforeUploadImport" :accept="importAccept")
                        el-button(size="mini") 导入
                    el-button(size="mini" @click='excelTemplate()') 导出
            side-layout(v-show="!isFormPage")
                div(slot="fpi-left" class="tree-div" )
                    administrative-basin(@clickType="clickType" ref="leftTreeRef" :isShowRoot="false" :isShowTab="false" @emitTreeData="getTreeData" :tabs="tabs")
                div(slot="fpi-right" style="padding:0 0 0 16px;")
                    div.el_table_no_border
                        //- table-header(title="水闸" @editRow="editRow" @deleteRow="deleteRow")
                        table-data(:dataFormat="tableColumn" :customTable="true"  key="25998" :tableData="tableData" :allowDeleteData="allowDeleteData" :handleSelectionChange="handleSelectionChange" @editRow="editRow" @deleteRow="deleteRow")
                            div(slot="custom-table")
                                el-table(:data="tableData" border size="mini" ref="dataTable" @selection-change="handleSelectionChange")
                                    el-table-column(type="selection" width="50" align="center")
                                    template(v-for="item in tableColumn")
                                        el-table-column(:label="item.label" :prop="item.prop" :width="item.width" align="center" )
                                            template(slot-scope="scope")
                                                template(v-if="item.prop=='regionId'")
                                                   div(v-if="allregiondata.length>0" v-text="comRegionName(allregiondata,scope.row[item.prop])")
                                                template(v-else-if="item.prop=='watershedId'")
                                                   div(v-if="allwaterdata.length>0" v-text="comRegionName(allwaterdata,scope.row[item.prop])")
                                                template(v-else-if="item.prop=='waterworksId'")
                                                   div(v-if="waterFactorParams.length>0" v-text="comWaterName(scope.row[item.prop])")
                                                template(v-else)
                                                    div() {{scope.row[item.prop]}}
                                    el-table-column(label="操作"  align="center" width="160")
                                        template( slot-scope="scope")
                                            a(class="operate edit" @click="editRow(scope)") 编辑
                                            a(class="operate delete" @click="deleteRow(scope)") 删除        
                            el-pagination(slot="table-pagination" @size-change="handleSizeChange" :current-page.sync="currentPage"
                            :page-size="pageSize"  layout="total, sizes, prev, pager, next, jumper" :total="total")
            fpi-lazy(time="200" :style="{height: isFormPage? '100%': 'auto'}")
                el-scrollbar(style="height:100%;" class="fpi-scroll")
                    component(ref="refAdd" is="WaterIntakeAdd" :pageInfo="pageInfo" :currentDataType="currentDataType" @page:back="enterTablePage"  v-show="isFormPage" class="" style="height: 100%")
</template>

<script>
import PubSub from 'pubsub-js'
import Qs from 'qs'
import { waterIntakeApi as Api, waterworksApi } from 'script/api'
import { confirmDelete,responseMsg } from "script/utils/api-response"
import AdministrativeBasin from "view/common/AdministrativeBasin"
import WaterIntakeAdd from "./components/WaterIntakeAdd"
import { PageInfo } from "entries/common"
import { queryCommonCode } from "../../scripts/utils/utils"
import { getRegionData, getWateredData } from 'script/api'   // 水系和区域请求地址
import { getAllRegionData, getAllWaterData } from 'script/utils/comm.js' 
import dataMixins from "script/utils/dataMixins.js"   // 混入  
const tableColumn = [
    { prop: "name", label: "取水口名称" },
    { prop: "code", label: "编码", },
    { prop: "regionId", label: "所属区划" },
    { prop: "watershedId", label: "所属水系" },
    { prop: "waterworksId", label: "所属水厂" },
]
export default {
    name: "WaterIntake",
    mixins: [dataMixins],
    components: { AdministrativeBasin, WaterIntakeAdd },
    data () {
        return {
            tabs: [{  //  左侧数组件数据
                label: 'area',
                value: '区域',
                show: true,
                api: getRegionData
            },{
                label: 'basin',
                value: '流域',
                show: true,
                api: getWateredData,
            }],
            selectedTab: {
                label: 'area',
                value: '区域',
                show: true,
                api: getRegionData
            },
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
            // pageTitle: '新增',
            buttonItems: [{ label: '行政', value: 0 }, { label: '水系', value: 1 }],
            form: {
                monitoringMethods: 1, // 检测方式
                regionId: '',
                watershedId: ''
            },
            selectedRow: [],
            oldCode: '',
            pageInfo: new PageInfo(),
            outfallOptions: null,
            waterFactorParams: [], //所属水厂数据
            uploadUrl: '', // 文件上传地址
            importFile: {},  // 导入文件
        }
    },
    created() {
        if (this.$route.query.currentPage) {
            this.currentPage = Number(this.$route.query.currentPage)
        }
    },
    mounted() {
        this.uploadUrl = this.globalConfig.domain + '/wgms-base-server/dataOperate/waterIntake/import'
    },
    computed: {
        isFormPage () {
            return !(this.pageInfo.pageFlag === 1)
        },
        /**
         * @name: pageTitle
         * @test: test font
         * @msg: 标题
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
        /**
         * @name: comWaterName
         * @test: test font
         * @msg: 计算水厂名称
         * @param {*}
         * @return {*}
         */
        comWaterName() {
            return (id)=>{
                let returnName = ''
                if(id != undefined) {
                    this.waterFactorParams.forEach(item=>{
                        if(item.id === id) {
                            returnName = item.name
                        }
                    })
                }
                return returnName
            }
        }
    },
    watch: {
        currentPage (val, oldVal) {
            this.getData()
        }
    },
    methods: {
        /**
         * @name: downTemplate
         * @test: test font
         * @msg: 下载模版
         * @param {*}
         * @return {*}
         */
        downTemplate() {
            let url = this.globalConfig.domain + '/wgms-base-server/dataOperate/waterIntake/template'
            window.open(url)
        },
        /**
         * @name: excelTemplate
         * @test: test font
         * @msg: 导出
         * @param {*}
         * @return {*}
         */
        excelTemplate() {
            let url = this.globalConfig.domain + '/wgms-base-server/dataOperate/waterIntake/download?' + Qs.stringify({
                queryStr: this.queryValue,
                treeType: this.currentDataType.type == 'area' ? 1 : 0,
                treeId: this.currentDataType.node.id || -1
            })
            window.open(url)
        },
        // 文件变化
        importChange(file) {
            this.importFile = file.raw
        },
        // 导入
        importExcel() {
            let info = this
            let formData = new FormData()
            formData.append("file", this.importFile)
            this.$post(this.uploadUrl, formData).then(res => {
                if(res.success) {  // 成功
                    responseMsg(
                        res.success,
                        '导入'
                    )
                    info.getData()
                }else {  // 导入错误提示，把错误信息一行行展示
                    let data = (res.data && Array.isArray(res.data)) ? res.data : []
                    data.unshift(res.msg)
                    let newDatas = [], h = this.$createElement
                    for (let i in data) {
                        newDatas.push(h('p', null, data[i]))
                    }
                    this.$message({
                        showClose: true,
                        message: h('div', null, newDatas),
                        type: "error",
                        // duration: '3500'
                        duration: 0,
                    })
                }
            })
        },
        /**
         * @name: uploadSuccess
         * @test: test font
         * @msg: 上传成功
         * @param {*}
         * @return {*}
         */
        uploadSuccess(res, file) {
            console.log(res,file)
        },
        /**
         * @name: goBack
         * @test: test font
         * @msg: 返回
         * @param {*}
         * @return {*}
         */
        goBack() {
            this.$refs.refAdd.goBack()
        },
        /**
         * @name: clickTabType
         * @test: test font
         * @msg: 切换tab
         * @param {*}
         * @return {*}
         */
        clickTabType(item,index) {
            this.selectedTab = item
            this.$refs.leftTreeRef.clickTreeType(item,index)
        },
        /**
         * 获取公共代码 310 :排污口类型
         */
        async initComponentData () {
            const codeMap = new Map().set('310', 'outfallOptions')
            const selectOptions = await queryCommonCode([310])
            if (selectOptions.length > 0) {
                for (let i = 0; i < selectOptions.length; i++) {
                    const field = codeMap.get(selectOptions[i].code)
                    this[field] = selectOptions[i].dates.map((item, index) => {
                        return {
                            ...item,
                            value: item.code,
                            label: item.name
                        }
                    })
                }
            }
            return selectOptions
        },
        /**
         * 编辑档案/新增档案
         * @param row {Object} 行数据
         */
        editRow (row) {
            const data = row
            const currentNode = this.currentDataType
            PubSub.publish('formPage:enter', { treeData: this.treeData, other: row })
            this.pageInfo = new PageInfo({ pageFlag: 2, addPageFlag: row ? 2 : 1, query: { currentNode, treeData: this.treeData, row: row } })
        },
        /**
         * 当前行是否可删除
         * @param row {object}
         * @returns {boolean}
         */
        allowDeleteData (row) {
            return true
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
            this.getWaterWorkData()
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
                selectedIds.push(val[i].id)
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
            confirmDelete(Api.delete, this.getData, ids)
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
            if (!(/^(\/)/.test(Api.list))) {
                return false
            }
            let response = null
            if (!this.outfallOptions) {
                await this.initComponentData()
            }
            try {
                response = await this.$get(Api.list, {
                    offset: this.currentPage - 1,
                    limit: this.pageSize,
                    queryStr: this.queryValue,
                    treeType: this.currentDataType.type == 'area' ? 1 : 0,
                    treeId: this.currentDataType.node.id || -1
                })
            } catch (e) {
                response = {
                    entries: [],
                    total: 0
                }
            }
            this.tableData = response.entries
            // this.tableData.forEach((item)=>{
            //     this.$set(item,'regionName',this.comRegionName(this.allregiondata,item.regionId))
            //     this.$set(item,'watershedName',this.comRegionName(this.allwaterdata,item.watershedId))
            // })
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
            this.treeData = treeData
            PubSub.publish('treeNodeData:update', { treeData })
            this.pathQueryInit()
        },
        /**
         * 返回主页面
         */
        enterTablePage () {
            this.pageInfo = new PageInfo()
            this.getData()
        },
        /**
         * 是否存在其他页面传递的参数（treeId   treeType）
         */
        pathQueryInit() {
            const query = this.$route.query
            if (query.currentPage || (query.treeId && query.treeType)) {
                this.$nextTick(() => {
                    this.$refs.leftTreeRef.initPropsData(query.treeId, query.treeType)
                    // this.$set(this, 'currentPage', Number(query.currentPage))
                })
            }
        },
        /**
         * @name: getWaterWorkData
         * @test: test font
         * @msg: 获取水厂接口
         * @param {*}
         * @return {*}
         */
        async getWaterWorkData() {
            let response = null
            try {
                response = await this.$get(waterworksApi.list, {
                    treeType: this.currentDataType.type == 'area' ? 1 : 0,
                    // treeId: this.currentDataType.node.id || -1,
                    treeId: -1,
                })
            } catch (e) {
                response = {
                    entries: [],
                    total: 0
                }
            }
            this.waterFactorParams = response.entries
        }
    }
}
</script>

<style scoped lang="stylus">
.upload_file
    >>>.el-upload-list
        display none
</style>
