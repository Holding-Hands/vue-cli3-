<template lang="pug">
    div(class="content-page mg0")
        div.comm_content_header
            h3.comm_content_header_title 排水口标准限值设置
        div.comm_content_div
            div.comm_filter_div()
                div.comm_filter_items
                    el-radio-group.comm_filter_item(v-model="standardDataType"  size="mini")
                        el-radio-button(:label="60") 小时值标准配置
                        el-radio-button(:label="1440") 日均值标准配置
                    .comm_filter_item
                        el-input(v-model="queryValue" @blur="getData('search')"  @keyup.enter.native="getData('search')" placeholder="请输入因子名称搜索" size="mini" suffix-icon="el-icon-search")
                div.comm_filter_items
                    el-button(size="mini" @click="openBatch()") {{showCheckbox ? '单排口' : '批量'}}
                    el-button(size="mini" @click="saveConfig()") 保存配置
            side-layout()
                div(slot="fpi-left" class="tree-div" )
                    fpi-tree(
                        :data="treeData"
                        :search-show="true"
                        :right-click="false"
                        :filter-node-method="filterNode"
                        :default-expand-all="false"
                        node-key="id"
                        :showCheckbox="showCheckbox"
                        :highlightCurrent="!showCheckbox"
                        ref="tree"
                        :props="{label: 'name', value: 'id', children: 'children'}"
                        :default-expanded-keys="defaultExpandedKeys"
                        @check="checkTreeSelected"   
                        @current-change="treeSelected")
                div(slot="fpi-right" style="padding:0 0 0 16px;")
                    div.el_table_no_border
                        table-data(:customTable="true" :handleSelectionChange="handleSelectionChange" key="12255666666")
                            div(slot="custom-table")
                                el-table(:data="tableData" border size="mini" ref="dataTable" @selection-change="handleSelectionChange")
                                    // el-table-column(type="selection" width="50" align="center" :selectable="allowDeleteData")
                                    el-table-column(align="center" key="factorName" prop="factorName" label="因子名称" width="180")
                                    // el-table-column(align="center" key="" prop="meteringType" label="计量类型" width="180")
                                    el-table-column(align="center" key="meteringType" prop="meteringUnit" label="计量单位" width="180")
                                    el-table-column(align="center" key="restrictionType" label="限制类型")
                                        template(slot-scope="scope")
                                            el-select(v-model="scope.row.restrictionType" @change="(val) => restrictionTypeChange(val, scope.row)" size="mini" style="width:160px")
                                                el-option(label="上限" value="2")
                                                el-option(label="下限" value="1")
                                                el-option(label="区间" value="0")
                                    el-table-column(align="center" label="标准值")
                                        template( slot-scope="scope")
                                            div(v-if="scope.row.restrictionType === '1'")
                                                el-input(size="mini" placeholder="请输入标准值" v-if="standardDataType === 60" @blur="() => tableValueChange(1, scope.row, 'hourStandardLowValue')" v-model="scope.row.hourStandardLowValue")        
                                                el-input(size="mini" placeholder="请输入标准值" v-if="standardDataType=== 1440" @blur="() => tableValueChange(1, scope.row, 'dayStandardLowValue')" v-model="scope.row.dayStandardLowValue")
                                            div(v-if="scope.row.restrictionType === '2'")
                                                el-input(size="mini" placeholder="请输入标准值" v-if="standardDataType === 60" @blur="() => tableValueChange(1, scope.row, 'hourStandardHighValue')" v-model="scope.row.hourStandardHighValue")
                                                el-input(size="mini" placeholder="请输入标准值" v-if="standardDataType=== 1440" @blur="() => tableValueChange(1, scope.row, 'dayStandardHighValue')" v-model="scope.row.dayStandardHighValue")
                                            div(v-if="scope.row.restrictionType === '0'")
                                                div(v-if="standardDataType === 60" style="display:flex; flex-direction: row;")
                                                    el-input(size="mini" placeholder="请输入标准值" style="margin-right: 8px;" @blur="() => tableValueChange(2, scope.row, 'hourStandardLowValue')" v-model="scope.row.hourStandardLowValue")
                                                    el-input(size="mini" placeholder="请输入标准值" @blur="() => tableValueChange(2, scope.row, 'hourStandardHighValue')" v-model="scope.row.hourStandardHighValue")
                                                div(v-if="standardDataType === 1440" style="display:flex; flex-direction: row;")
                                                    el-input(size="mini" placeholder="请输入标准值" style="margin-right: 8px;" @blur="() => tableValueChange(2, scope.row, 'dayStandardLowValue')" v-model="scope.row.dayStandardLowValue")
                                                    el-input(size="mini" placeholder="请输入标准值" @blur="() => tableValueChange(2, scope.row, 'dayStandardHighValue')" v-model="scope.row.dayStandardHighValue")
                                    el-table-column(label="操作"  align="center" width="120")
                                        template( slot-scope="scope")
                                            a(class="operate delete" v-if="!scope.row.equipmentUuid" @click="deleteRow(scope)") 删除            
                                            a(class="operate delete" style="color: rgb(220, 223, 230); cursor: no-drop; margin-left: 0" v-else) 删除                
                                    .footer(slot="append")                
                                        p(@click="addEnterFactor()")
                                            span(class="add-icon") +
                                            span(class="add-word") 新增
            el-dialog(:visible.sync="dialogSelectFactor" width="450px" @closed="closedSelectFactor")
                span(slot="title" class='title') 请选择因子
                div(style="overflow: auto;")
                    el-form(:model="factorForm" :rules="factorFormRules" ref="addForm" label-width="120px" class="input-width")
                        el-form-item(label="监测因子：" prop="code" style="margin-bottom: 18px")
                            el-select(size="mini" v-model="factorForm.code" @change="selectFactorName"  filterable style="width: 300px")
                                el-option(v-for="(item, index) in filterNewFactorList" :key="item.factorIndexCode" :value="item.factorIndexCode" :label="item.factorIndexName")
                        el-form-item(label="计量单位：" prop="unitName" style="margin-bottom: 18px")
                            el-select(size="mini" v-model="factorForm.unitName" @change="val =>  clearFormValidate('code')"  filterable style="width: 300px")
                                el-option(v-for="(item, index) in unitNameList" :key="item.id" :value="item.name" :label="item.name")
                div(slot="footer")
                    el-button(@click="cancelSelectFactor" size="mini") 取消
                    el-button(type="primary" @click="okSelectFactor" size="mini") 确定
