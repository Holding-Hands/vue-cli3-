<template lang="pug">
    div(class="content-page mg0")
        div.comm_content_header
            h3.comm_content_header_title {{isFormPage?pageTitle:''}}河道监测点
                el-button.comm_back(v-show="isFormPage" size="mini" icon="el-icon-arrow-left"  @click="goBack()") 返回
            div.comm_content_btns(v-show="!isFormPage")
                el-button(size="mini" type="success" @click="editRow()") 新增
                el-button(size="mini" type="danger" @click="deleteRow()") 删除
        div.comm_content_div
            div.comm_filter_div(v-show="!isFormPage")
                div.comm_filter_items
                    select-type-btn(@clickTabType="clickTabType")
                    div.comm_filter_item
                        //- el-select.monitors-select(placeholder="控制级别" slot='prepend' v-model='controlLevel')
                        //-     el-option(v-for="item in controlLevelItems"
                        //-         :key="item.id"
                        //-         :label="item.name"
                        //-         :value="item.code" style="width:160px")
                        el-select.monitors-select(placeholder="控制级别" slot='prepend' v-model="controlLevel"  @change="changeControlLevel")
                            el-option(v-for="item in controlLevelOption" :label="item.name" :value="item.code" :key="item.id")
                    div.comm_filter_item
                        el-select.monitors-select(placeholder="监测方式" slot='prepend' v-model="monitoringMethods" @change="changeControlMethods")
                            el-option(v-for="item in monitoringModeItems"
                                :key="item.label"
                                :label="item.label"
                                :value="item.value")
                    .comm_filter_item
                         el-input(v-model="queryValue" @blur="getData('search')"  @keyup.enter.native="getData('search')" placeholder="请输入名称" size="mini" suffix-icon="el-icon-search")
                div.comm_filter_items
                    el-button(size="mini" @click='downTemplate()') 模版下载
                    el-upload.upload_file(:http-request="importExcel" :on-change='importChange' :action="uploadUrl" :on-success="uploadSuccess" :before-upload="beforeUploadImport" :accept="importAccept")
                        el-button(size="mini") 导入
                    el-button(size="mini" @click='excelTemplate()') 导出
            side-layout(v-show="!isFormPage")
                div(slot="fpi-left" class="tree-div" )
                    administrative-basin(@clickType="clickType" ref="leftTreeRef" :isShowRoot="false" :isShowTab="false" @emitTreeData="getTreeData" )
                div(slot="fpi-right" style="padding:0 0 0 16px;")
                    div.el_table_no_border
                        //- table-header(title="河道整治监测点" @editRow="editRow" @deleteRow="deleteRow")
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
                                                template(v-else-if="item.prop=='monitoringMethods'")
                                                   div(v-text="scope.row[item.prop]==1?'手工监测':'自动监测'")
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
                    component(ref="refAdd" is="RiverMonitoringAdd" :pageInfo="pageInfo" :controlLevel="controlLevelOption" :currentDataType="currentDataType" @page:back="enterTablePage"  v-show="isFormPage" class="" style="height: 100%")
</template>

