<style lang="stylus" scoped>
@import '~style/customStyle/archives.styl'
</style>
<template lang="pug">
    div
        .form
            el-form(:model="currentArchivesInfo" :rules="riverBaseArchivesRules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con")
                el-form-item(:class="dealFormItemClass()" prop="watershedName" label="流域名称：")
                    el-input(v-model="currentArchivesInfo.watershedName" :clearable="true" size="mini" placeholder="请输入流域名称" class="input-class")
                el-form-item(:class="dealFormItemClass()" prop="watershedCode" :rules="codeRules" label="流域代码：")
                    el-input(v-model="currentArchivesInfo.watershedCode" :clearable="true" size="mini" placeholder="请输入流域代码" class="input-class")
                el-form-item(label='所属区划：' prop="region")
                    el-tree-select(v-model="currentArchivesInfo.region" @node-click="parentNodeChange" @searchFun="selTreeSearchFun1" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectarea" :selectParams="selectParams" :treeParams="treeParamsArea")
                el-form-item(label="所属上级流域：" prop="parentWatershed")
                    el-tree-select(v-model="currentArchivesInfo.parentWatershed" @node-click="parentNodeChange" @searchFun="selTreeSearchFun2" :disabled="isDisabledWatershed" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelectbasin" :selectParams="selectParams" :treeParams="treeParamsBasin")
                el-form-item(label="起点位置：" :rules="startingPoint" prop="start")
                    el-input(:clearable="true" size="mini" placeholder="请输入" v-model="currentArchivesInfo.startingPoint")
                    select-location(@input="getLocationCoord" ref="locationRef" :disable="waterTypeIsEdit" locationId="startPosition" mapId="startPosition" :value="currentArchivesInfo.startPosition" :isClear="locationIsClear")
                el-form-item(label="讫点位置：" :rules="endPoint" prop="end")
                    el-input(:clearable="true" size="mini" placeholder="请输入" v-model="currentArchivesInfo.endPoint")
                    select-location(@input="getLocationCoord" ref="locationRef1" :disable="waterTypeIsEdit" locationId="endPosition" mapId="endPosition" :value="currentArchivesInfo.endPosition" :isClear="locationIsClear")
                el-form-item(:class="dealFormItemClass()" prop="length" label="长度：")
                    el-input(v-model="currentArchivesInfo.length" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入长度" class="input-class")
                        template(slot="append") km
                el-form-item(:class="dealFormItemClass()" prop="areaRelation" label="与行政区域位置关系：")
                    el-select(v-model="currentArchivesInfo.areaRelation" filterable :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请选择" class="input-class")
                        el-option(v-for="(item, index) in areaRelationOptions" :key="index" :value="item.value" :label="item.label")
                el-form-item(:class="dealFormItemClass()" prop="areaNum" label-position="left" label="流域(汇水)面积：")
                    el-input(v-model="currentArchivesInfo.areaNum" :clearable="true" :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入流域(汇水)面积" class="input-class")
                        template(slot="append") km
                            sup 2
                el-form-item(:class="dealFormItemClass()" prop="runoff" label="平均径流量：")
                    el-input(v-model="currentArchivesInfo.runoff" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入平均径流量" class="input-class")
                        template(slot="append") m
                            sup 3
                el-form-item(prop="drySeasonNum" label-position="left" label="枯水期流量：")
                    el-input(v-model="currentArchivesInfo.drySeasonNum" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入平均枯水期流量" class="input-class")
                        template(slot="append") m
                            sup 3
                            i /s
                el-form-item(class="slot-width")
                    template()
                        div(style = "visibility: hidden;")
                el-form-item(:class="dealFormItemClass()" prop="leftNumber" label="左岸支流数量：")
                    el-input(v-model="currentArchivesInfo.leftNumber" :clearable="true" :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入左岸支流数量" class="input-class")
                        template(slot="append") 条
                el-form-item(:class="dealFormItemClass()" prop="rightNumber" label="右岸支流数量：")
                    el-input(v-model="currentArchivesInfo.rightNumber" :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请输入右岸支流数量" class="input-class")
                        template(slot="append") 条

                // 流经镇街
                el-form-item(:class="dealFormItemClass()" prop="passingArea" label="流经镇街：")
                    el-tree-select(v-model="currentArchivesInfo.passingArea" @node-click="parentNodeChange" @searchFun="selTreeSearchFun3" popoverClass="elTreeSelectClass" selectClass="elTreeSelectClass" :style="elTreeSelectStyle" ref="treeSelect" :selectParams="selectTownParams" :treeParams="treeTownParamsArea")

                // 河面平均宽度
                el-form-item(:class="dealFormItemClass()" prop="avgWidth" label="河面平均宽度：")
                    el-input(v-model.number="currentArchivesInfo.avgWidth" :clearable="true" :disabled="waterTypeIsEdit"  size="mini" placeholder="请输入河面平均宽度" class="input-class")
                        template(slot="append") m

                // 主要功能
                el-form-item(:class="dealFormItemClass()" prop="mainFunction" label="主要功能：")
                    el-select(v-model="currentArchivesInfo.mainFunction" filterable :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请选择主要功能" class="input-class")
                        el-option(v-for="item in mainFunction" :key="item.id" :value="item.code" :label="item.name")

                // 河道等级
                el-form-item(:class="dealFormItemClass()" prop="riverClass" label="河道等级：")
                    el-select(v-model="currentArchivesInfo.riverClass" filterable :clearable="true" :disabled="waterTypeIsEdit" size="mini" placeholder="请选择河道等级" class="input-class")
                        el-option(v-for="item in riverLevel" :key="item.id" :value="item.code" :label="item.name")
        .footer
            el-button(@click="cancle" size="mini") 取消
            el-button(type="primary" @click="okFun" size="mini") 确定
</template>

<script>
import PubSub from 'pubsub-js'
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { RiverBaseArchives } from "entries/archives/archives"
import { riverBaseArchivesRules } from "entries/archives/rules"
import { archivesApi as Api, commonApi } from 'script/api'
import { queryCommonCode } from "script/utils/utils"

export default {
    name: "RiverArchivesAdd",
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
    data() {
        return {
            selectParams: {
                multiple: false,
                clearable: false,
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

            // 流经镇街
            selectTownParams: {
                multiple: false,
                clearable: false,
                placeholder: '请选择',
                'collapse-tags': true
            },
            treeTownParamsArea: {
                data: [],
                clickParent: false,
                filterable: true,
                'default-expand-all': false,
                'expand-on-click-node': false,
                'check-strictly': true,
                props: {
                    children: 'children',
                    label: 'label',
                    disabled: 'disabled',
                    value: 'id'
                }
            },

            oldArchivesInfo: new RiverBaseArchives(),
            currentArchivesInfo: new RiverBaseArchives(),
            areaRelationOptions: [
                {
                    label: '左岸',
                    value: 1
                },
                {
                    label: '右岸',
                    value: 2
                },
                {
                    label: '穿境',
                    value: 3
                }
            ],
            locationIsClear: false,
            oldCode: '',
            riverBaseArchivesRules: riverBaseArchivesRules,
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
                        this.$get(`${commonApi.basinUniqueApi}`, {
                            code: value
                        }, 'bims').then(response => {
                            if (response.success === false) {
                                callback(new Error('该编码已经存在'))
                            } else {
                                callback()
                            }
                        })
                    } else {
                        callback()
                    }
                }),
            ],
            startingPoint: {
                trigger: 'change', validator: this.validateStart
            },
            endPoint: {
                trigger: 'change', validator: this.validateEndPoint
            },
            mainFunction: [], // 主要功能
            riverLevel: [] // 河道等级
        }
    },
    computed: {
        isDisabledWatershed() {
            return this.pageInfo.addPageFlag !== 1
        },
        currentWaterId() {
            if (this.pageInfo.query && this.pageInfo.query.row) {
                return this.pageInfo.query.row.row.id
            } else {
                return ''
            }
        },
        treeData() {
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
            handler(val) {
                if (val) {
                    this.getArchivesDetail(val)
                } else {
                    this.currentArchivesInfo = new RiverBaseArchives({
                        areaRelation: this.areaRelationOptions[0].value
                    })
                }
            }
        },
        treeData: {
            deep: true,
            immediate: true,
            handler(val) {
                if (Object.keys(val).length > 0) {
                    this.updateSelectTreeData(this.pageInfo.query)
                }
            }
        }
    },
    created() {
        this.$nextTick(() => {
            this.$emit('onloadSuccess')
        })
        PubSub.subscribe('treeNode:change', (fun, data) => {
        })
        PubSub.subscribe('treeNodeData:update', (fun, data) => {
            this.updateSelectTreeData(data)
        })
        PubSub.subscribe('waterType:change', (fun, data) => {
            this.currentArchivesInfo = new RiverBaseArchives({
                areaRelation: this.areaRelationOptions[0].value
            })
        })
        PubSub.subscribe('submit:success', (fun, data) => {
            this.componentInit()
        })
        if (this.pageInfo.pageFlag === 2) {
            this.currentArchivesInfo.parentWatershed = this.pageInfo.query.currentNode.node.id
        }
        if (this.pageInfo.query && this.pageInfo.query.treeData) {
            this.updateSelectTreeData(this.pageInfo.query)
        }
        this.initComponentData()
        this.getAllDrownData()
    },
    beforeDestroy() {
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
                this.$refs['form'].clearValidate('passingArea')
            } catch (e) {
                console.log(e)
            }
        },
        /**
         * 获取公共代码 307 区划关系
         */
        async initComponentData() {
            const codeMap = new Map().set('307', 'areaRelationOptions')
            const selectOptions = await queryCommonCode([307])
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
        selTreeSearchFun1(value) {
            this.$refs.treeSelectarea.filterFun(value)
        },
        // 选择树过滤
        selTreeSearchFun2(value) {
            this.$refs.treeSelectbasin.filterFun(value)
        },
        // 选择流经镇街
        selTreeSearchFun3(value) {
            this.$refs.treeSelect.filterFun(value)
        },
        /**
         * 更新下拉树据
         */
        updateSelectTreeData(data) {
            this.treeParamsBasin.data = data.treeData.basin
            this.treeParamsArea.data = data.treeData.area

            // 处理流经镇街 禁用父节点
            const templateData = JSON.parse(JSON.stringify(data.treeData.area))

            function recursion(data) {
                if (!Array.isArray(data)) {
                    return
                }
                data.forEach(item => {
                    if (item.hasOwnProperty('children')) {
                        item.disabled = true
                        recursion(item.children)
                    }
                })
            }

            recursion(templateData)

            this.treeTownParamsArea.data = templateData
            try {
                if (this.$refs.treeSelectarea) {
                    this.$refs.treeSelectarea.treeDataUpdateFun(data.treeData.area)
                    this.treeParamsArea['default-expanded-keys'] = data.treeData.area.length > 0 ? [data.treeData.area[0].id] : []
                }
                if (this.$refs.treeSelectbasin) {
                    this.$refs.treeSelectbasin.treeDataUpdateFun(data.treeData.basin)
                    this.treeParamsBasin['default-expanded-keys'] = data.treeData.basin.length > 0 ? [data.treeData.basin[0].id] : []
                }
                if (this.$refs.treeSelect) {
                    this.$refs.treeSelect.treeDataUpdateFun(templateData)
                    this.treeTownParamsArea['default-expanded-keys'] = templateData.length > 0 ? [templateData[0].id] : []
                }
            } catch (e) {
                return true
            }
        },
        /**
         * 返回主页面
         */
        componentInit() {
            try {
                this.$refs.form.resetFields()
                this.$refs.form.clearValidate()
                this.currentArchivesInfo = new RiverBaseArchives()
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
        dealFormItemClass(item) {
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
        async okFun() {
            const flag = await this.beforeCheckLocation()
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
        cancle() {
            this.componentInit()
            PubSub.publish('submit:cancle', { data: this.currentArchivesInfo })
        },
        /**
         * 查询档案详情   A: 河流  G： 湖泊  B：水库
         * @return {Promise<boolean>}
         */
        async getArchivesDetail(id) {
            if (!id) {
                return false
            }
            const params = {
                waterType: 'A',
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
        getCurrentArchives(res) {
            const startPosition = res.startPointLongitude && res.startPointLatitude ? [res.startPointLongitude, res.startPointLatitude] : []
            const endPosition = res.endPointLongitude && res.endPointLatitude ? [res.endPointLongitude, res.endPointLatitude] : []
            this.currentArchivesInfo = new RiverBaseArchives({
                id: '',
                watershedName: res.watershed ? res.watershed.name : '',
                watershedCode: res.watershed ? res.watershed.code : '',
                region: res.regionId ? res.regionId : '',
                parentWatershed: res.watershed ? res.watershed.parentId : ''
            },
            {
                endPosition: endPosition,
                leftNumber: res.leftTributaryCount || '',
                drySeasonNum: res.dryPeriodFlow || '',
                runoff: res.averageFlowRate || '',
                rightNumber: res.rightTributaryCount || '',
                startPosition: startPosition,
                length: res.length || '',
                areaNum: res.catchmentArea || '',
                areaRelation: res.regionPositionRelation || '',
                passingArea: res && res.passingArea.split(',') || [],
                avgWidth: res.avgWidth || '',
                mainFunction: res.mainFunction || '',
                riverClass: res.riverClass || '',
                startingPoint: res.startingPoint || '',
                endPoint: res.endPoint || '',
            })
            this.oldCode = res.watershed.code
        },
        /**
         * 档案类型树改变
         */
        archivesTreeSelected(data) {
            this.currentArchivesType = data
            return false
        },
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord(arr, id) {
            this.currentArchivesInfo[id] = arr
        },
        async beforeCheckLocation() {
            const locationRef = ['locationRef', 'locationRef1']
            const trueList = []
            try {
                for (let i = 0; i < locationRef.length; i++) {
                    const flag = await this.$refs[locationRef[i]].checkoutForm()
                    if (flag) {
                        trueList.push(flag)
                    }
                }
                return trueList.length === locationRef.length
            } catch (e) {
                console.log(e)
            }
        },

        /**
         * 获取下拉列表 主要功能 河道等级
         */
        getAllDrownData() {
            Promise.all([
                this.$get('/commonCode/queryCommonCode?categoryCodes=riverMainFunction'), // 主要功能
                this.$get('/commonCode/queryCommonCode?categoryCodes=riverClass') // 河道等级
            ]).then(res => {
                this.mainFunction = res[0][0].dates || [] // 主要功能
                this.riverLevel = res[1][0].dates || [] // 河道等级
            }).catch(e => {
                this.mainFunction = []
                this.riverLevel = []
                this.$message.error(e)
            })
        },
        /**
         * 校验起点位置
         * @param r
         * @param v
         * @param cb
         */
        validateStart(r, v, cb) {
            if (this.currentArchivesInfo.startingPoint.length > 50) {
                return cb(new Error('起点位置最大为50个字符'))
            }
            // const reg = /^[-+]?(([0-9]+)([.]([0-9]+))?|([.]([0-9]+))?)$/
            // if (!reg.test(this.currentArchivesInfo.startingPoint)) {
            //     return cb(new Error('起点位置需要为数字'))
            // }
            cb()
        },
        validateEndPoint(r, v, cb) {
            if (this.currentArchivesInfo.endPoint.length > 50) {
                return cb(new Error('讫点位置最大为50个字符'))
            }
            // const reg = /^[-+]?(([0-9]+)([.]([0-9]+))?|([.]([0-9]+))?)$/
            // if (!reg.test(this.currentArchivesInfo.endPoint)) {
            //     return cb(new Error('讫点位置需要为数字'))
            // }
            cb()
        },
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
<style lang="stylus">
.el-form-item__error {
    margin-top: 5px
}
</style>
