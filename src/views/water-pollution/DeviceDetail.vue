<style lang="stylus" scoped>
    @import '~style/customStyle/form-add-edit.styl'
    @import '~style/customStyle/section-form.styl'
    .table-input-class
        >>>.el-input
                width 155px !important
</style>
<template lang="pug">
    el-scrollbar( style="height:100%;" class="fpi-scroll mg0")
        .container
            form-page-head(:pageTitle="pageTitle" @goBack="goBack")
            .form
                el-form( :model="ruleForm"  ref="form" :rules="rules" label-width = "160px" class="input-width form-con")
                    el-row(type="flex" justify="space-around" :gutter="0" style="margin: 32px 0 0 0; width: 100%")
                        el-col(:span="24" style="z-index: 10;display: flex;")
                            .head-line 基本信息
                            .line    
                    el-form-item(label="设备类型：" prop="type")
                        el-select.nomal_width(v-model="ruleForm.type" :disabled="pageTitle.indexOf('编辑') > -1" filterable class="input-class")
                            el-option(v-for="(item, index) in typeOptions"  :key="index" :value="item.value" :label="item.label")
                    el-form-item(label="设备型号：" prop="equipmentTypeCode")
                        el-select.nomal_width(v-model="ruleForm.equipmentTypeCode" :disabled="(pageTitle.indexOf('编辑') > -1) || (!ruleForm.type)" filterable :clearable="true" class="input-class")
                            el-option(v-for="(item, index) in equipmentModelOptions"  :key="index" :value="item.id" :label="item.code")
                    el-form-item(label="设备名称：" prop="name")
                        el-input.nomal_width(v-model="ruleForm.name" size="mini" class="disable-white-back" :disabled="true" placeholder="")
                    el-form-item(label="生产厂商：" prop="manufacturer")
                        // el-input.nomal_width(v-model="ruleForm.manufacturer" class="disable-white-back"  :disabled="true" size="mini" placeholder="")
                        el-select.nomal_width(v-model="ruleForm.manufacturer" placeholder="" disabled class="disable-white-back-table1" filterable)
                            el-option(v-for="(item, index) in manufacturerOptions"  :key="index" :value="item.value" :label="item.label")
                    // el-form-item(label="设备编码：" prop="equipmentCode")
                    //     el-input.nomal_width(v-model="ruleForm.equipmentCode" size="mini" placeholder="请输入设备编码")
                    el-form-item(label="出厂编号：" prop="appearanceNo")
                        el-input.nomal_width(v-model="ruleForm.appearanceNo" size="mini" placeholder="请输入出厂编号")
                    // el-form-item(label="方法原理：" prop="methodPrinciple")
                    //     el-input.nomal_width(v-model="ruleForm.methodPrinciple" size="mini" placeholder="请输入方法原理")
                    el-form-item(label="设备服役状态：" prop="isUse" required)
                        el-radio-group(v-model="ruleForm.isUse" size="mini"  style="width: 320px")
                            el-radio(:label="true") 在用
                            el-radio(:label="false") 停用
                    el-form-item(label="支持远程质控：" prop="isRemote" required)
                        el-radio-group(v-model="ruleForm.isRemote" size="mini"  style="width: 320px")
                            el-radio(:label="true") 是
                            el-radio(:label="false") 否       
                    el-form-item(label="是否上传数据：" prop="isUpData" required)
                        el-radio-group(v-model="ruleForm.isUpData" size="mini"  style="width: 320px")
                            el-radio(:label="true") 是
                            el-radio(:label="false") 否    
                
                    el-row(:span="24" v-if="ruleForm.isUpData")
                        el-form-item(label="监测周期：" prop="monitorCycle")
                            el-select.nomal_width(v-model="ruleForm.monitorCycle" class="input-class")
                                el-option(v-for="(item, index) in monitorCycleOptions"  :key="index" :value="item.value" :label="item.label")
                    
                    el-form-item(label="应上传数据组数：" prop="upDataLengthNum")
                        el-input.nomal_width(style="width: 320px" v-model="upDataLengthNum" size="mini" class="disable-white-back" :disabled="true" placeholder="")
                        
                    el-form-item(label="整点监测时间：" prop="upDataLength" v-if="ruleForm.isUpData  && ruleForm.monitorCycle === 'cycle'")
                        el-checkbox(:indeterminate="isIndeterminate" v-model="checkAll1" @change="handleCheckAllChange") 全部
                        el-checkbox-group(v-model="ruleForm.upDataLength" @change="handleCheckedCitiesChange")
                            el-checkbox(v-for="(item, index) in timeSelectList" :label="item.label" :key="index") {{item.value}}
                    el-row(:style="{width: tableWidth, margin: '0 auto'}")
                        el-form-item(prop="factorInfo" label-width="0")
                            el-table(:data="ruleForm.factorInfo" border style="width: 100%")
                                el-table-column(prop="name" align="center" label="监测因子")
                                el-table-column(prop="lowLimit" align="center" label="检出下限")
                                    template( slot-scope="scope")
                                        el-input(v-model="scope.row.lowLimit"  :disabled="true" class="disable-white-back-table"  style="width: 155px"  size="mini")
                                el-table-column(prop="highLimit" align="center" label="检出上限")
                                    template( slot-scope="scope")
                                        el-input(v-model="scope.row.highLimit"  :disabled="true" class="disable-white-back-table"  style="width: 155px"   size="mini")
                                el-table-column(prop="unit" align="center" label="计量单位")
                                    template( slot-scope="scope")
                                        el-select(v-model="scope.row.unit" placeholder="" :disabled="true" style="width: 155px" filterable :clearable="true" class="table-input-class disable-white-back-table")
                                            el-option(v-for="(item, index) in initMeasureUnitList"  :key="index" :value="item.name" :label="item.name")
                                el-table-column(prop="lowLimit" align="center" label="方法原理")
                                    template( slot-scope="scope")
                                        el-select(v-model="scope.row.methodAndPrinciple"  :disabled="true" class="table-input-class disable-white-back-table" filterable placeholder=""  style="width: 155px"   size="mini")
                                            el-option(v-for="(item, index) in methodAndPrincipleOptions"  :key="index" :value="item.value" :label="item.label")
                    el-row(type="flex" justify="space-around" :gutter="0" style="margin: margin: 32px 0 0 0; width: 100%")
                        el-col(:span="24" style="z-index: 10;display: flex;margin-top: 16px;")
                            .head-line 安装调试
                            .line
                    el-form-item(label="出厂日期：" prop="manufactureTime")
                        el-date-picker.nomal_width(size="mini" v-model="ruleForm.manufactureTime" :picker-options="pickerTimeOptions" value-format="timestamp" clearable :editable="false" type="date" placeholder="请选择出厂日期")
                    el-form-item(label="安装日期：" prop="installationTime")
                        el-date-picker.nomal_width(size="mini" v-model="ruleForm.installationTime" :picker-options="pickerTimeOptions" value-format="timestamp" clearable :editable="false" type="date" placeholder="请选择安装日期")
                    el-form-item(label="调试日期：" prop="debugTime")
                        el-date-picker.nomal_width(size="mini" v-model="ruleForm.debugTime" :picker-options="pickerTimeOptions" value-format="timestamp" clearable :editable="false" type="date" placeholder="请选择调试日期")
                    el-form-item(label="调试完成日期：" prop="debugOverTime")
                        el-date-picker.nomal_width(size="mini" v-model="ruleForm.debugOverTime" :picker-options="pickerTimeOptions" value-format="timestamp" clearable :editable="false" type="date" placeholder="请选择调试完成日期")
                    el-form-item(label="安装调试说明：" prop="installationDetail" style="flex: 1")
                        el-input.nomal_width(v-model="ruleForm.installationDetail" size="mini" placeholder="请输入安装调试说明")
                    el-row(type="flex" justify="space-around" :gutter="0" style="margin: 32px 0 0 0; width: 100%")
                        el-col(:span="24" style="z-index: 10;display: flex;")
                            .head-line 验收监测
                            .line
                    el-form-item(label="验收时间：" prop="acceptanceTime")
                        el-date-picker.nomal_width(size="mini" v-model="ruleForm.acceptanceTime" :picker-options="pickerTimeOptions" value-format="timestamp" clearable :editable="false" type="date" placeholder="请选择安装日期")
                    el-form-item(label="验收单位：" prop="acceptanceUnit")
                        el-input.nomal_width(v-model="ruleForm.acceptanceUnit" size="mini" placeholder="请输入验收单位")
                    el-form-item(label="验收说明：" prop="acceptanceDetail" style="flex: 1")
                        el-input.nomal_width(v-model="ruleForm.acceptanceDetail" size="mini" placeholder="请输入验收说明")
                    el-row(style="width: 100%;display: flex;justify-content: center;margin: 32px 0 50px 0;")
                        el-button(type="primary" @click="okFun" size="mini") 确定
                        el-button(@click="goBack" size="mini") 取消