</template>

<script>
import { drainStandardApi as Api, drainApi, getUnitTypeNameOptions } from 'script/api'
import { debounce, queryCommonCode } from "script/utils/utils"
import { isNumber } from "script/utils/validate"
import Rule from "entries/common"
import { responseMsg } from "script/utils/api-response"
import { getAllFactors } from "../../scripts/utils/utils"
let allFactorListMap = new Map()
export default {
    name: "DrainOutletStandard",
    computed: {
        filterNewFactorList() {
            const currentFactorCodes = this.tableData.map((item) => {
                return item.factorCode
            })
            const newList = this.factorList.filter((item) => {
                return !currentFactorCodes.includes(item.factorIndexCode)
            })
            return newList
        }  
    },
    data () {
        return {
            factorForm: {
                code: '',
                unitName: '',
                
            },
            unitNameList: [],
            factorList: [],
            treeData: [],
            treeSelectData: [], // 树节点选择
            showCheckbox: false,
            defaultExpandedKeys: [-1],
            standardDataType: 60,
            tableData: [],
            pageSize: 300,
            currentPage: 1,
            queryValue: '',
            total: 0,
            pageTitle: '新增',
            selectedRow: [],
            oldCode: '',
            dialogSelectFactor: false,
            factorFormRules: {
                code: [
                    new Rule({ message: '监测因子不能为空' })
                ],
                unitName: [
                    new Rule({ message: '计量单位不能为空' })
                ]
            },
            tempTreeSelect: []
        }
    },
    watch: {
        currentPage (val, oldVal) {
            this.getData()
        }
    },
    methods: {
        /**
         * table值校验
         */ 
        tableValueChange(type, row, field) {
            const fieldMap = {
                hourStandardLowValue: 'hourStandardHighValue',
                hourStandardHighValue: 'hourStandardLowValue',
                dayStandardLowValue: 'dayStandardHighValue',
                dayStandardHighValue: 'dayStandardLowValue',
            }
            if (!isNumber(row[field])) {
                this.$message.warning('请输入合法的数字类型')
                row[field] = null
                return false
            }
            // if (type === 2) {
            //     if (field.indexOf('High') > -1) {
            //         if (row[field] < row[fieldMap[field]]) {
            //             this.$message.warning('请输入合法的区间')
            //             row[field] = null
            //             return false
            //         }
            //     }
            //     if (field.indexOf('Low') > -1) {
            //         if (row[field] > row[fieldMap[field]] && row[fieldMap[field]]) {
            //             this.$message.warning('请输入合法的区间')
            //             row[field] = null
            //             return false
            //         }
            //     }
            // }
        },
        /**
         * 树节点选择
         */ 
        checkTreeSelected(data, target) {
            if (this.showCheckbox){
                const list = target.checkedNodes.filter((item, index) => {
                    return item.accessCode
                })
                this.treeSelectData = list
                this.getData()
                
            }
        },
        /**
         * 树节点选择
         */ 
        treeSelected(data, checked, checkedArr) {
            if (!this.showCheckbox) {
                if (data.accessCode) {
                    this.treeSelectData = [data]
                    this.getData()
                    return
                }
                if (!data.accessCode) {
                    if (this.treeSelectData.length) {
                        this.$refs.tree.setCurrentKey(this.treeSelectData[0].id)
                    }
                    return
                }
                return
            }
        },
        /**
         * 筛选树树结构
         * @param value {any}
         * @param data {Array}
         * @returns {boolean}
         */
        filterNode (value, data) {
            if (!value) return true
            if (data.label) {
                return data.name.indexOf(value) !== -1
            } else {
                return data.name.indexOf(value) !== -1
            }
        },
        /**
          * 获取公共代码 310 :排污口类型
          */
        async initComponentData () {
            const codeMap = new Map().set('310', 'outfallOptions')
            const selectOptions = await queryCommonCode([310])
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
            return selectOptions
        },
        /**
          * 多选
          * @param val
          * @returns {string}
          */
        handleSelectionChange (val) {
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
         * 获取列表
         */
        getData: debounce(async function (flag) {
            if (/^[`~!#--%^&*()_+?,.\/;']/.test(this.queryValue)) {
                this.$message({ message: "不能以数据库特殊字符开头查询!", type: "error" })
                return
            }
            if (flag == "search") {
                this.currentPage = 1
            }
            if (!(/^(\/)/.test(Api.list))) {
                return false
            }
            let response = null
            if (!this.outfallOptions) {
                await this.initComponentData()
            }
            if (!allFactorListMap.size) {
                await this.initPageData()
            }
            const accessCodes = (() => {
                const list = []
                for (let i = 0 ; i < this.treeSelectData.length; i++) {
                    if (this.treeSelectData[i].accessCode) {
                        list.push(this.treeSelectData[i].accessCode)
                    }
                }
                return list.join(',')
            })()
            try {
                response = await this.$get(Api.list, {
                    offset: this.currentPage - 1,
                    limit: this.pageSize,
                    factorName: this.queryValue,
                    accessCodes: accessCodes
                })
            } catch (e) {
                response = {
                    entries: [],
                    total: 0
                }
            }
            this.tableData = response.entries
            this.tableData.forEach((item) => {
                item.editFlag = 1
                try {
                    item.meteringUnit = allFactorListMap.get(item.factorCode).unitName
                }catch (e) {
                    item.meteringUnit = ''
                    console.log(e)
                }
            })
            this.total = response.total
            const totalPageNumber = Math.ceil(this.total / this.pageSize)
            if (totalPageNumber < this.currentPage && this.total !== 0) {
                this.currentPage = totalPageNumber
                this.getData()
            } else if (this.total === 0) {
                this.currentPage = 1
            }
            return false
        }, 100),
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
         * 加载排水口列表
         */
        async getDrainOutletList() {
            let list = []
            const typeMap = {}
            await this.initComponentData()
            for (let i = 0; i < this.outfallOptions.length; i ++) {
                typeMap[this.outfallOptions[i].value] = this.outfallOptions[i]
            }
            try {
                const res = await this.$get(drainApi.list, { treeType: 1 })
                list = res && res.entries ?  res.entries : []
            }catch (e) {
                list = []
            }
            const newData = this.classificationArrList(list, 'type')
            const treedDataArr = [{ name: '全部排口', id: -1, children: [] }]
            for (let i = 0 ; i < newData.length; i++) {
                const currentList = newData[i]
                const type = currentList.length ? typeMap[currentList[0].type] : ''
                if (type) {
                    const childrenData = {
                        name: type.name,
                        label: type.name,
                        id: type.id + '-' + type.code,
                        children: currentList
                    }
                    treedDataArr[0].children.push(childrenData)
                }
            }
            this.treeData = treedDataArr
            const firstNode = this.findFirstNode(treedDataArr)
            firstNode && this.treeSelectData.push(firstNode) && this.defaultExpandedKeys.push(firstNode.id)
            this.$nextTick(() => {
                if (firstNode) {
                    this.$refs.tree.setCurrentKey(firstNode.id)
                }
            })
            this.getData()
            return treedDataArr
        },
        /**
         * 数据分类
         * @param list
         * @param type
         * @return {[]}
         */
        classificationArrList(list, type = 'type') {
            let flag = 0
            let data = []
            let wdy
            for (let i = 0; i < list.length; i++) {
                let az = ''
                for (let j = 0; j < data.length; j++) {
                    if (data[j][0][type] == list[i][type]) {
                        flag = 1
                        az = j
                        break
                    }
                }
                if (flag == 1) {
                    data[az].push(list[i])
                    flag = 0
                } else if (flag == 0) {
                    wdy = new Array()
                    wdy.push(list[i])
                    data.push(wdy)
                }
            }
            return data
        },
        /**
         * 开启批量
         */
        openBatch() {
            this.showCheckbox = !this.showCheckbox
            this.currentPage = 1
            this.tableData = []
            this.$refs.tree.setCheckedKeys([])
            if (this.showCheckbox) {
                this.tempTreeSelect = JSON.parse(JSON.stringify(this.treeSelectData))
                this.treeSelectData = []
            }else {
                this.treeSelectData = this.tempTreeSelect
                this.getData()
            }
        },
        /**
         * 保存标准配置
         */
        async saveConfig() {
            const validateArr = []
            const moreThanZeroArr = []
            const interregionalArr = []
            const noValid = [undefined, null, '']
            this.tableData.forEach(({ restrictionType, hourStandardLowValue,  hourStandardHighValue, dayStandardLowValue, dayStandardHighValue }) => {
                // 0. 区间 hourStandardHighValue hourStandardLowValue(小时) dayStandardLowValue dayStandardHighValue（日）
                if (restrictionType === '0') {
                    if (this.standardDataType === 1440) {
                        validateArr.push(!noValid.includes(dayStandardHighValue) && !noValid.includes(dayStandardLowValue))
                        moreThanZeroArr.push(dayStandardHighValue >= 0)
                        moreThanZeroArr.push(dayStandardLowValue >= 0)
                        interregionalArr.push(dayStandardLowValue < dayStandardHighValue)
                    } else {
                        validateArr.push(!noValid.includes(hourStandardHighValue) && !noValid.includes(hourStandardLowValue))
                        moreThanZeroArr.push(hourStandardHighValue >= 0)
                        moreThanZeroArr.push(hourStandardLowValue >= 0)
                        interregionalArr.push(hourStandardLowValue < hourStandardHighValue)
                    }
                }

                // 1 下限 hourStandardLowValue
                if (restrictionType === '1') {
                    if (this.standardDataType === 1440) {
                        validateArr.push(!noValid.includes(dayStandardLowValue))
                        moreThanZeroArr.push(dayStandardLowValue)
                    } else {
                        validateArr.push(!noValid.includes(hourStandardLowValue))
                        moreThanZeroArr.push(hourStandardLowValue)
                    }
                }
                
                // 2.上限 hourStandardHighValue
                if (restrictionType === '2') {
                    if (this.standardDataType === 1440) {
                        validateArr.push(!noValid.includes(dayStandardHighValue))
                        moreThanZeroArr.push(dayStandardHighValue)
                    } else {
                        validateArr.push(!noValid.includes(hourStandardHighValue))
                        moreThanZeroArr.push(hourStandardHighValue)
                    }
                }
            })
            if (validateArr.some(flag => !flag)) {
                return this.$message.error('请输入合法的区间！')
            }

            if (moreThanZeroArr.some(flag => !flag)) {
                return this.$message.error('请输入大于0的数字！')
            }

            if (interregionalArr.some(flag => !flag)) {
                return this.$message.error('区间标准值应递增！')
            }
            
            try {
                const accessCodes = []
                const config = this.tableData.map((item,index) => {return {
                    factorCode: item.factorCode,
                    factorName: item.factorName,
                    meteringUnit: item.meteringUnit,
                    restrictionType: item.restrictionType,
                    hourStandardValue: item.hourStandardValue,
                    dayStandardValue: item.dayStandardValue,
                    hourStandardLowValue: item.hourStandardLowValue,
                    hourStandardHighValue: item.hourStandardHighValue,
                    dayStandardLowValue: item.dayStandardLowValue,
                    dayStandardHighValue: item.dayStandardHighValue,
                }})
                for (let i = 0; i < this.treeSelectData.length; i ++) {
                    if (this.treeSelectData[i].accessCode) {
                        accessCodes.push(this.treeSelectData[i].accessCode)
                    }
                }
                const res = await this.$post(Api.post, { configs: config, accessCodes, configType: this.standardDataType === 60 ? 'hour' : 'day' })
                if (res.success) {
                    this.$message.success('保存成功')
                    if (this.showCheckbox) {
                        this.showCheckbox = false
                        this.treeSelectData = this.tempTreeSelect
                    }
                    this.getData()
                }else {
                    this.$message.error('保存失败')
                }
                
            }catch (e) {
                this.$message.error('系统异常，请稍后再试')
            }
        },
        /**
         * 查询第一个可以点击的节点
         */
        findFirstNode() {
            const list = this.treeData
            let node = null
            const find = (list) => {
                for (let i = 0; i < list.length; i ++) {
                    if (list[i].accessCode) {
                        node = list[i]
                        break
                    }
                    if (Array.isArray(list[i].children) && list[i].children.length && !node) {
                        find(list[i].children)
                    }
                }
            }
            find(list)
            return node
        },
        /**
         * 增加因子标准
         */
        async addEnterFactor() {
            if (!this.treeSelectData.length) {
                this.$message.warning('请先选择排口')
                return
            }
            this.dialogSelectFactor = true
            if (!this.factorList.length || !this.unitNameList) {
                await this.initFactorSelectList()
            }
        },
        /**
         * 取消因子选择
         */
        cancelSelectFactor() {
            this.dialogSelectFactor = false
        },
        /**
         * 确认因子新增
         */
        okSelectFactor() {
            this.$refs['addForm'].validate(async valid => {
                if (valid) {
                    const factorInfo = this.factorList.find((item) => {
                        return item.factorIndexCode === this.factorForm.code
                    })
                    const newRow = {
                        accessCode: "",
                        dayStandardHighValue: null,
                        dayStandardLowValue: null,
                        delFlag: 0,
                        editFlag: 1,
                        equipmentId: '',
                        equipmentUuid: "",
                        factorCode: this.factorForm.code,
                        factorIndex: null,
                        factorName: factorInfo ? factorInfo.factorIndexName : '',
                        meteringUnit: this.factorForm.unitName,
                        hourStandardHighValue: '',
                        hourStandardLowValue: null,
                        id: '',
                        meteringType: "",
                        restrictionType: "2",
                    }
                    this.tableData.push(newRow)
                    this.dialogSelectFactor = false
                }
            })
        },
        /**
         * 移除表单的校验的结果
         */
        clearFormValidate(name) {
            try {
                this.$refs.addForm.clearValidate([name])
            }catch (e) {
                console.log(e)
            }
        },
        closedSelectFactor() {
            try {
                this.$refs.addForm.resetFields()
            }catch (e) {
                console.log(e)
            }
        },
        /**
         * 初始化下拉列表数据
         * @return {Promise<*>}
         */
        async initFactorSelectList() {
            const url = "/factor/factorGroup/queryFactorIndex"
            const factorList = await this.$get(url, {}, 'wbw')
            this.factorList = factorList
            const unitNameList = await this.$get(getUnitTypeNameOptions, { limit: 100, offset: 0 }, 'esms')
            this.unitNameList = unitNameList.entries
        },

        /**
         * 限制类型修改
         * @param row
         */
        restrictionTypeChange(val, row) {
            if (this.standardDataType === 60) {
                row.hourStandardLowValue = null
                row.hourStandardHighValue = null
            }
            if (this.standardDataType === 1440) {
                row.dayStandardLowValue = null
                row.dayStandardHighValue = null
            }
        },
        /**
         * 编辑
         * @param data
         */
        selectFactorName(val) {
            this.clearFormValidate('code')
            const factorRow = this.filterNewFactorList.find(item => {
                return item.factorIndexCode === val
            })
            if (factorRow) {
                const unitRow = this.unitNameList.find(item => {
                    return item.name === factorRow.unitName
                })
                this.factorForm.unitName = unitRow.name
            }
        },
        /**
         * 删除
         * @param data
         */
        async deleteRow(data) {
            this.$confirm("此操作将永久删除该数据, 是否继续?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            }).then(() => {
                if (data.row.id) {
                    this.$delete(Api.delete, [data.row.id]).then(response => {
                        responseMsg(response.success, "删除", this.getData)
                    })
                }else {
                    this.tableData.splice(data.$index, 1)
                }
            }).catch(() => { })
            
        },
        /**
         * 获取因子组选项
         * @returns {Promise<void>}
         */
        async initPageData () {
            let allFactor = null
            const tempMap = new Map()
            try {
                allFactor = JSON.parse(window.localStorage.getItem("allFactors"))
            } catch (e) {
                allFactor = []
            }
            if (!allFactor || !allFactor.length) {
                allFactor = await getAllFactors()
            }
            for (let i = 0; i < allFactor.length; i ++) {
                tempMap.set(allFactor[i].factorIndexCode, allFactor[i])
            }
            allFactorListMap = tempMap
        },
    },
    created() {
        this.initPageData()
        this.getDrainOutletList()
        this.initFactorSelectList()
    }
}
</script>

<style scoped lang="stylus">
    .header
        border-bottom 0px
    .footer
        height 36px
        display flex
        justify-content center
        align-items center
        p
            display flex
            align-items center
            cursor pointer
            .add-icon
                width 24px
                height 24px
                border-radius 50%
                background #5daf34
                color #fff
                font-size 22px
                line-height 24px
                display inline-block
                text-align center
            .add-word
                padding-left 8px
</style>