<script>
import PubSub from "pubsub-js"
import Qs from "qs"
import { riverMonitorApi as Api } from "script/api"
import { confirmDelete, responseMsg } from "script/utils/api-response"
import AdministrativeBasin from "view/common/AdministrativeBasin"
import RiverMonitoringAdd from "./components/RiverMonitoringAdd" // 新增或者编辑河道监测组件
import { PageInfo } from "entries/common"
import { queryCommonCode } from "../../scripts/utils/utils"
import { getRegionData, getWateredData } from "script/api" // 水系和区域请求地址
import dataMixins from "script/utils/dataMixins.js" // 混入
const tableColumn = [
    { prop: "name", label: "监测点名称" },
    { prop: "code", label: "监测点编码" },
    { prop: "regionId", label: "所属区划" },
    { prop: "watershedId", label: "所属水系" },
    { prop: "monitoringMethods", label: "监测方式" },
    { prop: "controlLevel", label: "控制级别" }
]
export default {
    name: "RiverMonitoring",
    mixins: [dataMixins],
    components: { AdministrativeBasin, RiverMonitoringAdd },
    data() {
        return {
            tabs: [
                {
                    //  左侧数组件数据
                    label: "area",
                    value: "区域",
                    show: true,
                    api: getRegionData
                },
                {
                    label: "basin",
                    value: "流域",
                    show: true,
                    api: getWateredData
                }
            ],
            selectedTab: {
                label: "area",
                value: "区域",
                show: true,
                api: getRegionData
            },
            treeData: null,
            tableColumn: tableColumn,
            tableData: [],
            // 但前树节点
            currentDataType: {
                node: {},
                label: ""
            },
            pageSize: 10,
            currentPage: 1,
            queryValue: "",
            total: 0,
            // pageTitle: '新增',
            buttonItems: [
                { label: "行政", value: 0 },
                { label: "水系", value: 1 }
            ],
            form: {
                monitoringMethods: 1, // 检测方式
                regionId: "",
                watershedId: ""
            },
            selectedRow: [],
            oldCode: "",
            pageInfo: new PageInfo(),
            outfallOptions: null,
            controlLevelOption: [], // 控制级别查询类型数据
            controlLevel: null, // 查询确认控制级别查询类型
            monitoringModeItems: [
                //  监测方式查询类型数据
                { label: "全部监测方式", value: "" },
                { label: "手工监测", value: 1 },
                { label: "自动监测", value: 0 }
            ],
            monitoringMethods: null, //查询确认监测方式查询类型
            uploadUrl: "", // 文件上传地址
            importFile: {} // 导入文件
        }
    },
    created() {
        this.getControlLevel() // 控制级别
        if (this.$route.query.currentPage) {
            this.currentPage = Number(this.$route.query.currentPage)
        }
    },
    mounted() {
        this.uploadUrl =
            this.globalConfig.domain +
            "/wgms-base-server/dataOperate/riverMonitoringPoint/import"
        this.getItemsInit() // 初始化控制级别下拉数据
    },
    computed: {
        isFormPage() {
            return !(this.pageInfo.pageFlag === 1)
        },
        pageTitle() {
            if (this.pageInfo.addPageFlag === 1) {
                return "新增"
            } else {
                return "编辑"
            }
        }
    },
    watch: {
        currentPage(val, oldVal) {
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
            let url =
                this.globalConfig.domain +
                "/wgms-base-server/dataOperate/riverMonitoringPoint/template"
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
            let url =
                this.globalConfig.domain +
                "/wgms-base-server/dataOperate/riverMonitoringPoint/download?" +
                Qs.stringify({
                    queryStr: this.queryValue,
                    treeType: this.currentDataType.type == "area" ? 1 : 0,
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
                if (res.success) {
                    // 成功
                    responseMsg(res.success, "导入")
                    info.getData()
                } else {
                    // 导入错误提示，把错误信息一行行展示
                    let data =
                        res.data && Array.isArray(res.data) ? res.data : []
                    data.unshift(res.msg)
                    let newDatas = [],
                        h = this.$createElement
                    for (let i in data) {
                        newDatas.push(h("p", null, data[i]))
                    }
                    this.$message({
                        showClose: true,
                        message: h("div", null, newDatas),
                        type: "error",
                        // duration: '3500'
                        duration: 0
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
            console.log(res, file)
        },
        /**
         * @name: getItemsInit
         * @test: test font
         * @msg:
         * @param {*}
         * @return {*}
         */
        async getItemsInit() {
            // this.controlLevelItems = data.length>0 ? data[0].dates : []
            // this.controlLevelItems.unshift({
            //     code: "",
            //     comment: "",
            //     id: "500",
            //     name: "全部",
            // })
        },
        /**
         * @name: getControlLevel
         * @test: test font
         * @msg: 获取控制级别数据
         * @param {*}
         * @return {*}
         */
        async getControlLevel() {
            const res = await this.$get(
                "commonCode/queryCommonCode",
                {
                    categoryCodes: 9018
                },
                "wbw"
            )
            const tempRes = res && res[0].dates ? res[0].dates : []
            this.controlLevelOption = tempRes
            this.controlLevelOption.unshift({
                name: "全部控制级别",
                code: "",
                id: "all"
            })
        },
        /**
         * @name: changeControlLevel
         * @test: test font
         * @msg: 选择控制级别
         * @param {*}
         * @return {*}
         */
        changeControlLevel() {
            this.currentPage = 1
            this.getData()
        },
        /**
         * @name: changeControlMethods
         * @test: test font
         * @msg: 监测方式选择
         * @param {*}
         * @return {*}
         */
        changeControlMethods() {
            this.currentPage = 1
            this.getData()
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
        clickTabType(item, index) {
            this.selectedTab = item
            this.$refs.leftTreeRef.clickTreeType(item, index)
        },
        /**
         * 获取公共代码 310 :排污口类型
         */
        async initComponentData() {
            const codeMap = new Map().set("310", "outfallOptions")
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
        editRow(row) {
            const data = row
            const currentNode = this.currentDataType
            PubSub.publish("formPage:enter", {
                treeData: this.treeData,
                other: row
            })
            this.pageInfo = new PageInfo({
                pageFlag: 2,
                addPageFlag: row ? 2 : 1,
                query: { currentNode, treeData: this.treeData, row: row }
            })
        },
        /**
         * 当前行是否可删除
         * @param row {object}
         * @returns {boolean}
         */
        allowDeleteData(row) {
            return true
        },
        /**
         * 获取树结构当前数据
         * @param currentType {Object}
         * @param currentNode {Object}
         * @returns {boolean}
         */
        clickType(currentType, currentNode) {
            this.currentDataType.type = currentType.label
            this.currentDataType.node = currentNode
            PubSub.publish("treeNode:change", { currentType, currentNode })
            this.getData()
            return false
        },
        /**
         * 多选
         * @param val
         * @returns {string}
         */
        handleSelectionChange(val) {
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
        deleteRow(data) {
            const ids =
                data != null ? [data.row.id.toString()] : this.selectedRow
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
        async getData(flag) {
            if (/^[`~!#--%^&*()_+?,.\/;']/.test(this.queryValue)) {
                this.$message({
                    message: "不能以数据库特殊字符开头查询!",
                    type: "error"
                })
                return
            }
            if (flag == "search") {
                this.currentPage = 1
            }
            if (!/^(\/)/.test(Api.list)) {
                return false
            }
            let response = null
            if (!this.outfallOptions) {
                console.log(222)
                await this.initComponentData()
            }
            try {
                response = await this.$get(Api.list, {
                    offset: this.currentPage - 1,
                    limit: this.pageSize,
                    queryStr: this.queryValue,
                    treeType: this.currentDataType.type == "area" ? 1 : 0,
                    treeId: this.currentDataType.node.id || -1,
                    controlLevel: this.controlLevel, // 控制级别
                    monitoringMethods: this.monitoringMethods // 监测方式
                })
            } catch (e) {
                response = {
                    entries: [],
                    total: 0
                }
            }
            this.tableData = response.entries
            // this.tableData.forEach((item) => {
            //     item.editFlag = 1
            //     item.outfallLabel = this.outfallOptions.find((t, index) => {
            //         return t.value === item.type
            //     }).label || '--'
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
        handleSizeChange(val) {
            this.pageSize = val
            this.getData()
            return false
        },
        /**
         * 树结构数据
         * @param treeData
         */
        getTreeData(treeData) {
            this.treeData = treeData
            PubSub.publish("treeNodeData:update", { treeData })
            this.pathQueryInit()
        },
        /**
         * 返回主页面
         */
        enterTablePage() {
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
                    this.$refs.leftTreeRef.initPropsData(
                        query.treeId,
                        query.treeType
                    )
                    // this.$set(this, 'currentPage', Number(query.currentPage))
                })
            }
        }
    }
}
</script>

<style scoped lang="stylus">
.upload_file
    >>>.el-upload-list
        display none
</style>
