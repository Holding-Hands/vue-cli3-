<style lang="stylus" scoped>
    @import '~style/customStyle/form-add-edit.styl'
</style>
<template lang="pug">
    .container
        el-radio-group(v-model="waterType" style="display: flex;justify-content: center; padding: 16px")
            el-radio(:label="item.value" :key="index" v-for="(item, index) in waterTypeOptions" @change="waterTypeChange") {{item.label}}
        transition(name="fade" mode="")
            component(:is="formComponentName" :waterTypeIsEdit="false" @onloadSuccess="childOnloadSuccess" :pageInfo="pageInfo" :labelWidth="labelWidth")
</template>

<script>
import PubSub from 'pubsub-js'
import FormPageHead from "comp/form-page/FormPageHead"
import LakeArchivesAdd from "./LakeArchivesAdd"
import ReservoirArchivesAdd from './ReservoirArchivesAdd'
import RiverArchivesAdd from "./RiverArchivesAdd"
import { responseMsg } from 'script/utils/api-response'
import { archivesApi as Api } from 'script/api'
import { PageInfo } from "entries/common"
import { BaseArchives } from "entries/archives/archives"

export default {
    name: "ArchivesAdd",
    components: { FormPageHead, LakeArchivesAdd, ReservoirArchivesAdd, RiverArchivesAdd },
    props: {
        labelWidth: {
            type: Number,
            default: () => {
                return 160
            }
        },
        isFormPage: {
            type: Boolean,
            default: false  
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
            styleLeft: {
                width: '200px'
            },
            waterType: 1,
            currentRow: {},
            // 水体类型是否可编辑
            waterTypeIsEdit: false,
            loading: true,
            archivesInfo: new BaseArchives(),
            oldArchivesInfo: new BaseArchives(),
            currentArchivesInfo: new BaseArchives(),
            waterTypeOptions: [
                {
                    label: '河流',
                    value: 'A'
                },
                {
                    label: '湖泊',
                    value: 'G'
                },
                {
                    label: '水库',
                    value: 'B'
                }
            ],
            // 档案类型树
            archivesTreeData: [
                {
                    code: "",
                    id: 1,
                    label: "基础信息",
                    parentId: ""
                },
                {
                    code: "",
                    id: 2,
                    label: "汇聚信息",
                    parentId: ""
                },
                {
                    code: "",
                    id: 3,
                    label: "水资源",
                    parentId: "",
                    children: [
                        {
                            code: '',
                            id: 4,
                            parentId: 3,
                            label: '子菜单'
                        }
                    ]
                }
            ],
            props: {
                label: 'label',
                children: 'children'
            },
            defaultExpandedKeys: [],
            // 档案类型
            currentArchivesType: {},
            locationIsClear: false,
            isRequest: false,
            // 水体类型禁用
            waterTypeDisabled: false,
            // 其他表单禁用
            otherFormDisabled: false,
            // 修改水体类型的次数
            waterTypeChangeNum: 0,
            // formComponentName: ''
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
        formComponentName () {
            const currentWaterType = this.waterType
            if (this.isFormPage) {
                return currentWaterType === 'A' ? 'RiverArchivesAdd' : currentWaterType === 'G' ? 'LakeArchivesAdd' : currentWaterType === 'B' ? 'ReservoirArchivesAdd' : 'RiverArchivesAdd'
            }
            return ''
            
        },
        currentWater () {
            if (this.pageInfo.query && this.pageInfo.query.row) {
                return this.pageInfo.query.row.row
            } else {
                return ''
            }
        },
        treeLabel () {
            if (this.pageInfo.query && this.pageInfo.query.row) {
                return this.pageInfo.query.row.row.name
            } else {
                return ''
            }
        }
    },
    watch: {
        currentWater: {
            immediate: true,
            handler (val) {
                if (val.waterType) {
                    this.waterType = val.waterType
                } else {
                    this.waterType = this.waterTypeOptions[0].value
                }
                this.currentRow = val
            }
        }
    },
    created () {
        /**
         * 表单取消
         */
        PubSub.subscribe('submit:cancle', (fun, data) => {
            this.goBack()
        })
        /**
         * 表单提交
         */
        PubSub.subscribe('submit:before', (fun, data) => {
            this.okFun(data)
        })
        /**
         * 组件切换到表单添加页面
         */
        PubSub.subscribe('formPage:enter', (fun, data) => {
            if (data.other && data.other.row && data.other.row.waterType) {
                this.waterType = data.other.row.waterType
            } else {
                this.waterType = this.waterTypeOptions[0].value
            }
            this.countFormStatus(data.waterType ? data.waterType : '')
        })
    },
    beforeDestroy () {
        const funs = ['treeNode:change', 'treeNodeData:update', 'waterType:change', 'submit:success', 'formPage:enter', 'submit:cancle', 'submit:before', 'formPage:enter']
        for (let i = 0; i < funs.length; i++) {
            PubSub.clearSubscriptions(funs[i])
        }
    },
    methods: {
        /**
         * 返回主页面
         */
        goBack () {
            this.currentRow = {}
            this.waterTypeChangeNum = 0
            this.loading = true
            this.isRequest = false
            this.waterType = this.waterTypeOptions[0].value
            PubSub.publish('submit:success')
            this.waterTypeIsEdit = false
            this.$emit('page:back')
        },
        /**
         * 计算form页面状态
         */
        countFormStatus (other){
            const formPageType = this.pageInfo.addPageFlag
            if (other) {
                this.waterTypeIsEdit = false
                return
            }
            if (formPageType == 1) {
                this.waterTypeIsEdit = true
            } else {
                const rowData = this.pageInfo.query.row.row
                this.waterTypeIsEdit = !rowData.waterType
            }
        },
        /**
         * 表单提交
         */
        async okFun (data) {
            if (this.isRequest) {
                return
            }
            this.isRequest = true
            const url = this.getApiUrl()
            let res = {}
            const params = this.tranformData(data.data)
            // 流经镇街转字符串
            params.passingArea = params.passingArea.join(',')
            if (this.pageInfo.addPageFlag === 2) {
                switch (this.waterType) {
                case 'A':
                    params.watershed.id = this.currentRow.id
                    break
                case 'B':
                    params.watershed.id = this.currentRow.id
                    break
                case 'G':
                    params.lake.watershed.id = this.currentRow.id
                    break
                }
            }
            try {
                res = await this.$post(url, params)
                responseMsg(
                    res.success,
                    this.pageTitle,
                    this.submitFormHandler
                )
                this.isRequest = false
            } catch (e) {
                this.submitFormHandler()
            }
        },
        /**
         * 提交成功
         */
        submitFormHandler () {
            const isEdit = this.waterTypeIsEdit
            window.localStorage.removeItem('basin')
            if (!isEdit) {
                this.goBack()
                return false
            }
            this.goBack()
        },
        /**
         * 获取请求的接口
         */
        getApiUrl () {
            const type = this.waterType
            if (type == 'A') {
                return this.pageInfo.addPageFlag == 1 ? Api.postRiverArchives : Api.putRiverArchives
            } else if (type == 'G') {
                return this.pageInfo.addPageFlag == 1 ? Api.postLakeArchives : Api.putLakeArchives
            } else if (type == 'B') {
                return this.pageInfo.addPageFlag == 1 ? Api.postReservoirArchives : Api.putReservoirArchives
            }
        },
        /**
         * 转换档案数据 A: 河流  G： 湖泊  B：水库
         */
        tranformData (data) {
            const archivesType = this.waterType
            if (archivesType == 'A') {
                return {
                    regionId: data.region || '',
                    watershed: {
                        name: data.watershedName || '',
                        code: data.watershedCode || '',
                        parentId: data.parentWatershed || '',
                        waterType: this.waterType
                    },
                    startPointLongitude: data.startPosition[0] || '',
                    startPointLatitude: data.startPosition[1] || '',
                    endPointLongitude: data.endPosition[0] || '',
                    endPointLatitude: data.endPosition[1] || '',
                    length: data.length || '',
                    regionPositionRelation: data.areaRelation,
                    catchmentArea: data.areaNum || '',
                    averageFlowRate: data.runoff,
                    dryPeriodFlow: data.drySeasonNum,
                    leftTributaryCount: data.leftNumber,
                    rightTributaryCount: data.rightNumber,
                    passingArea: data && data.passingArea,
                    avgWidth: data.avgWidth,
                    mainFunction: data.mainFunction,
                    riverClass: data.riverClass,
                    startingPoint: data.startingPoint,
                    endPoint: data.endPoint,
                }
            } else if (archivesType == 'G') {
                return {
                    lake: {
                        regionId: data.region,
                        watershed: {
                            name: data.watershedName,
                            code: data.watershedCode,
                            parentId: data.parentWatershed,
                            waterType: this.waterType
                        },
                        longitude: data.centerPosition[0],
                        latitude: data.centerPosition[1],
                        totalArea: data.lakeAreaSum,
                        averageDepth: data.waterDeep,
                        strideFlag: data.acrossArea ? 1 : 0,
                        regions: data.hasArea.join(',')
                    },
                    inOutLakes: data.inOutLakes.length ? this.dealPOstInoutList(data.inOutLakes) : []
                }
            } else if (archivesType == 'B') {
                return {
                    regionId: data.region,
                    watershed: {
                        name: data.watershedName,
                        code: data.watershedCode,
                        parentId: data.parentWatershed,
                        waterType: this.waterType
                    },
                    longitude: data.position[1],
                    latitude: data.position[0],
                    totalStorage: data.sumCapacity,
                    floodStorage: data.dispatchCapacity,
                    designFloodLevel: data.desginHeight,
                    checkFloodLevel: data.verifyHeight,
                    normalPoolLevel: data.normalHeight,
                    usableStorage: data.buildCapacity,
                    deadWaterLevel: data.dieHeight,
                    deadStorage: data.dieCapacity,
                    adjustingWay: data.adjustWay,
                    minimumDischarge: data.littleFlow,
                    situation: data.reservoirStatus || '',
                    location: data.address || '',
                    catchmentArea: data.pondingAreaNumber || '',
                    isKeyReservoir: data.isKeyReservoir,   // 是否是重点水库  0--不是重点水库，1--是重点水库
                }
            }
        },
        /**
         * 格式化出入胡河流数据
         */
        dealPOstInoutList (data) {
            const list = data.map((item) => { return { ...item, lakeId: this.currentRow.id } })
            return list
        },
        /**
         * 档案类型树改变
         */
        archivesTreeSelected (data) {
            this.currentArchivesType = data
            return false
        },
        /**
         * 水体类型变化
         * @param value
         */
        waterTypeChange (value) {
            this.waterTypeChangeNum = this.waterTypeChangeNum + 1
            if (this.pageInfo.query && this.pageInfo.query.treeData) {
                PubSub.publish('treeNodeData:update', { treeData: this.pageInfo.query.treeData })
            }
        },
        /**
         * 子组件加载完毕
         */
        childOnloadSuccess () {
            this.waterTypeChange(this.waterType)
            this.loading = false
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
         * 计算水体类型
         */
        countWaterType () {
            const currentRow = this.currentRow
            const pageFlag = this.pageInfo.addPageFlag
            const waterTypeIsEdit = this.waterTypeIsEdit
            if (pageFlag == 1) {
                return !waterTypeIsEdit
            }
            if (pageFlag == 2) {
                return currentRow.waterType ? true : false
            }
        }
    }
}
</script>

<style lang="stylus" scoped>
    .container
        .header
            margin 0 16px 0 16px
            .back-button
                margin-left 32px
                color #303133
                &:hover
                    color #303133
        .form
            padding-top 8px
            .form-con
                display flex
                flex-wrap wrap
                /*justify-content space-between*/
                justify-content space-evenly
                width 100%
                margin 0 auto
                .input-class
                .textarea-class
                .textarea-class1
                .el-select
                    width 320px
                    .el-form-item
                        margin: 8px 0
                .code-input-width
                    width 100% !important
                    margin 10px 5px!important
                    .fpi-slot-form
                        width 100%
                .slot-width
                    width 480px
        .footer
            height 150px
            display flex
            justify-content center /* 水平居中 */
            align-items center

            .el-button
                width: 60px;
                height: 28px;
    @media screen and (min-width: 1800px)
        .container
            .form
                .form-con
                    width 80% !important
                    margin 0 auto !important
    .elTreeSelectClass
        width 320px
        >>>.el-select
                width 320px
    .fade-enter-active, .fade-leave-active
        transition all .1s
    .fade-enter, .fade-leave-to
        opacity 0
</style>
