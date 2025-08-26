<template lang="pug">
    el-scrollbar(class="dynamic-page fpi-scroll mg0" style="height:100%;")
        .factor.comm_bg_box(v-show="!isFormPage")
            .con()
                .header.flex
                    .flex
                        el-breadcrumb(class="crumbs")
                            el-breadcrumb-item {{stationName}}/设备信息
                        el-button(size="mini" @click="goBackList()" icon="el-icon-arrow-left" style="margin-left:32px") 返回列表
                    // 右侧的按钮
                    div()
                        el-button(size="mini" type="success"  @click="editRow()") 新增
                        el-button(size="mini" type="danger" @click="deleteRow()") 删除所选
                        el-button(size="mini" @click="getQrCode()" :disabled="qrCodeIng") {{qrCodeIngStr}}
                table-data(:dataFormat="tableColumn" :hasLoading="true" :allowEdit="allowEdit" :loading="isLoading"  :allowDeleteData="allowDeleteData" :tableData="tableData" @editRow="editRow" @deleteRow="deleteRow" :handleSelectionChange="handleSelectionChange" v-show="!isFormPage")
                    .search-items(slot="table-tools")
                        .search-item
                            el-input(v-model="query.queryStr" @blur="getData('search')"  @keyup.enter.native="getData('search')" placeholder="请输入设备名称" size="mini" suffix-icon="el-icon-search")
                    el-pagination(slot="table-pagination" @size-change="handleSizeChange" :current-page.sync="currentPage"
                        :page-size="pageSize"  layout="total, sizes, prev, pager, next, jumper" :total="total")
        div(class="comm_bg_box" v-show="isFormPage")
            fpi-lazy(time="200")
                component(:is='dynamicComponentName'  :isFormPage="isFormPage" :deviceTypeId="factoryId" :pageTitle="`${pageTitle}设备信息`"  @goBack="cancelFun" labelWidth="150" :formData="form" :routeQuery="routeQuery")
</template>

