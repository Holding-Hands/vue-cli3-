<style lang="stylus" scoped>
    @import '~style/customStyle/archives.styl'
</style>
<template lang="pug">
    .container
        .form
            el-form(:model="currentFormInfo" :rules="formRules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con")
                el-form-item(:class="dealFormItemClass()" prop="name" label="监测点名称：")
                    el-input(v-model="currentFormInfo.name" :clearable="true" size="mini" placeholder="请输入监测点名称" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="code"  :rules="codeRules" label="监测点编码：")
                    el-input(v-model="currentFormInfo.code" :clearable="true" size="mini" placeholder="请输入编码" class="input-class")
                el-form-item(label="所属水系：" prop="watershed")
                    el-tree-select(v-model="currentFormInfo.watershed" @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(label='所属区划：' prop="region")
                    el-tree-select(v-model="currentFormInfo.region" @searchFun="selTreeSearchFun2" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label='水质目标：' :class="dealFormItemClass()" prop="waterTarget")
                    el-select(v-model="currentFormInfo.waterTarget" @change="((val) => {selectChange(val, 'waterQuality')})")
                        el-option(v-for="(item, index) in waterQuality" :label="item.name" :value="item.id" :key="index")
                el-form-item(label='控制级别：' :class="dealFormItemClass()" prop="controlLevel")
                    //- el-select(v-model="currentFormInfo.controlLevel" filterable clearable size="mini" class="input-class")
                    //-     el-option(:value="item.code" :label="item.name" v-for="(item, index) in controlLevelItems" :key="index")
                    el-select(v-model="currentFormInfo.controlLevel"  @change="((val) => {selectChange(val, 'controlLevel')})" )
                        el-option(v-for="item in controlLevelOption" :label="item.name" :value="item.code" :key="item.id")
                el-form-item(label='监测方式：' prop="deviceFlag" :class="dealFormItemClass()")
                    el-radio-group(v-model="currentFormInfo.monitorFlag" class="input-class")
                        el-radio(:label="item.value" :key="index" v-for="(item, index) in monitorOptions" @change="monitorChange") {{item.label}}
                el-form-item(:class="dealFormItemClass()" prop="accessCode" label="接入码（MN号）：")
                    el-input(v-model="currentFormInfo.accessCode" :clearable="true" size="mini" placeholder="请输入接入码" class="input-class")
                el-form-item(label='是否参与计算：' prop="compeleteFlag" :class="dealFormItemClass()")
                    el-radio-group(v-model="currentFormInfo.compeleteFlag" class="input-class")
                        el-radio(:label="item.value" :key="index" v-for="(item, index) in relevanceDeviceOptions" @change="relevanceDeviceChange") {{item.label}}
                el-form-item(label='控制级别年度：' :class="dealFormItemClass()" prop="yearLevel")
                    //- el-select.look_level_select(v-model="currentFormInfo.yearLevel" filterable clearable size="mini" class="input-class")
                    //-     el-option(:value="item.code" :label="item.name" v-for="(item, index) in yearLevelItems" :key="index")
                    el-date-picker.look_level_date(v-model="currentFormInfo.yearLevel" format="yyyy"  :clearable="true" value-format="yyyy" class="edit-cell"   type="year" placeholder="选择年份" :editable="false" @change="changeTargetYear")
                    a.look_level(@click="lookHistoryLevel()") 查看历史控制级别
                el-form-item(prop="positionDesc" :class="dealFormItemClass()" label="地址：")
                    el-input(v-model="currentFormInfo.positionDesc" :clearable="true" size="mini" placeholder="请输入地址" class="input-class")
                el-form-item(label="中心经纬度：" :class="dealFormItemClass()")
                    select-location(:width="320" ref="locationRef" class="select-location" dialogWidth="600px" :toFixedNum="6" v-model="currentFormInfo.position")
                el-form-item(prop="remarks" label="备注：" class="auto-width")
                    el-input(v-model="currentFormInfo.remarks" type="textarea" :clearable="true" size="mini")
                el-form-item(prop="pic" label="排灌图纸：" class="drainOutlet-form auto-width")
                    el-upload(
                        class="drainOutlet-size"
                        :action="uploadUrl"
                        list-type="picture-card"
                        :on-preview="handlePictureCardPreview"
                        :on-remove="handleRemove"
                        :on-change="onChange"
                        size="mini"
                        :file-list="currentFormInfo.pic"
                        :before-upload="beforeAvatarUpload"
                        :on-error="errorUpload"
                    )
                        i(class="el-icon-plus")
                    el-dialog(:visible.sync="dialogVisible" fullscreen)
                        img(width="100%" :src="dialogImageUrl" alt="")
        .footer
            el-button(type="primary" @click="okFun" size="mini") 提交
            el-button(@click="cancle" size="mini") 取消
        el-dialog(title="查看历史控制级别"  :visible.sync="dialogVisiblelevel"  width="30%" :before-close="handleClose")
            history-table
            //- span(slot="footer" class="dialog-footer")
            //-     el-button(@click="dialogVisiblelevel = false") 取 消
            //-     el-button(type="primary" @click="dialogVisiblelevel = false") 确 定
</template>

<script>
import PubSub from 'pubsub-js'
import "vue-leaflet-location-select/library/vue-leaflet-location-select.css"
import { queryCommonCode, dealCommonCode } from "script/utils/utils"
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { responseMsg } from 'script/utils/api-response'
import { commonApi, riverMonitorApi as Api, fileDownload, fileUpload, getCompanyList } from 'script/api'
import { RiverMonitoring } from "entries/riverMonitoring/riverMonitoring"   // 河道整治监测点表单信息
import { RiverMonitoringRules } from "entries/riverMonitoring/rules"  // 河道整治监测点 表单验证
import HistoryTable from './HistoryTable.vue'   //  历史级别弹框

export default {
    name: "RiverMonitoringAdd",
    components: {
        HistoryTable
    },
    props: {
        labelWidth: {
            type: Number,
            default: () => {
                return 190
            }
        },
        pageInfo: {
            type: Object,
            default: () => {
                return new PageInfo({ pageFlag: 2, query: {}, addPageFlag: 2 })
            }
        },
        // 控制级别
        controlLevel: {
            type: Array,
            default: () => {
                return []
            }
        }
    },
    data () {
        return {
            isRequest: false,
            currentFormInfo: new RiverMonitoring(),  // 当前所有表单信息
            selectParams: {
                multiple: false,
                clearable: false,
                filterable: true,
                placeholder: '请选择'
            },
            relevanceDeviceOptions: [
                {
                    value: 1,
                    label: '是'
                },
                {
                    value: 0,
                    label: '否'
                }
            ],
            uploadUrl: '',  //上传图片地址
            downloadUrl: '', // 下载图片地址
            dialogVisible: false,  // 图片显示的隐藏
            dialogImageUrl: '',
            oldCode: '',
            formRules: RiverMonitoringRules,  //校验规则
            elTreeSelectStyle: {
                width: '320px'
            },
            treeParamsBasin: {  //所属水系
                data: [],
                clickParent: true,
                filterable: true,
                'check-strictly': true,
                'default-expand-all': false,
                'expand-on-click-node': false,
                props: {
                    children: 'children',
                    label: 'label',
                    disabled: 'disabled',
                    value: 'id'
                }
            },
            treeParamsArea: {  //所属区域
                data: [],
                clickParent: true,
                filterable: true,
                'check-strictly': true,
                'default-expand-all': false,
                'expand-on-click-node': false,
                props: {
                    children: 'children',
                    label: 'label',
                    disabled: 'disabled',
                    value: 'id'
                }
            },
            locationIsClear: false,
            codeRules: [
                new Rule({ required: true,trigger: 'blur', message: '提防编码不能为空' }),
                new Rule({ required: true, trigger: 'blur', message: '编码只能是数字、字母、下划线' }, (rule, value, callback) => {
                    if (!(/^[A-Za-z0-9_]+$/.test(value))) {
                        callback(new Error('代码只能是数字、字母、下划线'))
                    } else {
                        callback()
                    }
                }),
                validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 }),
                {
                    validator: (rule, value, callback, source, options) => {
                        if (value != "" && value != null) {
                            if (this.pageInfo.addPageFlag !== 1) {
                                if (this.oldCode == value) {
                                    callback()
                                    return false
                                }
                            }
                            this.$post(commonApi.uniqueApi, {
                                prefix: 'drainage',
                                component: 'Drain',
                                params: { code: value }
                            }).then(response => {
                                if (!response) {
                                    console.log(response)
                                    return callback(new Error('该编码已经存在'))
                                } else {
                                    callback()
                                }
                            })
                        } else {
                            callback()
                        }
                    },
                    trigger: "blur"
                },
            ],
            controlLevelOption: [], // 控制级别查询类型数据
            // controlLevel: '', // 查询确认控制级别查询类型
            monitorOptions: [  // 监测方式
                {
                    value: 1,
                    label: '在线监测'
                },
                {
                    value: 0,
                    label: '手动监测'
                }
            ],
            yearLevelItems: [{   // 年度级别
                code: "",
                comment: "",
                id: "2015",
                name: "2015年国家级",
            },{
                code: "0001",
                comment: "0001",
                id: "2016",
                name: "2016年国家级",
            }], // 年度级别查询类型数据
            dialogVisiblelevel: false,  // 控制历史级别弹框显示与否
            waterQuality: [],  // 水质目标
        }
    },
    computed: {
        pageTitle () {
            if (this.pageInfo.addPageFlag === 1) {
                return '新增'
            } else {
                return '编辑'
            }
        },
        currentWaterId () {
            if (this.pageInfo.query && this.pageInfo.query.row) {
                return this.pageInfo.query.row.row.id
            } else {
                return ''
            }
        },
        // 当前树类型
        curreentTabData () {
            if (this.pageInfo.query && this.pageInfo.query.currentNode) {
                return this.pageInfo.query.currentNode
            } else {
                return {}
            }
        },
        treeData () {
            if (this.pageInfo.query && this.pageInfo.query.treeData) {
                return this.pageInfo.query.treeData
            } else {
                return {}
            }
        }
    },
    watch: {
        'pageInfo.pageFlag': {
            handler: function (val) {
                if (val === 2) {
                    if(this.pageInfo.query && this.pageInfo.query.currentNode && this.pageInfo.query.currentNode.type === 'basin') {
                        this.currentFormInfo.watershed = this.pageInfo.query.currentNode.node.id
                    }
                    if(this.pageInfo.query && this.pageInfo.query.currentNode  && this.pageInfo.query.currentNode.type === 'area') {
                        this.currentFormInfo.region = this.pageInfo.query.currentNode.node.id
                    }
                    this.currentFormInfo.mnCode = []
                }
                try {
                    this.$refs.form.clearValidate()
                }catch (e) {
                    console.log(2222)
                }
            }  
        },
        curreentTabData: {
            deep: true,
            handler (val) {
                if (Object.keys(val).length > 0) {
                    const params = {
                        tabFlag: val.type == 'basin' ? 0 : 1,
                        treeId: val.node.id
                    }
                }
            }
        },
        currentWaterId: {
            immediate: true,
            handler (val, oldVal) {
                if (val) {
                    this.getPumpingStationDetail(val)
                }
            }
        },
        treeData: {
            deep: true,
            immediate: true,
            handler (val) {
                if (Object.keys(val).length > 0) {
                    this.updateSelectTreeData(this.pageInfo.query)
                }
            }
        }
    },
    mounted () {
        PubSub.subscribe('treeNode:change', (fun, data) => {})
        PubSub.subscribe('treeNodeData:update', (fun, data) => {
            this.updateSelectTreeData(data)
        })
        this.uploadUrl = `${this.globalConfig.domain}${this.globalConfig.ENV.fileDomain}${fileUpload}`
        this.downloadUrl = `${this.globalConfig.domain}${this.globalConfig.ENV.fileDomain}${fileDownload}`
        this.controlLevelOption = [...this.controlLevel]
    },
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    created () {
        this.initSelectOptions()
    },
    methods: {
        /**
         * 下拉框选择
         * @param val
         * @param flag
         */
        selectChange (val, flag){

        },
        /**
         * 初始化下拉框
         */
        initSelectOptions () {
            this.getWaterQualityOptions()
        },
        /**
         * 获取目标水质标准
         */
        async getWaterQualityOptions () {
            const res = await this.$get('water/qualityGrade/listAll', {}, 'esms')
            const tempRes = res.entries
            tempRes.pop()
            this.waterQuality = tempRes
            // this.form.waterQuality = this.waterQuality[2].id
        },
        /**
         * 要求达标的年份改变
         */
        changeTargetYear (val) {
            const arr = []; const currentYear = new Date().getFullYear(); const selectYear = val || new Date().getFullYear()
            for (let i = currentYear; i <= selectYear; i++) {
                arr.push({
                    isSave: false,
                    requirements: "",
                    sectionId: null,
                    year: i
                })
            }
            return arr
        },
        /**
         * @name: lookHistoryLevel
         * @test: test font
         * @msg: 查看历史级别弹框
         * @param {*}
         * @return {*}
         */
        lookHistoryLevel() {
            this.dialogVisiblelevel = true
        },
        /**
         * @name: handleClose
         * @test: test font
         * @msg: 关闭历史级别弹框
         * @param {*} done
         * @return {*}
         */
        handleClose(done) {
            done()
            // this.$confirm('确认关闭？').then(_ => {
            //     done()
            // }).catch(_ => {})
        },
        /**
         * @name: characteristicValueAddRow
         * @test: test font
         * @msg: 闸孔特征值增加一行内容
         * @param {*}
         * @return {*}
         */
        characteristicValueAddRow() {

        },
        /**
         * @name: basicInfoAddRow
         * @test: test font
         * @msg: 基础信息增加一行内容
         * @param {*}
         * @return {*}
         */
        basicInfoAddRow() {

        },
        /**
         * @name: characteristicValueDelRow
         * @test: test font
         * @msg: 闸孔特征值删除一行内容
         * @param {*}
         * @return {*}
         */
        characteristicValueDelRow() {

        },
        /**
         * @name: basicInfoDelRow
         * @test: test font
         * @msg: 基础信息删除一行内容
         * @param {*}
         * @return {*}
         */
        basicInfoDelRow() {

        },
        /**
         * @name: characteristicValueSaveRow
         * @test: test font
         * @msg: 闸孔特征值保存一行内容
         * @param {*}
         * @return {*}
         */
        characteristicValueSaveRow() {

        },
        /**
         * @name: basicInfoSaveRow
         * @test: test font
         * @msg: 基础信息保存一行内容
         * @param {*}
         * @return {*}
         */
        basicInfoSaveRow() {

        },
        /**
         * 获取数据---闸孔特征值
         * @param data
         */
        asyncGetTableDataCharacteristic (data) {
            
        },
        /**
         * 获取数据----基础信息
         * @param data
         */
        asyncGetTableDataBasic (data) {
            this.currentFormInfo.inoutRiver = data
        },
        /**
         * 点击照片
         */
        handlePictureCardPreview (file) {
            this.dialogImageUrl = file.url
            this.dialogVisible = true
        },
        /**
         * 移除图片
         * @param file
         * @param fileList
         */
        handleRemove (file, fileList) {
            console.log(file, fileList)
        },
        /**
         * 文件选择 // 文件上传成功 // 文件上传失败
         * @param file {object}
         * @param fileList {Array}  选择的文件数组
         * @returns {boolean}
         */
        onChange (file, fileList) {
            if (file.status == "ready") {
                this.fileList = []
                this.currentFormInfo.pic = fileList
            } else if (file.status == 'success') {
                file.response.url = `${this.downloadUrl} + `
            }
        },
        /**
         * @name: beforeAvatarUpload
         * @test: test font
         * @msg: 上传图片之前
         * @param {*} file
         * @return {*}
         */
        beforeAvatarUpload (file) {
            const isLt2M = file.size / 1024 / 1024 < 50
            if (!isLt2M) {
                this.$message.error("上传文件大小不能超过 50MB!")
            }
            const listLength = this.currentFormInfo.pic.length
            if (listLength > 5) {
                this.$message.error("最多只能上传5份附件!")
                return false
            }
            return isLt2M
        },
        /**
         * @name: errorUpload
         * @test: test font
         * @msg: 文件上传失败
         * @param {*} err
         * @param {*} file
         * @param {*} fileList
         * @return {*}
         */
        errorUpload (err, file, fileList) {
            this.$message({
                message: "文件上传失败",
                type: "error",
                center: true
            })
        },
        // 选择树过滤
        selTreeSearchFun1 (value) {
            this.$refs.treeSelectbasin.filterFun(value)
        },
        // 选择树过滤
        selTreeSearchFun2 (value) {
            this.$refs.treeSelectarea.filterFun(value)
        },
        // 选择树过滤
        selTreeSearchFun3 (value) {
            this.$refs.treeSelectAccept.filterFun(value)
        },
        /**
         * 获取mncode列表
         */
        getMnCodeOptions (data){
            console.log(data)
        },
        /**
         * 返回主页面
         */
        goBack () {
            this.componentInit()
            this.isRequest = false
            setTimeout(() => {
                this.currentFormInfo.mnCode = []
                PubSub.publish('submit:success')
                this.$emit('page:back')
            }, 0)
        },
        /**
         * @name: relevanceDeviceChange
         * @test: test font
         * @msg: 设备关联与否
         * @param {*} val
         * @return {*}
         */
        relevanceDeviceChange (val) {
            console.log(val)
        },
        /**
         * @name: monitorChange
         * @test: test font
         * @msg: 监测方式切换
         * @param {*} val
         * @return {*}
         */
        monitorChange (val) {
            console.log(val)
        },
        /**
         * 更新下拉树据
         */
        updateSelectTreeData (data) {
            this.treeParamsBasin.data = data.treeData.basin
            this.treeParamsArea.data = data.treeData.area
            try {
                if (this.$refs.treeSelectarea) {
                    this.$refs.treeSelectarea.treeDataUpdateFun(data.treeData.area)
                    this.treeParamsArea['default-expanded-keys'] = data.treeData.area.length > 0 ? [data.treeData.area[0].id] : []
                }
                if (this.$refs.treeSelectbasin) {
                    this.$refs.treeSelectbasin.treeDataUpdateFun(data.treeData.basin)
                    this.treeParamsBasin['default-expanded-keys'] = data.treeData.basin.length > 0 ? [data.treeData.basin[0].id] : []
                }
            } catch (e) {
                console.warn(e)
                return true
            }
        },
        /**
         * 返回主页面
         */
        componentInit () {
            try {
                if (this.$refs.form) {
                    this.$refs.form.resetFields()
                    this.$refs.form.clearValidate()
                }
            } catch (e) {
                console.warn(e)
                return true
            }
            this.locationIsClear = true
            setTimeout(() => {
                this.locationIsClear = false
            }, 20)
        },
        /**
         * 处理表单的宽度
         * @param item
         * @returns {boolean | String}
         */
        dealFormItemClass (item) {
            if (!item) {
                return false
            }
            switch (item.type) {
            case 'space':
                return 'slot-width'
            default:
                return ''
            }
        },
        /**
         * 表单提交
         */
        async okFun () {
            const flag = await this.beforeCheckLocation()
            console.log(flag)
            if (!flag) {
                return
            }
            if(this.isRequest) {
                return
            }
            this.$refs.form.validate(async (valid) => {
                if (!valid) {
                    return false
                }
                try {
                    this.isRequest = true
                    const url = this.pageInfo.addPageFlag == 1 ? Api.post : Api.put
                    console.log(this.currentFormInfo)
                    const data = this.tranformPostData(this.currentFormInfo)
                    if (this.pageInfo.addPageFlag != 1) {
                        data.id = this.currentWaterId
                    }
                    console.log(data)
                    const res = await this.$post(url, data)
                    responseMsg(
                        res.success,
                        this.pageTitle,
                        this.goBack
                    )
                    this.isRequest = false
                    PubSub.publish('submit:before', { data: this.currentFormInfo })
                }catch (e) {
                    console.log(e)
                    this.isRequest = false
                }
                // this.$emit('page:back', { data: this.currentFormInfo })
                // this.goBack()
            })
        },
        /**
         * 转换排污口提交数据
         * @param {Object} 排污口
         */
        tranformPostData (data) {
            let pics = []
            if(data.pic && data.pic.length > 0){
                data.pic.forEach(item=>{
                    if(item.fileId){  // 兼容上传的图片和查询的图片两种格式
                        pics.push({
                            fileName: item.fileName,
                            fileId: item.fileId,
                        })
                    }else {  // ====上传的图片
                        if(item.response && item.response.length > 0) {
                            pics.push({
                                fileName: item.response[0].FILENAME,
                                fileId: item.response[0].ID,
                            })
                        }
                    }
                })
            }
            return {
                name: data.name,
                code: data.code,
                watershedId: data.watershed,
                regionId: data.region,
                longitude: data.position && data.position.length > 0 ? data.position[1] : '',
                latitude: data.position && data.position.length > 0 ? data.position[0] : '',
                address: data.positionDesc || '',
                waterQuality: data.waterTarget, // 水质目标
                controlLevel: data.controlLevel, // 控制级别
                monitoringMethods: data.monitorFlag == 1 ? 0 : 1, // 监测方式
                accessCode: data.accessCode, // 接入码
                calculateFlag: data.compeleteFlag, // 是否参与计算
                remark: data.remarks, // 备注
                years: data.yearLevel, // 年度
                pictures: JSON.stringify(pics)
            }
        },
        /**
         * 取消
         */
        cancle () {
            this.componentInit()
            PubSub.publish('submit:cancle', { data: this.currentFormInfo })
            this.goBack()
        },
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord (arr, id) {
            this.currentFormInfo[id] = arr
        },
        /**
         * 查询排污口的detail
         * @param id
         * @return {boolean}
         */
        async getPumpingStationDetail (id) {
            if (!id) {
                return false
            }
            let res = {}
            try {
                res = await this.$get(`${Api.info}/${id}`)
                this.getCurrentPumpingStation(res)
            } catch (e) {
                return true
            }
        },
        /**
         * 处理当前的排污口数据
         */
        getCurrentPumpingStation (res) {
            const position = res.longitude && res.latitude ? [res.latitude, res.longitude] : []
            this.currentFormInfo = new RiverMonitoring({
                name: res.name || '',
                code: res.code || '',
                region: res.regionId,
                watershed: res.watershedId,
                positionDesc: res.address,
                position: position,
                waterTarget: res.waterQuality, // 水质目标
                controlLevel: res.controlLevel, // 控制级别
                monitorFlag: res.monitoringMethods == 0 ? 1 : 0, // 监测方式
                accessCode: res.accessCode, // 接入码
                compeleteFlag: res.calculateFlag, // 是否参与计算
                remarks: res.remark, // 备注
                yearLevel: res.years, // 年度
                pic: this.getPictureList(res.pictures),
            })
            
            this.oldCode = res.code
        },
        /**
         * 获取图片列表
         * @param {String} val 文件列表字符串
         */
        getPictureList (val) {
            if (!val) {
                return []
            }
            const reg = /^[\'\"]+|[\'\"]+$/g
            const arr = JSON.parse(val)
            if (!arr || !Array.isArray(arr)) {
                return []
            }
            arr.forEach((item) => {
                item.status = "success"
                item.name = item.fileName
                item.url = `${this.downloadUrl}/${item.fileId}`
            })
            return arr
        },
        /**
         * @name: beforeCheckLocation
         * @test: test font
         * @msg: 
         * @param {*}
         * @return {*}
         */
        async beforeCheckLocation() {
            const locationRef = ['locationRef']
            const trueList = []
            try {
                for (let i = 0; i < locationRef.length; i ++) {
                    const flag = await this.$refs[locationRef[i]].checkoutForm()
                    if (flag) {
                        trueList.push(flag)
                    }
                }
                return trueList.length === locationRef.length
            }catch (e) {
                console.log(e)
            }
        }
    }
}
</script>

<style scoped lang="stylus">
    .form-con
        margin 0 auto
        width 84%
        justify-content space-between
        .auto-width
            width 100%
    .form-table
        padding-top 16px
        width 100%
        margin 0 auto
        margin-bottom 15px
        .line
            height 1px
            width 100%
            background #409eff
        span
            height 28px
            line-height 28px
            text-align center
            width 124px
            display flex
            font-size 12px
            align-items: center
            justify-content center
            color #fff
            border-radius 14px
            background #409eff
            padding 4px 8px
            margin -14px auto
    @media screen and (min-width: 1600px)
        .container
            .form
                .form-con
                    width 80% !important
                    margin 0 auto !important
</style>
<style lang="stylus">
    .select-location
        width 320px !important
    .look_level_select
        width 160px !important
    .look_level_date
        width 200px !important
    .look_level
        color #409EFF
        font-size 14px
        margin-left 8px
        cursor pointer
    .el-dialog__header
        padding 16px 16px 0 16px !important
    .el-dialog__body
        padding 16px 16px 20px 16px !important
</style>
