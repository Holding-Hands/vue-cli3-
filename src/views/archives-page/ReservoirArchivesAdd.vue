<style lang="stylus" scoped>
    @import '~style/customStyle/archives.styl'
</style>
<template lang="pug">
    div
        .form
            el-form(:model="currentArchivesInfo" :rules="reservoirArchivesRules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con")
                el-form-item(:class="dealFormItemClass()" prop="watershedName" label="流域名称：")
                    el-input(v-model="currentArchivesInfo.watershedName" :clearable="true" size="mini" placeholder="请输入流域名称" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="watershedCode" :rules="codeRules" label="流域代码：")
                    el-input(v-model="currentArchivesInfo.watershedCode" :clearable="true" size="mini" placeholder="请输入流域代码" class="input-class")
                el-form-item(label='所属区划：' prop="region")
                    el-tree-select(v-model="currentArchivesInfo.region" @node-click="parentNodeChange" @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label="所属上级流域：" prop="parentWatershed")
                    el-tree-select(v-model="currentArchivesInfo.parentWatershed" @node-click="parentNodeChange" :disabled="isDisabledWatershed" @searchFun="selTreeSearchFun2" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(:class="dealFormItemClass()" prop="address" label="坝址位置：")
                    el-input(v-model="currentArchivesInfo.address" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入坝址位置" class="input-class")
                el-form-item(label="坝址经纬度：" prop="position")
                    select-location(@input="getLocationCoord" ref="locationRef" :disable="waterTypeIsEdit" locationId="position" mapId="position" :value="currentArchivesInfo.position" :isClear="locationIsClear")
                el-form-item(:class="dealFormItemClass()" prop="sumCapacity" label="总库容：")
                    el-input(v-model="currentArchivesInfo.sumCapacity" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入总库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="dispatchCapacity" label-position="left" label="调洪库容：")
                    el-input(v-model="currentArchivesInfo.dispatchCapacity" :clearable="true"  :disabled="waterTypeIsEdit" size="mini" placeholder="请输入调洪库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="pondingAreaNumber" label="集水面积：")
                    el-input(v-model="currentArchivesInfo.pondingAreaNumber" :clearable="true" :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入集水面积" class="input-class")
                        template(slot="append") km
                            sup 2
                el-form-item(prop="desginHeight" label-position="left" label="设计洪水位：")
                    el-input(v-model="currentArchivesInfo.desginHeight" :clearable="true" :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入设计洪水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="verifyHeight" label="校验洪水位m：")
                    el-input(v-model="currentArchivesInfo.verifyHeight" :clearable="true"  :disabled="waterTypeIsEdit"  size="mini" placeholder="校验洪水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="normalHeight" label="正常蓄水位：")
                    el-input(v-model="currentArchivesInfo.normalHeight" :clearable="true"  :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入正常蓄水位" class="input-class")
                        template(slot="append") m
                el-form-item(prop="buildCapacity" label-position="left" label="兴利库容：")
                    el-input(v-model="currentArchivesInfo.buildCapacity" :clearable="true"  size="mini" placeholder="请输入兴利库容(万m3)" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="dieHeight" label="死水位：")
                    el-input(v-model="currentArchivesInfo.dieHeight" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入死水位" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="dieCapacity" label="死库容：")
                    el-input(v-model="currentArchivesInfo.dieCapacity" :clearable="true"  :disabled="waterTypeIsEdit" size="mini" placeholder="请输入死库容" class="input-class")
                        template(slot="append") 万m
                            sup 3
                el-form-item(:class="dealFormItemClass()" prop="adjustWay" label="水库调节方式：")
                    el-select(v-model="currentArchivesInfo.adjustWay" filterable :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请选择" class="input-class")
                        el-option(v-for="(item, index) in adjustWayOptions" :key="index" :value="item.value" :label="item.label")
                el-form-item(:class="dealFormItemClass()" prop="littleFlow" label="最小下泄流量：")
                    el-input(v-model="currentArchivesInfo.littleFlow" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入最小下泄流量" class="input-class")
                        template(slot="append") m
                            sup 3
                            i /s
                el-form-item(label='是否为重点水库：' prop="isKeyReservoir" :class="dealFormItemClass()")
                    el-radio-group(v-model="currentArchivesInfo.isKeyReservoir" class="input-class")
                        el-radio(:label="item.value" :key="index" v-for="(item, index) in reservoirOptions" @change="reservoirChange") {{item.label}}
                //- el-form-item(class="slot-width")
                //-     template()
                //-         div(style = "visibility: hidden;")
                el-form-item(prop="reservoirStatus" label="水库现状：" style="width: 100%")
                    el-input(v-model="currentArchivesInfo.reservoirStatus" :clearable="true"  :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入水库现状")
        .footer
            el-button(@click="cancle" size="mini") 取消
            el-button(type="primary" @click="okFun" size="mini") 确定
</template>

<script>
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { ReservoirBaseArchives } from "entries/archives/archives"
import { reservoirArchivesRules } from "entries/archives/rules"
import PubSub from 'pubsub-js'
import { archivesApi as Api, commonApi } from "script/api"
import { queryCommonCode } from "script/utils/utils"

export default {
    name: "ReservoirArchivesAdd",
    props: {
        labelWidth: {
            type: Number,
            default: () => {
                return 160
            }
        },
        pageInfo: {
            type: Object,
            default: () => {
                return new PageInfo({ pageFlag: 2, query: {}, addPageFlag: 2 })
            }
        },
        waterTypeIsEdit: {
            type: Boolean,
            default: () => {
                return false
            }
        }
    },
    data () {
        return {
            oldCode: '',
            selectParams: {
                multiple: false,
                clearable: true,
                placeholder: '请选择'
            },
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
            oldArchivesInfo: new ReservoirBaseArchives(),
            currentArchivesInfo: new ReservoirBaseArchives(),
            adjustWayOptions: [
                {
                    label: '无调节',
                    value: 1
                },
                {
                    label: '日调节',
                    value: 2
                },
                {
                    label: '周调节',
                    value: 3
                },
                {
                    label: '月调节',
                    value: 1
                },
                {
                    label: '季调节',
                    value: 2
                }
            ],
            locationIsClear: false,
            reservoirArchivesRules: { ...reservoirArchivesRules },
            codeRules: [
                new Rule({ message: '流域代码不能为空' }),
                validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 }),
                new Rule({ required: true, trigger: 'blur', message: '编码只能是数字、字母、下划线' }, (rule, value, callback) => {
                    if (!(/^[A-Za-z0-9_]+$/.test(value))) {
                        callback(new Error('编码只能是数字、字母、下划线'))
                    } else {
                        callback()
                    }
                }),
                new Rule({ required: true, trigger: 'blur', message: '该编码已经存在' }, (rule, value, callback) => {
                    if (value != "" && value != null) {
                        if (this.pageInfo.addPageFlag !== 1) {
                            if (this.oldCode == value) {
                                callback()
                                return false
                            }
                        }
                        this.$get(commonApi.basinUniqueApi, {
                            code: value
                        }, 'bims').then(response => {
                            if (!response.success) {
                                callback(new Error('该编码已经存在'))
                            } else {
                                callback()
                            }
                        })
                    } else {
                        callback()
                    }
                })
            ],
            // 重点水库
            reservoirOptions: [
                {
                    value: 1,
                    label: '是'
                },
                {
                    value: 0,
                    label: '否'
                }
            ],
        }
    },
    computed: {
        isDisabledWatershed () {
            return this.pageInfo.addPageFlag !== 1
        },
        currentWaterId () {
            if (this.pageInfo.query && this.pageInfo.query.row) {
                return this.pageInfo.query.row.row.id
            } else {
                return ''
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
        currentWaterId: {
            immediate: true,
            handler (val, oldVal) {
                if (val) {
                    this.getArchivesDetail(val)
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
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update', 'waterType:change', 'submit:success', 'formPage:enter']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    created (){
        PubSub.subscribe('treeNode:change', (fun, data) => {})
        PubSub.subscribe('treeNodeData:update', (fun, data) => {
            this.updateSelectTreeData(data)
        })
        PubSub.subscribe('waterType:change', (fun, data) => {
            this.currentArchivesInfo = new ReservoirBaseArchives()
        })
        PubSub.subscribe('submit:success', (fun, data) => {
            this.componentInit()
        })
        if (this.pageInfo.pageFlag === 2) {
            this.currentArchivesInfo.parentWatershed = this.pageInfo.query.currentNode.node.id
        }
        if (this.pageInfo.query) {
            this.updateSelectTreeData(this.pageInfo.query)
        }
        this.initComponentData()
    },
    mounted () {
        this.$nextTick(() => {
            this.$emit('onloadSuccess')
        })
    },
    methods: {
        /**
         * 是否是重点水库
         * @param val
         */
        reservoirChange (val) {
            console.log(val)
        },
        parentNodeChange() {
            try {
                this.$refs['form'].clearValidate('region')
                this.$refs['form'].clearValidate('parentWatershed')
            }catch (e) {
                console.log(e)
            }
        },
        /**
         * 获取公共代码 307 区划关系
         */
        async initComponentData () {
            const codeMap = new Map().set('330', 'adjustWayOptions')
            const selectOptions = await queryCommonCode([330])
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
        },
        // 选择树过滤
        selTreeSearchFun1 (value) {
            this.$refs.treeSelectarea.filterFun(value)
        },
        // 选择树过滤
        selTreeSearchFun2 (value) {
            this.$refs.treeSelectbasin.filterFun(value)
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
                this.currentArchivesInfo = new ReservoirBaseArchives()
            } catch (e) {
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
            console.log(this.currentArchivesInfo)
            if (!flag) {
                return
            }
            this.$refs.form.validate(async (valid) => {
                if (!valid) {
                    return false
                }
                PubSub.publish('submit:before', { data: this.currentArchivesInfo })
            })
        },
        /**
         * 取消
         */
        cancle () {
            this.componentInit()
            PubSub.publish('submit:cancle', { data: this.currentArchivesInfo })
        },
        /**
         * 查询档案详情   A: 河流  G： 湖泊  B：水库
         * @return {Promise<boolean>}
         */
        async getArchivesDetail (id) {
            const params = {
                waterType: 'B',
                watershedId: id
            }
            let res = {}
            try {
                res = await this.$get(Api.getRiverArchivesId, params)
                this.getCurrentArchives(res)
            } catch (e) {
                return true
            }
        },
        /**
         * 获取详情
         */
        getCurrentArchives (res) {
            const position = res.longitude && res.latitude ? [ res.latitude, res.longitude] : []
            this.currentArchivesInfo = new ReservoirBaseArchives(
                {
                    id: res.watershedId || '',
                    watershedName: res.watershed ? res.watershed.name : '',
                    watershedCode: res.watershed ? res.watershed.code : '',
                    region: res.regionId ? res.regionId : '',
                    parentWatershed: res.watershed ? res.watershed.parentId : ''
                },
                {
                    position,
                    address: res.location || '',
                    sumCapacity: res.totalStorage || '',
                    pondingAreaNumber: res.catchmentArea || '',
                    dispatchCapacity: res.floodStorage || '',
                    desginHeight: res.designFloodLevel || '',
                    verifyHeight: res.checkFloodLevel || '',
                    normalHeight: res.normalPoolLevel || '',
                    buildCapacity: res.usableStorage || '',
                    dieCapacity: res.deadStorage || '',
                    dieHeight: res.deadWaterLevel || '',
                    adjustWay: res.adjustingWay || '',
                    littleFlow: res.minimumDischarge || '',
                    isKeyReservoir: res.isKeyReservoir,   // 是否是重点水库  0--不是重点水库，1--是重点水库
                    reservoirStatus: res.situation || ''
                }
            )
            this.oldCode = res.watershed.code
        },
        /**
         * 档案类型树改变
         */
        archivesTreeSelected (data) {
            this.currentArchivesType = data
            return false
        },
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord (arr, id) {
            this.currentArchivesInfo[id] = arr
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
    .container
        .form
            .form-con
                width 92%
                /*justify-content space-evenly !important*/
    @media screen and (min-width: 1800px)
        .container
            .form
                .form-con
                    width 79% !important
                    margin 0 auto !important
</style>
