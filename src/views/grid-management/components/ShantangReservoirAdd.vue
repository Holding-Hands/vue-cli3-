<style lang="stylus" scoped>
    @import '~style/customStyle/archives.styl'
</style>
<template lang="pug">
    .container
        //- form-page-head(:pageTitle="`${pageTitle}水闸信息`" @goBack="goBack")
        .form
            el-form(:model="currentFormInfo" :rules="formRules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con")
                el-form-item(:class="dealFormItemClass()" prop="name" label="山塘水库名称：")
                    el-input(v-model="currentFormInfo.name" :clearable="true" size="mini" placeholder="请输入山塘水库名称" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="code"  :rules="codeRules" label="山塘水库编码：")
                    el-input(v-model="currentFormInfo.code" :clearable="true" size="mini" placeholder="请输入山塘水库编码" class="input-class")
                el-form-item(label='所属区划：' prop="region")
                    el-tree-select(v-model="currentFormInfo.region" @searchFun="selTreeSearchFun2" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label="所属水系：" prop="watershed")
                    el-tree-select(v-model="currentFormInfo.watershed" @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(prop="positionDesc" :class="dealFormItemClass()" label="坝址位置：")
                    el-input(v-model="currentFormInfo.positionDesc" :clearable="true" size="mini" placeholder="请输入位置" class="input-class")
                //- el-form-item(label="所属水厂：" :class="dealFormItemClass()" prop="waterFactor" )
                //-     el-select(placeholder="所属水厂" v-model="currentFormInfo.waterFactor" @change="changeWaterFactor")
                //-         el-option(v-for="item in waterFactorDatas"  :key="item.label"   :label="item.label" :value="item.value")
                el-form-item(label="坝址经纬度：" :class="dealFormItemClass()")
                    select-location(:width="320" ref="locationRef" class="select-location" dialogWidth="600px" :toFixedNum="6" v-model="currentFormInfo.position" :isClear="locationIsClear")
                el-form-item(:class="dealFormItemClass()" prop="totalCapacity" label-position="left" label="总库容：")
                    el-input(v-model="currentFormInfo.totalCapacity"  size="mini" placeholder="总库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="floodRegulation" label-position="left" label="调洪库容：")
                    el-input(v-model="currentFormInfo.floodRegulation"  size="mini" placeholder="调洪库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="catchmentArea" label-position="left" label="集水面积：")
                    el-input(v-model="currentFormInfo.catchmentArea"  size="mini" placeholder="集水面积" class="input-class")
                        template(slot="append") km
                            sup 2
                el-form-item(:class="dealFormItemClass()" prop="designFlood" label-position="left" label="设计洪水位：")
                    el-input(v-model="currentFormInfo.designFlood"  size="mini" placeholder="设计洪水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="checkFlood" label-position="left" label="校验洪水位：")
                    el-input(v-model="currentFormInfo.checkFlood"  size="mini" placeholder="校验洪水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="normalPool" label-position="left" label="正常蓄水位：")
                    el-input(v-model="currentFormInfo.normalPool"  size="mini" placeholder="正常蓄水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="xingliku" label-position="left" label="兴利库容：")
                    el-input(v-model="currentFormInfo.xingliku"  size="mini" placeholder="兴利库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="deadWater" label-position="left" label="死水位：")
                    el-input(v-model="currentFormInfo.deadWater"  size="mini" placeholder="死水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="deadStorage" label-position="left" label="死库容：")
                    el-input(v-model="currentFormInfo.deadStorage"  size="mini" placeholder="死库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="adjustWay" label="水库调节方式：")
                    el-select(v-model="currentFormInfo.adjustWay" filterable :clearable="true" size="mini" placeholder="请选择" class="input-class")
                        el-option(v-for="(item, index) in adjustWayOptions" :key="index" :value="item.value" :label="item.label")
                el-form-item(:class="dealFormItemClass()" prop="minimumFlow" label-position="left" label="最小下泄流量：")
                    el-input(v-model="currentFormInfo.minimumFlow"  size="mini" placeholder="最小下泄流量" class="input-class")
                        template(slot="append") m
                            sup 3
                            i /s
                el-form-item(:class="dealFormItemClass()" prop="waterType" label="水库等级：")
                    el-select(v-model="currentFormInfo.waterType" filterable :clearable="true" size="mini" placeholder="请选择" class="input-class")
                        el-option(v-for="(item, index) in waterFactorDatas" :key="index" :value="item.value" :label="item.label")
                el-form-item(prop="reservoirStatus" class="auto-width" label="水库现状：")
                    el-input(v-model="currentFormInfo.reservoirStatus" :clearable="true" size="mini" placeholder="水库现状")
                //- el-form-item(prop="remarks" label="备注：" class="auto-width")
                //-     el-input(v-model="currentFormInfo.remarks" type="textarea" :clearable="true" size="mini")
        .footer
            el-button(type="primary" @click="okFun" size="mini") 提交
            el-button(@click="cancle" size="mini") 取消
            
</template>

<script>
import PubSub from 'pubsub-js'
import "vue-leaflet-location-select/library/vue-leaflet-location-select.css"
import FormPageHead from "comp/form-page/FormPageHead"
import { queryCommonCode, dealCommonCode } from "script/utils/utils"
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { responseMsg } from 'script/utils/api-response'
import { commonApi, shantangApi as Api, getCompanyList } from 'script/api'
import { ShantangReservoir } from "entries/shantangReservoir/shantangReservoir"
import { ShantangReservoirRules } from "entries/shantangReservoir/rules"

export default {
    name: "ShantangReservoirAdd",
    components: {
        FormPageHead,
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
        waterTypeData: {
            type: Array,
            defalut: ()=>{
                return []
            }
        }
    },
    data () {
        return {
            isRequest: false,
            currentFormInfo: new ShantangReservoir(),  // 当前所有表单信息
            selectParams: {
                multiple: false,
                clearable: false,
                filterable: true,
                placeholder: '请选择'
            },
            oldCode: '',
            formRules: ShantangReservoirRules,  //校验规则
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
                                component: 'MountainReservoir',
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
            waterFactorDatas: [   //  水体类型
              
            ],
            adjustWayOptions: [],  //调节方式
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
    },
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    created () {
        this.waterFactorDatas = [...this.waterTypeData]
        this.initSelectOptions()
    },
    methods: {
        /**
         * @name: initSelectOptions
         * @test: test font
         * @msg: 初始化下拉
         * @param {*}
         * @return {*}
         */
        initSelectOptions() {
            queryCommonCode(['330'],'bims').then((res) => {
                // this.waterFactorDatas = dealCommonCode([res[0]])
                this.adjustWayOptions = dealCommonCode([res[0]])
            })
        },
        /**
         * @name: changeWaterFactor
         * @test: test font
         * @msg: 选择水厂
         * @param {*}
         * @return {*}
         */
        changeWaterFactor() {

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
            return {
                name: data.name,
                code: data.code,
                watershedId: data.watershed,
                regionId: data.region,
                longitude: data.position && data.position.length > 0 ? data.position[1] : '',
                latitude: data.position && data.position.length > 0 ? data.position[0] : '',

                location: data.positionDesc || '', /// 位置
                totalStorage: data.totalCapacity, // 总容量
                floodStorage: data.floodRegulation, // 调洪库容
                catchmentArea: data.catchmentArea, // 集水面积
                designFloodLevel: data.designFlood, // 设计洪水位
                checkFloodLevel: data.checkFlood, // 校验洪水位
                normalPoolLevel: data.normalPool, // 正常蓄水位
                usableStorage: data.xingliku, // 兴利库容
                deadWaterLevel: data.deadWater,  // 死水位
                deadStorage: data.deadStorage,  // 死库容
                adjustingWay: data.adjustWay,  // 调节方式
                minimumDischarge: data.minimumFlow,  // 最小下泄流量
                grade: data.waterType,  // 水体类型
                situation: data.reservoirStatus,  // 现状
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
            this.currentFormInfo = new ShantangReservoir({
                name: res.name || '',
                code: res.code || '',
                region: res.regionId,
                watershed: res.watershedId,
                // positionDesc: res.position,
                position: position,
                
                positionDesc: res.location, /// 位置
                totalCapacity: res.totalStorage, // 总容量
                floodRegulation: res.floodStorage, // 调洪库容
                catchmentArea: res.catchmentArea, // 集水面积
                designFlood: res.designFloodLevel, // 设计洪水位
                checkFlood: res.checkFloodLevel, // 校验洪水位
                normalPool: res.normalPoolLevel, // 正常蓄水位
                xingliku: res.usableStorage, // 兴利库容
                deadWater: res.deadWaterLevel,  // 死水位
                deadStorage: res.deadStorage,  // 死库容
                adjustWay: res.adjustingWay,  // 调节方式
                minimumFlow: res.minimumDischarge,  // 最小下泄流量
                waterType: res.grade,  // 水体类型
                reservoirStatus: res.situation,  // 现状
            })
            
            this.oldCode = res.code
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