<script>
import TableHeader from "comp/table-page/TableHeader"
import TableData from "comp/table-page/TableData"
import { confirmDelete } from "script/utils/api-response"
import { getDetectionFactorDataById, deviceApi } from 'script/api'
import { QrCodeUtils } from "script/utils/QrCodeUtils"
import { dealCommonCode, queryCommonCode } from "script/utils/utils"
import DeviceDetail from "view/water-pollution/DeviceDetail"
const tableColumn = [
    { prop: "typeName", label: "设备类型" },
    { prop: "factorName", label: "监测因子" },
    { prop: "name", label: "设备名称" },
    { prop: "manufacturerName", label: "生产厂商" },
    { prop: 'upDataLength', label: '应上传数据组数' },
]
export default {
    name: "Device",
    components: { TableHeader, TableData, DeviceDetail },
    data () {
        return {
            qrCodeIng: false,
            qrCodeIngStr: '生成二维码',
            isLoading: true,
            routeQuery: {},
            stationName: '西新监测点',
            tableData: [],
            dynamicComponentName: 'DeviceDetail', // 动态注入识别类型详情
            pageTitle: '新增',
            apiUrl: '',
            query: {
                queryStr: ''
            },
            isFormPage: false,
            pageSize: 10,
            selectedIds: '',
            currentPage: 1,
            factoryId: '',
            total: 10,
            tableColumn: tableColumn,
            form: {},
            projectCategoryOptions: [],
            suitableObjectQueryOption: [],
            projectCategoryQueryOption: [],
            suitableObjectOptions: [],
            // 标准管理iframe地址
            iframeUrl: '',
            selectedRow: [],
            selectedRowList: [],
            typeOptions: [],
            manufacturerOptions: [],
        }
    },
    watch: {
        currentPage () {
            this.getData()
        }
    },
    created () {
        this.initComponent()
        this.initSelectOptions()
    },
    methods: {
        allowEdit(row) {
            return true
        },
        /**
         * 初始化select
         */
        initSelectOptions () {
            queryCommonCode(['9102', '9103'], 'wbw').then((res) => {
                this.typeOptions = dealCommonCode([res[0]])
                this.manufacturerOptions = dealCommonCode([res[1]])
                this.getData()
            })
        },
        /**
         * 关闭表单页时清除表单数据
         * @param obj
         */
        traversalObject (obj) {
            const that = this
            for (let a in obj) {
                this.$set(obj, a, '')
                a = null
                if (typeof (obj[a]) == "object") {
                    that.traversalObject(obj[a])
                }
            }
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
          * 添加、编辑因子
          * @param data {?object}
          * @returns {boolean}
          */
        async editRow (data) {
            this.dynamicComponentName = 'DeviceDetail'
            this.pageTitle = data ? '编辑' : '新增'
            this.factoryId = data ? data.row.id : ''
            Object.assign(this.form)
            this.isFormPage = !this.isFormPage
            return false
        },
        /**
          * 删除因子
          * @param data {?object}
          * @returns {boolean}
          */
        deleteRow (data) {
            const ids = data ? [data.row.id.toString()] : this.selectedRow
            if (ids.length < 1) {
                this.$message({
                    message: "请先选择要删除的数据！",
                    type: "warning"
                })
                return false
            }
            confirmDelete(deviceApi.delete, this.getData, ids, deviceApi.server)
            return false
        },
        /**
          * 获取因子标准（表格）
          * @param flag {any} ['search' | null | '']
          * @returns {boolean}
          */
        async getData (flag) {
            if (/^[`~!#--%^&*()_+?,.\/;']/.test(this.query.queryStr)) {
                this.$message({ message: "不能以数据库特殊字符开头查询!", type: "error" })
                return
            }
            if (flag == "search") {
                this.currentPage = 1
            }
            try {
                this.isLoading = true
                const response = await this.$get(deviceApi.get, {
                    siteCode: this.routeQuery.siteId,
                    accessCode: this.routeQuery.accessCode,
                    offset: this.currentPage - 1,
                    limit: this.pageSize,
                    queryStr: this.query.queryStr
                }, deviceApi.server)
                const tempData = response.entries
                tempData.forEach((item) => {
                    item.editFlag = 1
                    item.typeName = (() => {
                        try {
                            return this.typeOptions.find(item1 => {
                                return item1.value == item.equipmentType
                            }).label
                        }catch (e) {
                            return '--'
                        }
                    })()
                    item.manufacturerName = (() => {
                        try {
                            return this.manufacturerOptions.find(item1 => {
                                return item1.value == item.manufacturer
                            }).label
                        }catch (e) {
                            return '--'
                        }
                    })()
                })
                this.tableData = tempData
                this.isLoading = false
                this.total = response.total
                const totalPageNumber = Math.ceil(this.total / this.pageSize)
                if (totalPageNumber < this.currentPage && this.total !== 0) {
                    this.currentPage = totalPageNumber
                    this.getData()
                } else if (this.total === 0) {
                    this.currentPage = 1
                }
            }catch (e) {
                this.isLoading = false
            }
            
        },
        /**
          * @description: 获取当期因子的详情信息
          * @return: Promise<Object>
          */
        async getDataById (data) {
            const res = await this.$get(`${getDetectionFactorDataById}/data.row.id`)
            if (res.id) return res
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
          * 多选
          * @param val
          * @returns {string}
          */
        handleSelectionChange (val) {
            this.selectedRowList = val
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
          * @description: 关闭表单页面
          * @param {type}
          * @return:
          */
        cancelFun () {
            this.isFormPage = false
            this.factoryId = ''
            this.getData()
        },
        /**
          * 测试二维码
          */
        async testQrCodeUtils() {
            const qrCodeUtils = new QrCodeUtils(true, {}, { width: 128, height: 128, colorDark: "#f60", colorLight: "#ccc", correctLev: 0 })
            const qrCode = await qrCodeUtils.render()
            const str = await qrCodeUtils.qrCodeToBase64Img(qrCode)
            const list = [
                {
                    siteName: '西新监测点',
                    fileName: '五参数分析仪',
                    id: '222',
                    value: 'data:image/png;base64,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',
                }
            ]
            const ss = await qrCodeUtils.downLoadMultipleQrCode(list)
            console.log(ss)

        },
        /**
         * 获取监测点的设备
         * @return {Promise<void>}
         */
        async getQrCode() {
            if(this.selectedRowList.length <= 0) {
                this.$message.warning('请先选择设备')
                return 
            }
            this.qrCodeIngStr = '生成中'
            this.qrCodeIng = true
            const qrCodeUtils = new QrCodeUtils(true, {}, { width: 128, height: 128, colorDark: "#000000", colorLight: "#ccc", correctLev: 0 })
            const list = this.selectedRowList
            const qrCodeList = list.map((item) => {return item.id})
            console.log(qrCodeList)
            try {
                const res = await this.$post(deviceApi.qrCode, qrCodeList, deviceApi.server)
                console.log(res)
                if (qrCodeList.length === 1) {
                    const str = Array.isArray(res) && res.length === 1 ? res[0].qrCode : ''
                    const name =  Array.isArray(res) && res.length === 1 ? res[0].typeName : ''
                    this.qrCodeIngStr = '生成二维码'
                    this.qrCodeIng = false
                    if (str && name) {
                        const result = await qrCodeUtils.downLoadAloneQrCode(str, name)
                        if (!result) {
                            throw new Error('当前设备暂无二维码')
                        }
                    } else {
                        console.log(888)
                        throw new Error('当前设备暂无二维码')
                    }
                } else if (qrCodeList.length > 1) {
                    if (Array.isArray(res) && res.length > 0) {
                        const list = []
                        res.forEach((item) => {
                            if (item.qrCode) {
                                list.push({ fileName: `${this.stationName}${item.typeName}(${item.appearanceNo})`, value: item.qrCode, id: item.id })
                            }
                        })
                        const result = await qrCodeUtils.downLoadMultipleQrCode(list)
                        this.qrCodeIngStr = '生成二维码'
                        this.qrCodeIng = false
                        if (!result) {
                            console.warn('二维码编码失败，请稍后再试')
                        }
                    }else {
                        console.log('二维码编码失败，请稍后再试')
                    }
                    this.qrCodeIng = false
                }
            }catch (e) {
                console.log(e)
                this.qrCodeIngStr = '生成二维码'
                this.qrCodeIng = false
                this.$message.warning('二维码编码失败，请稍后再试')
            }
        },

        /**
         * 退回监测点列表
         * @return {Promise<void>}
         */
        async goBackList() {
            const query = this.$route.query
            if (query.currentPage || (query.treeType && query.treeId)) {
                this.$router.push( {
                    path: '/water-pollution/DrainOutlet',
                    query: {
                        treeId: query.treeId,
                        treeType: query.treeType,
                        currentPage: query.currentPage ? query.currentPage : 0
                    }
                })
            } else {
                this.$router.push( { path: '/water-pollution/DrainOutlet' })
            }
            
        },
        /**
         * 初始化组件内部数据
         */
        initComponent() {
            const query = this.$route.query
            this.stationName = query.siteName || '--'
            this.routeQuery = query
        }
    }
}
</script>

<style scoped lang="stylus">
>>>.el-scrollbar__view
    height 100%
    // margin-top 16px
.factor
    width 100%
    box-sizing border-box
    height 100%
    padding 0 16px
    .search-items 
        margin 16px 0
.comm_bg_box
    margin-top 16px
    border-radius 4px 4px 0px 0px
    background #ffffff
    width 100%
    box-sizing border-box
</style>