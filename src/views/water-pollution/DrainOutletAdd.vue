<style lang="stylus" scoped>
    @import '~style/customStyle/archives.styl'
</style>
<template lang="pug">
    .container
        //- form-page-head(:pageTitle="`${pageTitle}排水口`" @goBack="goBack")
        .form
            el-form(:model="currentDrainOutletInfo" :rules="drainOutletRules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con")
                el-form-item(:class="dealFormItemClass()" prop="name" label="排水口名称：")
                    el-input(v-model="currentDrainOutletInfo.name" :clearable="true" size="mini" placeholder="请输入排水口名称" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="code"  :rules="codeRules" label="排水口编码：")
                    el-input(v-model="currentDrainOutletInfo.code" :clearable="true" size="mini" placeholder="请输入排水口编码" class="input-class")
                el-form-item(label="所属水系：" prop="watershed")
                    el-tree-select(v-model="currentDrainOutletInfo.watershed" @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(label='所属区划：' prop="region")
                    el-tree-select(v-model="currentDrainOutletInfo.region" @searchFun="selTreeSearchFun2" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label='所在水功能区：' :class="dealFormItemClass()" prop="waterFunctional")
                    el-select(v-model="currentDrainOutletInfo.waterFunctional" filterable clearable size="mini" class="input-class")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in waterFunctionalOptions" :key="index")
                el-form-item(label='排水口类型：' :class="dealFormItemClass()" prop="drainOutletType")
                    el-select(v-model="currentDrainOutletInfo.drainOutletType" filterable clearable size="mini" class="input-class")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in outfallOptions" :key="index")
                el-form-item(label='是否为排污口：' prop="scale" :class="dealFormItemClass()")
                    el-radio-group(v-model="currentDrainOutletInfo.scale"  class="input-class" @change="scaleChane")
                        el-radio(:label="item.value" :key="index" v-for="(item, index) in isOutletOptions") {{item.label}}
                el-form-item(label='污水类型：' :class="dealFormItemClass()" prop="sewageType")
                    el-select(v-model="currentDrainOutletInfo.sewageType" :disabled="currentDrainOutletInfo.scale == 0" filterable clearable size="mini" class="input-class")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in sewageOptions" :key="index")
                el-form-item(label='排放去向：' :class="dealFormItemClass()" prop="disposalDestination")
                    el-select(v-model="currentDrainOutletInfo.disposalDestination" filterable clearable size="mini" class="input-class" @change="disposalDestinationChange")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in emissionDirectionOptions" :key="index")
                el-form-item(label="污水处理厂：" prop="sewageTreatmentPlant" v-if="currentDrainOutletInfo.disposalDestination == '3112005'" :class="dealFormItemClass()")
                    el-select(v-model="currentDrainOutletInfo.sewageTreatmentPlant" :disabled="currentDrainOutletInfo.scale == 0" filterable clearable size="mini" class="input-class")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in sewageTreatmentList" :key="index")
                el-form-item(label="受纳水体：" prop="acceptWatershed" v-else :class="dealFormItemClass()")
                    el-tree-select(v-model="currentDrainOutletInfo.acceptWatershed" @searchFun="selTreeSearchFun3" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectAccept" :selectParams="selectParams" :treeParams="treeParamsAccept")
                el-form-item(label='排放规律：' prop="emissionLaw" :class="dealFormItemClass()")
                    el-select(v-model="currentDrainOutletInfo.emissionLaw" filterable clearable size="mini" class="input-class")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in emissionLawOptions" :key="index")
                el-form-item(prop="intermittentEmissionPeriod" :class="dealFormItemClass()" label="间歇式排放时段：")
                    el-input(v-model="currentDrainOutletInfo.intermittentEmissionPeriod" :clearable="true" size="mini" placeholder="请输入间歇式排放时段" class="input-class")
                el-form-item(label='排水方式：' prop="emissionMode" :class="dealFormItemClass()")
                    el-select(v-model="currentDrainOutletInfo.emissionMode" collapse-tags multiple filterable clearable size="mini" class="input-class")
                        el-option(:value="item.value" :label="item.label" v-for="(item, index) in waterEnterWaterWayOptions" :key="index")
                el-form-item(:class="dealFormItemClass()" prop="designEmissionVolume" label-position="left" label="设计排水量：")
                    el-input(v-model="currentDrainOutletInfo.designEmissionVolume"  size="mini" placeholder="设计排水量" class="input-class")
                        template(slot="append") 万t/d
                        
                el-form-item(prop="dischargeScale" :class="dealFormItemClass()" label="排放规模：")
                    el-input(v-model="currentDrainOutletInfo.dischargeScale" :clearable="true" size="mini" placeholder="请输入排放规模" class="input-class")
                    
                el-form-item(prop="dischargeCaliber" :class="dealFormItemClass()" label="排放口径：")
                    el-input(v-model="currentDrainOutletInfo.dischargeCaliber" :clearable="true" size="mini" placeholder="请输入排放口径" class="input-class")
                    
                el-form-item(prop="positionDesc" :class="dealFormItemClass()" label="位置：")
                    el-input(v-model="currentDrainOutletInfo.positionDesc" :clearable="true" size="mini" placeholder="请输入位置" class="input-class")
                el-form-item(label="位置经纬度：" :class="dealFormItemClass()")
                    select-location(:width="320" ref="locationRef" class="select-location" dialogWidth="600px" :toFixedNum="6" v-model="currentDrainOutletInfo.position")
                el-form-item(label='是否关联监测设备：' prop="deviceFlag" :class="dealFormItemClass()")
                    el-radio-group(v-model="currentDrainOutletInfo.deviceFlag" class="input-class")
                        el-radio(:label="item.value" :key="index" v-for="(item, index) in relevanceDeviceOptions" @change="relevanceDeviceChange") {{item.label}}
                el-form-item(class="slot-width" style="width: 512px" v-if="currentDrainOutletInfo.deviceFlag == 0")
                    template()
                        div(style = "visibility: hidden;")
                el-form-item(label='MN号：' v-else prop="mnCode" :class="dealFormItemClass()")
                    mn-code-select(v-model="currentDrainOutletInfo.mnCode" :isUnique="true" :uniqueProps="uniqueProps" :defaultOptions="currentMnCodeOptions" @emitMnCodeOptions="getMnCodeOptions" class="input-class")
                el-form-item(prop="note" label="备注：" class="auto-width")
                    el-input(v-model="currentDrainOutletInfo.note" :clearable="true" size="mini")
                el-form-item(prop="pic" label="排水口图片：" class="drainOutlet-form auto-width")
                    el-upload(
                        class="drainOutlet-size"
                        :action="uploadUrl"
                        list-type="picture-card"
                        :on-preview="handlePictureCardPreview"
                        :on-remove="handleRemove"
                        :on-change="onChange"
                        size="mini"
                        :file-list="currentDrainOutletInfo.pic"
                        :before-upload="beforeAvatarUpload"
                        :on-error="errorUpload"
                    )
                        i(class="el-icon-plus")
                    el-dialog(:visible.sync="dialogVisible" fullscreen)
                        img(width="100%" :src="dialogImageUrl" alt="")
        .footer
            el-button(@click="cancle" size="mini") 取消
            el-button(type="primary" @click="okFun" size="mini") 确定
</template>

<script>
import PubSub from 'pubsub-js'
import "vue-leaflet-location-select/library/vue-leaflet-location-select.css"
import MnCodeSelect from "comp/common/MnCodeSelect"
import FormPageHead from "comp/form-page/FormPageHead"
import { queryCommonCode, dealCommonCode } from "script/utils/utils"
import Rule, { PageInfo, validateTextLength } from "../../entries/common"
import { responseMsg } from 'script/utils/api-response'
import { commonApi, drainApi as Api, fileDownload, fileUpload, getCompanyList } from '../../scripts/api'
import { DrainOutlet } from "../../entries/drainOutlet/drainOutlet"
import { drainOutletRules } from "../../entries/drainOutlet/rules"

export default {
    name: "DrainOutletAdd",
    components: {
        FormPageHead,
        MnCodeSelect },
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
        }
    },
    data () {
        return {
            isRequest: false,
            sewageTreatmentList: [], // 污水处理厂
            emissionLawOptions: [], // 排放规律
            emissionDirectionOptions: [], // 排放方向
            outfallOptions: [], // 排水口类型
            sewageOptions: [], // 污水类型
            currentDrainOutletInfo: new DrainOutlet(),
            uniqueProps: {
                prefix: 'drainage',
                component: 'Drain',
            },
            selectParams: {
                multiple: false,
                clearable: false,
                filterable: true,
                placeholder: '请选择'
            },
            oldCode: '',
            dialogImageUrl: '',
            dialogVisible: false,
            drainOutletRules: drainOutletRules,
            elTreeSelectStyle: {
                width: '320px'
            },
            treeParamsBasin: {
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
            treeParamsArea: {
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
            // 收纳水体
            treeParamsAccept: {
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
            // 环境功能区列表
            waterFunctionalOptions: [],
            // 排污口类型
            drainOutletTypeOptions: [
                {
                    label: '工业废水排污口',
                    value: '1'
                },
                {
                    label: '生活废水排污口',
                    value: '2'
                },
                {
                    label: '混合污废水排污口',
                    value: '3'
                }
            ],
            // 排水方式
            waterEnterWaterWayOptions: [
                {
                    label: '明渠',
                    value: '1'
                }
            ],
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
            isOutletOptions: [
                {
                    value: 1,
                    label: '是'
                },
                {
                    value: 0,
                    label: '否'
                }
            ],
            scaleOptions: [
                {
                    value: 1,
                    label: '规模以上'
                },
                {
                    value: 2,
                    label: '规模以下'
                }
            ],
            // 排放方式
            emissionWayOptions: [],
            uploadUrl: '',
            currentMnCodeOptions: [],
            codeRules: [
                new Rule({required: true,trigger: 'blur', message: '排污口编码不能为空' }),
                new Rule({ required: true, trigger: 'blur', message: '编码只能是数字、字母、下划线' }, (rule, value, callback) => {
                    if (!(/^[A-Za-z0-9_]+$/.test(value))) {
                        callback(new Error('代码只能是数字、字母、下划线'))
                    } else {
                        callback()
                    }
                }),
                validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 }),
                /*new Rule({ message: '排污口编码不能为空' }),
                validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 }),
                new Rule({ required: true, trigger: 'blur', message: '编码只能是数字、字母、下划线' }, (rule, value, callback) => {
                    if (!(/^[A-Za-z0-9_]+$/.test(value))) {
                        callback(new Error('代码只能是数字、字母、下划线'))
                    } else {
                        callback()
                    }
                }),*/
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
            ]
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
                        this.currentDrainOutletInfo.watershed = this.pageInfo.query.currentNode.node.id
                    }
                    if(this.pageInfo.query && this.pageInfo.query.currentNode  && this.pageInfo.query.currentNode.type === 'area') {
                        this.currentDrainOutletInfo.region = this.pageInfo.query.currentNode.node.id
                    }
                    this.currentDrainOutletInfo.mnCode = []
                    this.currentMnCodeOptions = []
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
                    this.getFuncationAreaList(params)
                }
            }
        },
        currentWaterId: {
            immediate: true,
            handler (val, oldVal) {
                if (val) {
                    this.getDrainOutletDetail(val)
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
    },
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    created () {
        this.initComponentData()
    },
    methods: {
        /**
         * @param file
         * @param err
         * @param fileList
         */
        errorUpload (err, file, fileList) {
            this.$message({
                message: "文件上传失败",
                type: "error",
                center: true
            })
        },
        beforeAvatarUpload (file) {
            const isLt2M = file.size / 1024 / 1024 < 50
            if (!isLt2M) {
                this.$message.error("上传文件大小不能超过 50MB!")
            }
            const listLength = this.currentDrainOutletInfo.pic.length
            if (listLength > 5) {
                this.$message.error("最多只能上传5份附件!")
                return false
            }
            return isLt2M
        },
        /**
         * 获取公共代码 302 :排污口类型  303 排放规律 304 排水方式  310 排水口类型  309  污水类型  313   308  排放去向
         */
        async initComponentData () {
            const codeMap = new Map().set('302', 'drainOutletTypeOptions').set('304', 'waterEnterWaterWayOptions').set('306', 'relevanceDeviceOptions').set('310', 'outfallOptions').set('309', 'sewageOptions').set('308', 'emissionDirectionOptions').set('303', 'emissionLawOptions')
            const selectOptions = await queryCommonCode([302, 303, 304, 310, 308, 309])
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
            this.currentDrainOutletInfo = new DrainOutlet({
                scale: this.scaleOptions[0].value,
                relevanceDevice: this.relevanceDeviceOptions[0].value,
                deviceFlag: this.relevanceDeviceOptions[0].value // 是否关联设备
            })
            this.sewageTreatmentList = await this.getSewageTreatmentList()
        },
        /**
         * 加载污水处理厂数据
         */
        async getSewageTreatmentList () {
            try {
                const res = await this.$get(getCompanyList, { enterpriseType: '02', offset: 0, limit: 200 }, 'pollution')
                return res.entries ? res.entries.map((item, index) => {
                    return {
                        ...item,
                        value: item.id,
                        label: item.companyName
                    }
                }) : []
            }catch (e) {
                return []
            }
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
                this.currentDrainOutletInfo.mnCode = []
                PubSub.publish('submit:success')
                this.$emit('page:back')
            }, 0)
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
                if (this.$refs.treeSelectAccept) {
                    this.$refs.treeSelectAccept.treeDataUpdateFun(data.treeData.basin)
                    this.treeParamsAccept['default-expanded-keys'] = data.treeData.basin.length > 0 ? [data.treeData.basin[0].id] : []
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
                this.currentDrainOutletInfo = new DrainOutlet({
                    scale: this.scaleOptions[0].value,
                    relevanceDevice: this.relevanceDeviceOptions[0].value,
                    deviceFlag: this.relevanceDeviceOptions[0].value // 是否关联设备
                })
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
                    const data = this.tranformPostData(this.currentDrainOutletInfo)
                    if (this.pageInfo.addPageFlag != 1) {
                        data.id = this.currentWaterId
                    }
                    console.log(data)
                    console.log(this.currentDrainOutletInfo)
                    const res = await this.$post(url, data)
                    responseMsg(
                        res.success,
                        this.pageTitle,
                        this.goBack
                    )
                    this.isRequest = false
                    PubSub.publish('submit:before', { data: this.currentDrainOutletInfo })
                }catch (e) {
                    console.log(e)
                    this.isRequest = false
                }
                // this.$emit('page:back', { data: this.currentDrainOutletInfo })
                // this.goBack()
            })
        },
        /**
         * 转换排污口提交数据
         * @param {Object} 排污口
         */
        tranformPostData (data) {
            return {
                name: data.name,
                code: data.code,
                watershedId: data.watershed,
                regionId: data.region,
                longitude: data.position && data.position.length > 0 ? data.position[1] : '',
                latitude: data.position && data.position.length > 0 ? data.position[0] : '',
                position: data.positionDesc || '',
                type: data.drainOutletType || '', // 排水口类型
                waterEnvFunAreaId: data.waterFunctional || '',
                deviceFlag: data.deviceFlag,
                pictures: this.postPictureStr(data.pic),
                sewageType: data.sewageType, // 污水类型
                description: data.note,
                receivingWaters: data.acceptWatershed, // 收纳水体
                sewageTreatmentPlant: data.sewageTreatmentPlant, // 污水厂
                emissionMode: Array.isArray(data.emissionMode) ? data.emissionMode.join(',') : '', // 排水方式
                accessCode: data.mnCode && Array.isArray(data.mnCode) && data.mnCode.length > 0 ? data.mnCode.join(',') : '',
                disposalDestination: data.disposalDestination, // 排放去向
                isSewageOutlet: data.scale,
                emissionLaw: data.emissionLaw, // 排放规律
                intermittentEmissionPeriod: data.intermittentEmissionPeriod, //间断式排放时段
                designEmissionVolume: data.designEmissionVolume,
                dischargeCaliber: data.dischargeCaliber,
                dischargeScale: data.dischargeScale
            }
        },
        /**
         * 取消
         */
        cancle () {
            this.componentInit()
            PubSub.publish('submit:cancle', { data: this.currentDrainOutletInfo })
            this.goBack()
        },
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord (arr, id) {
            this.currentDrainOutletInfo[id] = arr
        },
        /**
         * 查询排污口的detail
         * @param id
         * @return {boolean}
         */
        async getDrainOutletDetail (id) {
            if (!id) {
                return false
            }
            let res = {}
            try {
                res = await this.$get(`${Api.info}/${id}`)
                this.getCurrentDrainOutlet(res)
            } catch (e) {
                return true
            }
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
         * 转换图片字符串
         */
        postPictureStr (res) {
            const attachment = []
            if (Array.isArray(res)) {
                res.forEach((item) => {
                    if (item.status == "success") {
                        if (item.response) {
                            attachment.push({ fileName: item.response[0].FILENAME, fileId: item.response[0].ID })
                        } else {
                            attachment.push({ fileName: item.name, fileId: item.fileId })
                        }
                    }
                })
                return JSON.stringify(attachment)
            }
            return ''
        },
        /**
         * 处理当前的排污口数据
         */
        getCurrentDrainOutlet (res) {
            const position = res.longitude && res.latitude ? [res.latitude, res.longitude] : []
            const mnCode = res.accessCode.length > 0 ? res.accessCode.split(',') : []
            this.currentMnCodeOptions = mnCode
            const validData = [0, 1, '0', '1']
            this.currentDrainOutletInfo = new DrainOutlet({
                name: res.name || '',
                code: res.code || '',
                region: res.regionId,
                sewageType: res.sewageType, // 污水类型
                watershed: res.watershedId,
                positionDesc: res.position,
                drainOutletType: res.type,
                waterFunctional: res.waterEnvFunAreaId ? res.waterEnvFunAreaId : '',
                deviceFlag: res.deviceFlag,
                pic: this.getPictureList(res.pictures),
                note: res.description || '',
                acceptWatershed: res.receivingWaters, // 收纳水体
                sewageTreatmentPlant: res.sewageTreatmentPlant, // 污水处理
                relevanceDevice: res.deviceFlag && res.deviceFlag !== '0' && res.deviceFlag != 0 ? res.deviceFlag : this.relevanceDeviceOptions[0].value,
                designEmissionVolume: res.designEmissionVolume || '',
                mnCode: res.accessCode.length > 0 ? res.accessCode.split(',') : [],
                emissionLaw: res.emissionLaw, // 排放规律
                intermittentEmissionPeriod: res.intermittentEmissionPeriod,
                scale: validData.includes(res.isSewageOutlet) ? res.isSewageOutlet : this.scaleOptions[0].value,
                position: position,
                emissionMode: res.emissionMode ? res.emissionMode.split(',') : [],
                disposalDestination: res.disposalDestination, // 排放去向
                dischargeCaliber: res.dischargeCaliber,
                dischargeScale: res.dischargeScale,
            })
            if (res.disposalDestination) {
                this.disposalDestinationChange()
            }
            this.scaleChane(res.isSewageOutlet)
            
            this.oldCode = res.code
        },
        /**
         * 设备关联与否
         * @param val
         */
        relevanceDeviceChange (val) {
            console.log(val)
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
                this.currentDrainOutletInfo.pic = fileList
            } else if (file.status == 'success') {
                file.response.url = `${this.downloadUrl} + `
            }
        },
        /**
         * 获取水功能区列表
         */
        async getFuncationAreaList (params) {
            const res = await this.$get(Api.getFunctionList, {}, 'bims')
            this.waterFunctionalOptions =  res.length ? res.map((item, index) => {
                return {
                    ...item,
                    value: item.id,
                    label: item.name
                    
                }
            }) : []
        },
        /**
         * 排放方式修改
         * @param value
         */
        disposalDestinationChange(value) {
            const currentWay = this.emissionDirectionOptions.find((item, index) => {
                return item.value == value
            })
            if (currentWay && currentWay.label.indexOf('污水处理') < 0) {
                this.$nextTick(() => {
                    this.updateSelectTreeData(this.pageInfo.query)
                })
            }
        },
        /**
         * 是否排口修改
         * @param value
         */
        scaleChane(value) {
            if(!value) {
                this.currentDrainOutletInfo.sewageType = ''
            }
        },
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
</style>
