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
                    el-tree-select(v-model="currentArchivesInfo.region" @node-click="parentNodeChange"  @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label="所属上级流域：" prop="parentWatershed")
                    el-tree-select(v-model="currentArchivesInfo.parentWatershed" @node-click="parentNodeChange" :disabled="isDisabledWatershed"  @searchFun="selTreeSearchFun2" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(label="湖泊中心位置：" prop="centerPosition")
                    select-location(@input="getLocationCoord" ref="locationRef" :disable="waterTypeIsEdit" locationId="centerPosition" mapId="centerPosition" :value="currentArchivesInfo.centerPosition" :isClear="locationIsClear")
                el-form-item(:class="dealFormItemClass()" prop="lakeAreaSum" label="湖泊总面积：")
                    el-input(v-model="currentArchivesInfo.lakeAreaSum" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入湖泊总面积" class="input-class")
                        template(slot="append") km
                            sup 2
                el-form-item(:class="dealFormItemClass()" prop="waterDeep" label="平均水深：")
                    el-input(v-model="currentArchivesInfo.waterDeep" :clearable="true" :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入平均水深" class="input-class")
                        template(slot="append") m
                el-form-item(:class="dealFormItemClass()" prop="acrossArea" label="是否跨行政区域：")
                    el-checkbox(label="1" name="type" :disabled="waterTypeIsEdit" v-model="currentArchivesInfo.acrossArea" class="input-class") 是
                el-form-item(label='所跨行政区域：' prop="hasArea" v-show="isShowCrossArea")
                    el-tree-select(v-model="currentArchivesInfo.hasArea" @searchFun="selTreeSearchFun3" :disabled="waterTypeIsEdit" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectsarea" :selectParams="selectMultipleParams" :treeParams="treesParamsArea")
                el-form-item(class="slot-width")
                    template()
                        div(style = "visibility: hidden;")
            .form-table
                .line
                span 主要入湖/出湖河流
                lake-archives-add-table(:pageInfo="pageInfo" :formWaterName="currentArchivesInfo.watershedName" :waterTypeIsEdit="waterTypeIsEdit" :tableData="lakeEnterOutData" @asyncLakeTableData="asyncGetLakeTableData")
        .footer
            el-button(@click="cancle" size="mini") 取消
            el-button(type="primary" @click="okFun" size="mini") 确定
</template>

<script>
import * as PubSub from "pubsub-js"
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { LakeArchivesBaseArchives } from "entries/archives/archives"
import { lakeBaseArchivesRules } from "entries/archives/rules"
import LakeArchivesAddTable from "./LakeArchivesAddTable"
import { archivesApi as Api, commonApi } from "script/api"

export default {
    name: "LakeArchivesAdd",
    components: { LakeArchivesAddTable },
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
            areaData: [],
            selectParams: {
                multiple: false,
                clearable: false,
                placeholder: '请选择'
            },
            selectMultipleParams: {
                clearable: false,
                placeholder: '请选择',
                collapseTags: true
            },
            elTreeSelectStyle: {
                width: '320px',
                height: '28px'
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
            treesParamsArea: {
                data: [],
                clickParent: true,
                filterable: true,
                'check-strictly': true,
                'default-expand-all': true,
                'expand-on-click-node': false,
                props: {
                    children: 'children',
                    label: 'label',
                    disabled: 'disabled',
                    value: 'id'
                }
            },
            oldArchivesInfo: new LakeArchivesBaseArchives(),
            currentArchivesInfo: new LakeArchivesBaseArchives(),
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
            reservoirArchivesRules: lakeBaseArchivesRules,
            // 湖泊出入河
            lakeEnterOutData: [],
            isShowCrossArea: false,
            oldCode: '',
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
            ]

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
        'currentArchivesInfo.acrossArea' (val) {
            this.isShowCrossArea = val
            if (this.isShowCrossArea) {
                if (this.$refs.treeSelectsarea) {
                    this.$refs.treeSelectbasin.treeDataUpdateFun(this.treeParamsArea.data)
                }
            }
        },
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
    created () {
        PubSub.subscribe('treeNode:change', (fun, data) => {})
        PubSub.subscribe('waterType:change', (fun, data) => {
            this.currentArchivesInfo = new LakeArchivesBaseArchives()
        })
        PubSub.subscribe('submit:success', (fun, data) => {
            this.componentInit()
        })
        PubSub.subscribe('treeNodeData:update', (fun, data) => {
            this.updateSelectTreeData(data)
        })
        if (this.pageInfo.pageFlag === 2) {
            this.currentArchivesInfo.parentWatershed = this.pageInfo.query.currentNode.node.id
        }
        // parentWatershed
        if (this.pageInfo.query && this.pageInfo.query.treeData) {
            this.updateSelectTreeData(this.pageInfo.query)
        }
    },
    mounted () {
        this.$nextTick(() => {
            this.$emit('onloadSuccess')
        })
    },
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update', 'waterType:change', 'submit:success', 'formPage:enter']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    methods: {
        parentNodeChange() {
            try {
                this.$refs['form'].clearValidate('region')
                this.$refs['form'].clearValidate('parentWatershed')
            }catch (e) {
                console.log(e)
            }
        },
        selTreeSearchFun1 (value) {
            this.$refs.treeSelectarea.filterFun(value)
        },
        selTreeSearchFun2 (value) {
            this.$refs.treeSelectbasin.filterFun(value)
        },
        selTreeSearchFun3 (value) {
            this.$refs.treeSelectsarea.filterFun(value)
        },
        /**
         * 更新下拉树据
         */
        updateSelectTreeData (data) {
            this.treeParamsBasin.data = data.treeData.basin
            this.treeParamsArea.data = data.treeData.area
            this.treesParamsArea.data = data.treeData.area
            try {
                if (this.$refs.treeSelectarea) {
                    this.$refs.treeSelectarea.treeDataUpdateFun(data.treeData.area)
                    this.treeParamsArea['default-expanded-keys'] = data.treeData.area.length > 0 ? [data.treeData.area[0].id] : []
                }
                if (this.$refs.treeSelectbasin) {
                    this.$refs.treeSelectbasin.treeDataUpdateFun(data.treeData.basin)
                    this.treeParamsBasin['default-expanded-keys'] = data.treeData.basin.length > 0 ? [data.treeData.basin[0].id] : []
                }
                if (this.$refs.treeSelectsarea) {
                    this.$refs.treeSelectsarea.treeDataUpdateFun(data.treeData.area)
                    this.treesParamsArea['default-expanded-keys'] = data.treeData.area.length > 0 ? [data.treeData.area[0].id] : []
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
                if (this.$refs.form) { this.$refs.form.resetFields() }
                this.currentArchivesInfo = new LakeArchivesBaseArchives()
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
            if (!item) { return false }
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
            this.$refs.form.validate(async (valid) => {
                if (!valid) {
                    return false
                }
                const data = _.cloneDeep(this.currentArchivesInfo)
                data.inOutLakes = this.getInOutRiver()
                PubSub.publish('submit:before', { data })
            })
        },
        /**
         * 计算出入湖列表
         */
        getInOutRiver () {
            const list = this.lakeEnterOutData.map((item, index) => {
                return {
                    id: item.id ? item.id : '',
                    lakeId: item.lakeId ? item.lakeId : '',
                    watershedId: item.waterId ? item.waterId : '',
                    mixLongitude: item.position.length > 0 ? item.position[1] : '',
                    mixLatitude: item.position.length > 0 ? item.position[0] : '',
                    inoutType: item.type ? item.type : '',
                    yearAvgInoutWater: item.flowNumber ? item.flowNumber : ''
                    // flowNumber: item.yearAvgInoutWater ? item.yearAvgInoutWater : '',
                }
            })
            return list
        },
        /**
         * 取消
         */
        cancle () {
            this.componentInit()
            PubSub.publish('submit:cancle', { data: this.currentArchivesInfo })
        },
        /**
         * 查询档案详情  A: 河流  G： 湖泊  B：水库
         * @return {Promise<boolean>}
         */
        async getArchivesDetail (id) {
            if (!id) {
                return false
            }
            const params = { waterType: 'G', watershedId: id }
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
        async getCurrentArchives (res) {
            const centerPosition = res.longitude && res.latitude ? [res.longitude, res.latitude] : []
            this.currentArchivesInfo = new LakeArchivesBaseArchives({
                id: res.watershedId || '',
                watershedName: res.watershed ? res.watershed.name : '',
                watershedCode: res.watershed ? res.watershed.code : '',
                region: res.regionId ? res.regionId : '',
                parentWatershed: res.watershed ? res.watershed.parentId : ''
            },
            {
                centerPosition,
                lakeAreaSum: res.totalArea || '',
                waterDeep: res.averageDepth || '',
                acrossArea: Boolean(res.strideFlag) || '',
                inoutRiver: [],
                hasArea: res.regions ? res.regions.split(',') : []
            })
            this.oldCode = res.watershed.code
            this.getLakeDetailId(res.watershed.id)
        },
        /**
         * 获取出入湖
         */
        async getLakeDetailId (lakeId){
            const params = {
                lakeId: lakeId
            }
            const res = await this.$get(Api.getInOutLakeList, params)
            this.lakeEnterOutData = res.length > 0 ? res.map((item, index) => {
                const position = item.mixLatitude && item.mixLongitude ? [item.mixLatitude, item.mixLongitude] : []
                return {
                    name: item.watershedName || '',
                    code: item.watershedCode || '',
                    type: item.inoutType || item.inoutType,
                    position: position,
                    flowNumber: item.yearAvgInoutWater || '',
                    id: item.id || '',
                    lakeId: item.lakeId,
                    waterId: item.watershedId || ''
                }
            }) : []
            return res
        },
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord (arr, id) {
            this.currentArchivesInfo[id] = arr
        },
        /**
         * 获取数据
         * @param data
         */
        asyncGetLakeTableData (data) {
            this.currentArchivesInfo.inoutRiver = data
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
.form
    .form-table
        padding-top 16px
        width 90%
        margin 0 auto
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