</template>

<script>
import FormPage from 'comp/form-page/FormPage'
import FormPageHead from "comp/form-page/FormPageHead"
import FpiTree from "comp/tree/FpiTree"
import { responseMsg } from 'script/utils/api-response'
import { dealCommonCode, filterRepeat, queryCommonCode } from "script/utils/utils"
import {
    deviceApi,
    deviceTypeApi,
    getFactorCategoryByCode,
    getFactorData,
    getUnitTypeNameOptions,
    getUnitTypeOptions
} from 'script/api'
import { QrCodeUtils } from "script/utils/QrCodeUtils"

export default {
    name: "DeviceDetail",
    components: {
        FormPageHead,
        FormPage,
        FpiTree,
    },
    props: {
        isFormPage: {
            type: Boolean,
            default: false  
        },
        pageTitle: {
            type: String,
            default: () => {
                return '新增'
            }
        },
        formData: {
            type: Object,
            default: () => {
                return {}
            }
        },
        deviceTypeId: {
            type: [Number, String],
            default: () => {
                return ''
            }
        },
        // 路由参数
        routeQuery: {
            default: () => {
                return {
                    siteId: '',
                    siteName: ''
                }
            }
        }
    },
    data () {
        return {
            checkAll1: false,
            timeSelectList: [], // 时间集合
            tempType: '', // 
            pickerTimeOptions: this.disabledTime(),
            typeOptions: [], // 设备类型列表
            factorTablesList: [], //设备数据表格
            factorListSelectValue: [], // 因子选择列表
            treeFactorCategory: null,
            // 左侧树默认的展开
            expandedFactorCategoryKeys: [],
            detectionFactorData: [],
            tableFactorData: [],
            initMeasureUnitList: [],
            measureUnitList: [],
            unitTypeList: [],
            selectFactor: null,
            templateRadio: '',
            // 当前树节点
            factorCategoryData: null,
            factorQueryStr: '',
            apiUrl: '',
            id: '',
            rules: {
                name: [
                    /*{ required: true, message: "设备名称不能为空！", trigger: "blur" },*/
                    /*{ max: 10, message: "长度不能超过10个字符！", trigger: "blur" }*/
                ],
                manufacturer: [
                    { max: 20, message: "长度不能超过20个字符！", trigger: "blur" }
                ],
                installationDetail: [
                    { max: 255, message: "长度不能超过255个字符！", trigger: "blur" }
                ],
                acceptanceDetail: [
                    { max: 255, message: "长度不能超过255个字符！", trigger: "blur" }
                ],
                methodPrinciple: [
                    { max: 30, message: "长度不能超过30个字符！", trigger: "blur" }
                ],
                acceptanceUnit: [
                    { max: 30, message: "长度不能超过30个字符！", trigger: "blur" }
                ],
                isUse: [
                    { required: true, message: "设备服役状态不能为空！", trigger: "blur" },
                ],
                isUpData: [
                    { required: true, message: "是否上传数据不能为空！", trigger: "blur" },
                ],
                equipmentTypeCode: [
                    { required: true, message: "设备型号不能为空！", trigger: "change" },
                ],
                // equipmentCode: [
                //     { required: true, message: "设备编码不能为空！", trigger: "blur" },
                //     { max: 30, message: "长度不能超过30个字符！", trigger: "blur" }
                // ],
                type: [
                    { required: true, message: "设备类型不能为空！", trigger: "change" },
                ],
                isRemote: [
                    { required: true, message: "支持远程质控不能为空！", trigger: "blur" },
                ],
                appearanceNo: [
                    /* { required: true, message: "出厂编号不能为空！", trigger: "blur" },*/
                    { max: 30, message: "长度不能超过30个字符！", trigger: "blur" },
                    /*{
                        pattern: /^[A-Za-z0-9_]+$/,
                        message: '编码只能是数字、字母、下划线',
                        trigger: 'blur'
                    },*/
                    {
                        validator: (rule, value, callback, source, options) => {
                            if (value == null || value == '') {
                                callback()
                            }
                            if (!/^[^\u4e00-\u9fa5]+$/.test(value)) {
                                callback(new Error('编码不能包含中文'))
                            } else {
                                callback()
                            }
                        },
                        trigger: "blur"
                    },
                ],
                // factorsName: [
                //     { required: true, message: "可监测因子不能为空！", trigger: "blur" },
                // ],
                upDataLength: [
                    { required: true, message: "应上传数据组数不能为空！", trigger: "change" },
                    /*{
                        validator: (rule, value, callback, source, options) => {
                            const reg = /(^[1-9]\d*$)/
                            if (!reg.test(value)) {
                                callback(new Error('请输入合法的正整数'))
                            }
                            callback()
                        }
                            
                    }*/
                ]
            },
            equipmentModelOptions: [],
            ruleForm: {
                isUpData: true,
                equipmentTypeCode: '', // 设备型号
                //equipmentCode: '', // 设备编码
                factorsName: '',
                // factorName: '',
                appearanceNo: '', // 出场编号
                // methodPrinciple: '', // 方法原理
                debugOverTime: '', // 调试结束时间
                acceptanceUnit: '', // 接受单位
                manufactureTime: '', // 出场时间
                manufacturer: '', // 厂商
                debugTime: '', // 调试时间
                installationDetail: '', // 调试安装说明
                acceptanceDetail: '', // 验收备注
                acceptanceTime: '', // 验收时间
                accessCode: '', // 验收时间
                installationTime: '', // 安装时间
                factorInfo: [], // 因子信息
                type: '',
                isUse: true,
                isRemote: true,
                qrCode: null,
                upDataLength: [],
                name: '',  // 设备类型名
                monitorCycle: '', // 监测周期
            },
            unitTypeNameOptions: [],
            projectCategoryOptions: [],
            suitableObjectOptions: [],
            unitOptions: [],
            decimalPlaceOptions: [],
            isIndeterminate: true,
            checkAll: false,
            factorDialogTableVisible: false,

            deviceTypeVisible1: false, // 设备类型弹框
            deviceTypeVisible2: false, // 设备试剂弹框
            deviceTypeVisible1Info: null,
            deviceTypeVisible2Info: null,
            deviceTypeVisible1title: '新增设备零件',
            deviceTypeVisible2title: '新增设备试剂',
            deviceTypeVisible1Form: {
                name: '',
                detail: ''
            }, // 设备类型弹框form
            deviceTypeVisible2Form: {
                name: '',
                detail: ''
            }, // 设备试剂弹框form
            // 所有的因子
            allFactorList: [],
            measureUnitUrl: "/unit/measureUnit/query",
            // 单位类型接口
            unitTypeUrl: "/unit/unitType/query",
            isStatusAdd: false,
            methodAndPrincipleOptions: [],
            manufacturerOptions: [],
            monitorCycleOptions: [], // 设备监测周期
        }
    },
    computed: {
        tableWidth(){
            const width = `${document.body.clientWidth * 0.8}px`
            console.log(width)
            return width
        },
        upDataLengthNum() {
            if (Array.isArray(this.ruleForm.upDataLength)) {
                return this.ruleForm.monitorCycle === 'cycle' ? this.ruleForm.upDataLength.length : 1440 / this.ruleForm.monitorCycle
            }
            return this.ruleForm.monitorCycle === 'cycle' ? this.ruleForm.upDataLength : 1440 / this.ruleForm.monitorCycle
        },
    },
    watch: {
        isFormPage(val) {
            if (val) {
                try {
                    this.$refs.form.clearValidate()
                }catch (e) {
                    console.log(2222)
                }
            }
        },
        deviceTypeId (val) {
            this.id = val
            if (val) {
                this.getDataById(val)
            }else {
                console.log(2222)
            }
        },
        'ruleForm.equipmentTypeCode': {
            handler: function (val) {
                if (val && val !== undefined) {
                    this.equipmentModelChange(val)
                }
            }
        },
        'ruleForm.type': {
            handler: function (val) {
                if (val && val !== undefined) {
                    this.typeChange(val)
                }
            }
        },
        ruleForm: {
            handler: function () {
                try {
                    this.$refs.form.clearValidate()
                }catch (e) {
                    console.log(2222)
                }
            }
        }
    },
    created () {
        this.initTimeSelectList()
        this.initSelectOptions()
        // this.getTypeOptionsList()
        this.getUnitTypeNameOptions()
        this.getInitMeasureUnitList()
        this.getUnitTypeList()
    },
    methods: {
        handleCheckAllChange(val) {
            console.log(val)
            this.ruleForm.upDataLength = val ? this.timeSelectList.map((item) => {return item.value}) : []
            this.isIndeterminate = false
        },
        handleCheckedCitiesChange(value) {
            console.log(value)
            let checkedCount = value.length
            this.checkAll1 = checkedCount === this.timeSelectList.length
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.timeSelectList.length
        },
        /**
         * 时间选择集合数据初始化
         */ 
        initTimeSelectList() {
            const list = []
            for (let i = 0; i < 24; i++) {
                const label = `${i}:00`
                list.push({
                    value: label,
                    label: label
                })
            }
            this.timeSelectList = list
            console.log(list)
        },
        /**
         * 查询设备类型下的设备
         */ 
        async typeChange(val) {
            let list = []
            if(this.pageTitle.indexOf('新增') > -1) {
                this.ruleForm.equipmentTypeCode = ''
            }
            try {
                const res = await this.$get(`${deviceApi.getDeviceListByType}`, { type: val }, 'wbw')
                list = res && Array.isArray(res) ? res.map((item) => {
                    return {
                        ...item,
                    }
                }) : []
            }catch (e) {
                list = [
                    {
                        id: '10',
                        name: '测试设备'
                    }
                ]
            }
            this.equipmentModelOptions = list
        },
        /**
         * 设备型号修改
         */
        async equipmentModelChange(val) {
            try {
                let value = ''
                if (this.pageTitle.indexOf('编辑') > -1) {
                    value = this.tempType
                } else {
                    value = val
                }
                const res = await this.$get(`${deviceTypeApi.get}/${value}`, {}, deviceTypeApi.server)
                this.ruleForm.factorInfo = res.factorInfo ? res.factorInfo : []
                this.ruleForm.name = res.name || ''
                this.ruleForm.manufacturer = res.manufacturer || ''
                this.ruleForm.factorsName = res.factorName || ''
            }catch (e) {
                this.$message.error('服务异常，请稍后再试')
            }
            console.log(val)
        },
        /**
         * 初始化select
         */
        initSelectOptions () {
            queryCommonCode(['9102', '9103', '9104', '9047'], 'wbw').then((res) => {
                console.log(res)
                this.typeOptions = dealCommonCode([res[0]])
                this.manufacturerOptions = dealCommonCode([res[1]])
                this.methodAndPrincipleOptions = dealCommonCode([res[2]])
                this.monitorCycleOptions = dealCommonCode([res[3]])
            })
        },
        disabledTime () {
            return {
                disabledDate (time) {
                    return time.getTime() >= moment().endOf().valueOf()
                }
            }
        },
        clearRules () {
            this.$refs.form.clearValidate('unitId')
        },
        isNullOrEmpty (str) {
            return str === null || str === ""
        },
        getInitMeasureUnitList () {
            this.$get(this.measureUnitUrl + "?offset=-1", {}, 'esms').then(response => {
                this.initMeasureUnitList = response.entries
                this.measureUnitList = response.entries
            })
        },
        // 获取单位类型列表
        getUnitTypeList () {
            this.$get(this.unitTypeUrl + "?offset=-1", {}, 'esms').then(response => {
                this.unitTypeList = response.entries
            })
        },
        // 获取单位类型列表
        getMeasureUnitList (unitType, unitId) {
            this.ruleForm.unitId = unitId
            if (this.isNullOrEmpty(unitType)) {
                return
            }
            this.measureUnitList = this.initMeasureUnitList.filter(item => {
                return item.unitTypeId === unitType
            })
        },
        /**
          * 获取因子列表
          */
        async getTableFactorData () {
            const factorCategoryId = this.factorCategoryData ? this.factorCategoryData.id : ''
            const res = await this.$get(getFactorData, { offset: 0, limit: 100, factorCategoryId: factorCategoryId, queryStr: this.factorQueryStr }, 'esms')
            this.tableFactorData = res.entries ? res.entries : []
            this.$nextTick(() => {
                const selectList = this.selectTable(this.ruleForm.factorIds)
                selectList.forEach(row => {
                    this.$refs.factorTable.toggleRowSelection(row)
                })
            })
        },
        /**
          * 获取因子类别树结构
          */
        async getFactorCategory () {
            const res = await this.$get(getFactorCategoryByCode, { code: this.globalConfig.ENV.sysConfig.factorCategoryCode }, 'esms')
            this.factorCategoryData = res.length > 0 ? res[0] : null
            this.treeFactorCategory = res
            await this.getTableFactorData()
        },
        /**
         * 树结构数据筛选
         */
        filterNode (value, data) {
            if (!value) return true
            return data.label.indexOf(value) !== -1
        },
        /**
          * 树点击
          */
        clickType (e) {
            this.factorCategoryData = e
            this.getTableFactorData()
            return false
        },
        /**
          * 查询因子数据
          */
        selectTable(factorIds) {
            let selectList = []
            for(let i = 0; i < this.ruleForm.factorIds.length; i++) {
                const selectValue = this.tableFactorData.find((item) => {
                    return item.code === this.ruleForm.factorIds[i]
                })
                if (selectValue) {
                    selectList.push(selectValue)
                    selectList = filterRepeat(selectList, 'code')
                }
            }
            return selectList
        },
        /**
          * 获取因子分类
          */
        async getUnitOptions () {
            const res = await this.$get(getUnitTypeOptions, {}, 'esms')
            const data = res && res.entries ? res.entries : []
            let arr = []
            if (res && res.entries) {
                arr = data.map((item, index) => {
                    return {
                        value: item.id,
                        label: item.name
                    }
                })
            }
            this.unitOptions = arr
        },
        /**
          * @description: 关闭表单页面
          */
        goBack () {
            this.factorTablesList = []
            this.tempType = ''
            this.ruleForm = {
                upDataLength: [],
                isUpData: true,
                factorsName: '',
                appearanceNo: '', // 出场编号
                methodPrinciple: '', // 方法原理
                debugOverTime: '', // 调试结束时间
                acceptanceUnit: '', // 接受单位
                manufactureTime: '', // 出场时间
                manufacturer: '', // 厂商
                debugTime: '', // 调试时间
                installationDetail: '', // 调试安装说明
                acceptanceDetail: '', // 验收备注
                acceptanceTime: '', // 验收时间
                accessCode: '', // 验收时间
                installationTime: '', // 安装时间
                factorInfo: [], // 因子信息
                type: '',
                isUse: true,
                equipmentTypeCode: '',
                isRemote: true,
                name: '',  // 设备类型名
                qrCode: null, // 设备的二维码
                monitorCycle: ''
            }
            /*if (this.typeOptions.length) {
                this.initTableFactorList(this.typeOptions[0].id)
            }*/
            this.checkAll = false
            this.$nextTick(() => {
                try{
                    this.$refs.form.resetFields()
                    this.$refs.form.clearValidate()
                }catch (e) {
                    console.warn(e)
                }
            })
            this.factorDialogTableVisible = false
            this.$emit('goBack')
        },
        /**
          * 获取计量单位名称
          * @param id {string}
          */
        async getUnitTypeNameOptions (id) {
            const res = await this.$get(getUnitTypeNameOptions, { unitTypeId: id }, 'esms')
            const data = res && res.entries ? res.entries : []
            let arr = []
            if (res && res.entries) {
                arr = data.map((item, index) => {
                    return {
                        value: item.id,
                        label: item.name,
                        type: item.unitTypeId
                    }
                })
            }
            if (this.ruleForm.unitType) {
                this.ruleForm.unit = Array.isArray(arr) && arr.length > 0 ? arr[0].value : ''
            }
            this.unitTypeNameOptions = arr
        },
        
        /**
          * 获取设备信息
          */
        async getDataById (val) {
            try {
                this.$refs.form.clearValidate()
            }catch (e) {
                console.log(e)
            }
            try {
                const res = await this.$get(`${deviceApi.detail}/${val}`)
                const result = JSON.parse(JSON.stringify(res))
                this.ruleForm = result
                this.tempType = result.type
                this.ruleForm.type = result.equipmentType || ''
                this.ruleForm.equipmentTypeCode = result.equipmentCode || ''
                this.ruleForm.upDataLength = result.upData ? result.upData.split(',') : []
                this.ruleForm.monitorCycle = result.monitorCycle || 'cycle'
            }catch (e) {
                console.log(e)
            }
            
            // this.ruleForm.equipmentTypeCode = 10
        },
        /**
          * 编辑、添加数据提交
          */
        async okFun () {
            if (this.isStatusAdd) {
                return
            }
            this.$refs.form.validate(async valid => {
                if (!valid) {
                    return false
                }
                const url = this.id ? deviceApi.put : deviceApi.post
                const postData = await this.getPostData()
                try {
                    postData.qrCode = await this.makeQrCodeUtils()
                }catch (e) {
                    this.$message.error('二维码编码失败')
                    this.isStatusAdd = false
                    this.id = ''
                    return
                }
                if (this.pageTitle.indexOf('编辑') > -1) {
                    postData.id = this.id
                }
                postData.stationCode = 6
                postData.siteCode = this.routeQuery.siteId
                this.isStatusAdd = true
                try {
                    const res = await this.$post(url, postData)
                    this.isStatusAdd = false
                    this.id = ''
                    responseMsg(
                        res.success,
                        this.pageTitle,
                        this.goBack
                    )
                } catch (e) {
                    this.isStatusAdd = false
                    this.$message.error('服务异常，请稍后再试')
                }
                
            })
        },

        /**
         * 加载设备类型列表
         */
        async getTypeOptionsList(){
            try {
                const response = await this.$get(deviceTypeApi.get, {
                    offset: 0,
                    limit: 100,
                    queryStr: ''
                }, deviceTypeApi.server)
                this.typeOptions = response.entries
            } catch (e) {
                this.typeOptions = [
                    {
                        name: '五参数分析仪',
                        code: 'TET1278',
                        factorName: 'pH,溶解氧,高锰酸盐指数,总氮',
                        factor: 'w01009, w01001, w01019, w21001',
                        id: 1
                    },
                ]
            }
            if (this.typeOptions.length && this.pageTitle.indexOf('新增') > -1) {
                this.initTableFactorList(this.typeOptions[0].id)
            }
            
        },
        /**
         * 初始化因table
         * @param typeId
         * @param flag
         */
        initTableFactorList(typeId, flag) {
            if (!typeId) {
                this.ruleForm.factorsName = ''
                this.factorTablesList = []
                this.ruleForm.factorInfo = []
                return
            }
            const currentType = this.typeOptions.find((item, idnex) => {
                return item.id === typeId
            })
            this.ruleForm.factorsName = currentType.factorName
            this.ruleForm.type = currentType.id
            const list = currentType && currentType.factor ? currentType.factor.split(',') : []
            const factorCodes = currentType.factor.split(',')
            const factorNames = currentType.factorName.split(',')
            if (!flag) {
                const factorTablesList = list.map((item, index) => {
                    return { name: factorNames[index], id: factorCodes[index], lowLimit: '', highLimit: '', unit: '', methodAndPrinciple: '' }
                })
                this.factorTablesList = factorTablesList
                this.ruleForm.factorInfo = factorTablesList
            }
        },

        /**
         * 加载post数据
         */
        async getPostData() {
            const data = JSON.parse(JSON.stringify(this.ruleForm))
            data.accessCode = this.routeQuery.accessCode
            if (this.pageTitle.indexOf('新增') > -1 ) {
                data.type = data.equipmentTypeCode
            }
            if (this.pageTitle.indexOf('编辑') > -1 ) {
                data.type = this.tempType
            }
            data.monitorCycleLength = data.monitorCycle === 'cycle' ? '' : data.monitorCycle
            data.upData = Array.isArray(data.upDataLength) ? data.upDataLength.join(',') : ''
            data.upDataLength = this.upDataLengthNum
            // 干掉因子拼接字符串
            delete data.factorsName
            delete data.equipmentTypeCode
            return data
        },

        /**
         * 生成二维码
         */
        async makeQrCodeUtils() {
            let typeName = (() => {
                try {
                    return this.typeOptions.find((item) => {return item.value == this.ruleForm.type}).label
                }catch (e) {
                    console.log(e)
                    return null
                }
            })()
            if (!typeName) return null
            const manufacturerName = (() => {
                try {
                    return this.manufacturerOptions.find(item1 => {
                        return item1.value == this.ruleForm.manufacturer
                    }).label
                }catch (e) {
                    return '--'
                }
            })()
            const json = { '设备类型': typeName, '监测因子': this.ruleForm.factorsName, '设备名称': this.ruleForm.name, '生产厂商': manufacturerName }
            const qrCodeUtils = new QrCodeUtils(true, json, { width: 128, height: 128, colorDark: "#000000", colorLight: "#ccc", correctLev: 0 })
            const qrCode = await qrCodeUtils.render()
            const str = await qrCodeUtils.qrCodeToBase64Img(qrCode)
            return str
            // qrCodeUtils.downLoadAloneQrCode(str, '测试二维码') // 单独下载一个二维码
            // console.log(str)
            /*const list = [
                {
                    fileName: '监测点1二维码',
                    value: 'data:image/png;base64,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',
                    id: '222'
                }
            ]
            const ss = await qrCodeUtils.downLoadMultipleQrCode(list)
            console.log(ss)*/

        },
        /**
         * 类型修改，把型号清空
         * @param val
         */
        changeTypeValue(val) {
            if(this.pageTitle.indexOf('新增') > -1) {
                console.log(2222)
                this.ruleForm.equipmentTypeCode = ''
            }
        }


    }
}
</script>

