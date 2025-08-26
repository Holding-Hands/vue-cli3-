<style lang="stylus" scoped>
    @import '~style/customStyle/archives.styl'
</style>
<template lang="pug">
    .container
        .form
            el-form(:model="currentFormInfo" :rules="formRules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con")
                el-form-item(:class="dealFormItemClass()" prop="name" label="溢流口名称：")
                    el-input(v-model="currentFormInfo.name" :clearable="true" size="mini" placeholder="请输入溢流口名称" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="code"  :rules="codeRules" label="溢流口编码：")
                    el-input(v-model="currentFormInfo.code" :clearable="true" size="mini" placeholder="请输入编码" class="input-class")
                el-form-item(label="所属水系：" prop="watershed")
                    el-tree-select(v-model="currentFormInfo.watershed" @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(label='所属区划：' prop="region")
                    el-tree-select(v-model="currentFormInfo.region" @searchFun="selTreeSearchFun2" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label='所属污水厂：' prop="sewageFactory" :class="dealFormItemClass()")
                    el-select(v-model="currentFormInfo.sewageFactory" collapse-tags filterable clearable size="mini" class="input-class")
                        el-option(:value="item.id" :label="item.name" v-for="(item, index) in sewageFactoryOptions" :key="index")
                el-form-item(prop="positionDesc" :class="dealFormItemClass()" label="地址：")
                    el-input(v-model="currentFormInfo.positionDesc" :clearable="true" size="mini" placeholder="请输入位置" class="input-class")
                el-form-item(label="经纬度：" :class="dealFormItemClass()")
                    select-location(:width="320" ref="locationRef" class="select-location" dialogWidth="600px" :toFixedNum="6" v-model="currentFormInfo.position" :isClear="locationIsClear")
                el-form-item(:class="dealFormItemClass()" prop="CODconcentration" label="出水COD浓度：")
                    el-input(v-model="currentFormInfo.CODconcentration" :clearable="true" size="mini" placeholder="请输入" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="overflowPeak" label="触发溢流峰值：")
                    el-input(v-model="currentFormInfo.overflowPeak" :clearable="true" size="mini" placeholder="请输入" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="protectionPerson" label="环保负责人：")
                    el-input(v-model="currentFormInfo.protectionPerson" :clearable="true" size="mini" placeholder="请输入" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="protectionIphone" label="环保负责人电话：")
                    el-input(v-model="currentFormInfo.protectionIphone" :clearable="true" size="mini" placeholder="请输入" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="protectionFax" label="环保负责人传真：")
                    el-input(v-model="currentFormInfo.protectionFax" :clearable="true" size="mini" placeholder="请输入" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="aboutVideos" label="关联视频：")
                    el-input(v-model="currentFormInfo.aboutVideos" :clearable="true" size="mini" placeholder="请输入" class="input-class" ref="videoRef")
                    span.add_links(@click="addLinks()") +
                ul.video_links_list
                    li.video_item(v-for="(item,index) in aboutLinksData" :key="index") 
                        span.text(:title="item") {{item}}
                        span.del_link(@click="delLinks(item,index)") x
                //- el-form-item(prop="pic" label="关联视频：" class="drainOutlet-form auto-width")
                //-     el-upload(
                //-         class="drainOutlet-size"
                //-         :action="uploadUrl"
                //-         :accept="'video/*'"
                //-         list-type="picture-card"
                //-         :on-preview="handlePictureCardPreview"
                //-         :on-remove="handleRemove"
                //-         :on-change="onChange"
                //-         size="mini"
                //-         :file-list="currentFormInfo.pic"
                //-         :before-upload="beforeAvatarUpload"
                //-         :on-error="errorUpload"
                //-     )
                //-         i(class="el-icon-plus")
                //-     el-dialog(:visible.sync="dialogVisible" fullscreen)
                //-         img(width="100%" :src="dialogImageUrl" alt="")
        .footer
            el-button(type="primary" @click="okFun" size="mini") 提交
            el-button(@click="cancle" size="mini") 取消
            
</template>

<script>
import PubSub from 'pubsub-js'
import "vue-leaflet-location-select/library/vue-leaflet-location-select.css"
import { queryCommonCode, dealCommonCode } from "script/utils/utils"
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { responseMsg } from 'script/utils/api-response'
import { commonApi, overflowPortApi as Api, fileDownload, fileUpload, getCompanyList } from 'script/api'
import { OverflowPort } from "entries/overflowPort/overflowPort"
import { OverflowPortRules } from "entries/overflowPort/rules"
export default {
    name: "OverflowPortAdd",
    components: {
        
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
        currentDataType: {
            type: Object,
            default: () => {
                return {
                    node: {},
                    label: ''
                }
            }
        },
    },
    data () {
        return {
            isRequest: false,
            currentFormInfo: new OverflowPort(),  // 当前所有表单信息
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
            formRules: OverflowPortRules,  //校验规则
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
                new Rule({ required: true,trigger: 'blur', message: '编码不能为空' }),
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
                                prefix: 'facilities',
                                component: 'SewageOverflowOutlet',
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
            sewageFactoryOptions: [],  //污水厂
            aboutLinksData: [], // 关联视频链接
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
        console.log("测试")
    },
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    created () {
        this.getPolluteData()
    },
    methods: {
        /**
         * @name: getPolluteData
         * @test: test font
         * @msg: 获取污水厂数据
         * @param {*}
         * @return {*}
         */
        async getPolluteData() {
            // stationCodes=8
            const url = "/water/client/queryStationList"
            const resp = await this.$get(url,{
                treeType: this.currentDataType.type == 'area' ? 1 : 0,
                treeId: this.currentDataType.node.id || -1,
                stationCodes: 8
            },'pollutionNew')
            this.sewageFactoryOptions = (resp && resp[0].data) ? resp[0].data : []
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
            console.log(file,fileList)
            this.currentFormInfo.pic = [...fileList]
        },
        /**
         * 文件选择 // 文件上传成功 // 文件上传失败
         * @param file {object}
         * @param fileList {Array}  选择的文件数组
         * @returns {boolean}
         */
        onChange (file, fileList) {
            console.log(file,fileList)
            if (file.status == "ready") {
                this.fileList = []
                this.currentFormInfo.pic = fileList
                console.log(this.currentFormInfo.pic)
            } else if (file.status == 'success') {
                file.response.url = `${this.downloadUrl} + `
            }
            console.log(this.currentFormInfo.pic)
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
         * @name: addLinks
         * @test: test font
         * @msg: 添加链接
         * @param {*}
         * @return {*}
         */
        addLinks() {
            this.$refs.videoRef.focus()
            if(this.currentFormInfo.aboutVideos) {  
                this.$refs.form.validateField('aboutVideos',async (valid) => {
                    if(valid) {
                        return false
                    }
                    this.aboutLinksData.push(this.currentFormInfo.aboutVideos)
                    this.currentFormInfo.aboutVideos = ''  // 添加之后清空
                })
            }
        },
        /**
         * @name: delLinks
         * @test: test font
         * @msg: 删除一个链接
         * @param {*}
         * @return {*}
         */
        delLinks(item , index) {
            let info = this
            this.$confirm("此操作将删除该数据, 是否继续?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            }).then( () => {
                info.aboutLinksData.splice(index,1)
            })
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
                    const data = this.tranformPostData(this.currentFormInfo)
                    if (this.pageInfo.addPageFlag != 1) {
                        data.id = this.currentWaterId
                    }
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
         * 转换公示牌提交数据
         * @param {Object} 
         */
        tranformPostData (data) {
            let sewageFactoryOptionsObj = {}
            if(data.sewageFactory) {
                sewageFactoryOptionsObj = this.sewageFactoryOptions.filter(item=>item.id == data.sewageFactory)[0]
            }
            let videoUrls = ''
            if(Array.isArray(this.aboutLinksData) && this.aboutLinksData.length > 0) {
                videoUrls = this.aboutLinksData.join(',')
            }
            return {
                name: data.name,
                code: data.code,
                watershedId: data.watershed,
                regionId: data.region,
                longitude: data.position && data.position.length > 0 ? data.position[1] : '',
                latitude: data.position && data.position.length > 0 ? data.position[0] : '',
                address: data.positionDesc || '',
                codConcentration: data.CODconcentration, // 出水COD浓度
                overflowPeak: data.overflowPeak, // 触发溢流峰值
                envProtectionPerson: data.protectionPerson, // 环保负责人
                envProtectionPersonTel: data.protectionIphone, //   环保负责人电话
                envProtectionPersonFax: data.protectionFax, // 环保负责人传真
                sewageTreatmentPlantId: sewageFactoryOptionsObj.id ? sewageFactoryOptionsObj.id : '',//   所属污水厂id
                sewageTreatmentPlantName: sewageFactoryOptionsObj.name ? sewageFactoryOptionsObj.name : '', // 所属污水厂名称
                // videoUrls: JSON.stringify(pics)
                videoUrls: videoUrls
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
         * 查询公示牌的detail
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
            this.currentFormInfo = new OverflowPort({
                name: res.name || '',
                code: res.code || '',
                region: res.regionId,
                watershed: res.watershedId,
                positionDesc: res.address,
                position: position,
                // videoUrls: '', // 视频
                CODconcentration: res.codConcentration, // 出水COD浓度
                overflowPeak: res.overflowPeak, // 触发溢流峰值
                protectionPerson: res.envProtectionPerson, // 环保负责人
                protectionIphone: res.envProtectionPersonTel, //   环保负责人电话
                protectionFax: res.envProtectionPersonFax, // 环保负责人传真
                sewageFactory: res.sewageTreatmentPlantId,  // 污水厂名称
                // sewageTreatmentPlantId: '',//   所属污水厂id
                // sewageTreatmentPlantName: '', // 所属污水厂名称
            })
            this.aboutLinksData = res.videoUrls.split(',')
            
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
    .add_links
        display inline-block
        width 20px
        height 20px
        background #67C23A
        border-radius 50%
        color #fff
        text-align center
        line-height 16px
        cursor pointer
        font-size 18px
        margin-left 10px
        position relative
    .video_links_list
        width 100%;
        box-sizing border-box
        padding-left 200px
        margin-top 5px
        .video_item 
            display flex
            width 100%
            margin-bottom 10px
            align-items center
            .text
                max-width calc(100% - 30px)
                display block
                color #606266
                overflow hidden
                white-space nowrap
                text-overflow  ellipsis
                word-wrap break-word
            .del_link
                margin-left 8px
                display none
                width 14px
                height 14px
                line-height 12px
                text-align center
                background #DCDFE6
                color #fff
                cursor pointer
                border-radius 50%
                font-size 12px
            &:hover
                .del_link 
                    display block
            
</style>