<style lang="stylus" scoped>
    .form-con
        >>>.header
            margin-left 0 !important
        >>> .el-form-item
            margin 16px 5px !important
    .select-group
        >>> .el-select
            width 140px
            .el-input--suffix
                width 140px
        >>> .el-form-item__content
            display flex
        .group-group-unit
            margin-left 38px
    .factor-name-disabled
        >>>.el-input__inner
            background #ffffff !important
            cursor pointer
    .select-factor
        >>>.el-aside, .el-main
            height 320px
            padding-top 0
            .tree-button-con
                padding-bottom 0
        .el-table
            margin-top 8px
        .el-input
            width 180px
        >>>.el-dialog__body
            padding 10px 20px 20px
            >>>.tree-div
                .el-input
                    width 230px
    .factor-con-form
        >>>.footer
            padding-left 150px !important
    .edit-parent
        display flex
        justify-content flex-end
        margin -16px 0 16px 0
    .head-line
        background-color #409eff
        width: 130px
        height: 30px
        border-radius 30px
        text-align center
        line-height 30px
        color #fff
        margin-bottom 16px
        margin-left 0
        position relative
    .line
        width 100%
        height 2px
        background #409eff
        margin-top 15px
        // &::after
        //     content ''
        //     position absolute
        //     top 13px
        //     left 130px
        //     background #409eff
        //     width 1000px
        //     height 2px
    .width-head-line
        width 160px
        &::after
            left 160px
    .operate
        color #409eff
        cursor pointer
</style>