<template lang="pug">
    .container
        el-form(:rules="Rules" ref="form" :model="{...form}")
            el-table(:data="form.enterOutData" border style="width: 100%" size="mini")
                el-table-column(label="序号" align="center" type="index")
                el-table-column(:prop="item.prop" :label="item.label" align="center" v-for="(item,index) in theadColumns" :key="index")
                    template(slot-scope="scope")
                        //- el-form-item(:props="'name'" :rules="Rules['name']")
                        //-     el-input(size="mini" placeholder="" v-model="scope.row['name']")
                        //- template(v-if="item.prop=='code'")
                        //-     el-form-item(:prop="'enterOutData.'+scope.$index + '.'+item.prop" :rules="codeRules")
                        //-         el-input(size="mini" placeholder="" v-model="scope.row[item.prop]")
                        el-form-item(:prop="'enterOutData.'+scope.$index + '.'+item.prop" :rules="Rules[item.prop]" v-if="item.prop!='code'")
                            el-input(size="mini" placeholder="" v-model="scope.row[item.prop]" @blur="blurInput(scope.row)")
                        el-form-item(:prop="'enterOutData.'+scope.$index + '.'+item.prop" :rules="codeRules" v-else)
                            el-input(size="mini" placeholder="" v-model="scope.row[item.prop]" @blur="blurInput(scope.row)" :disabled="scope.row.id?true:false")
                el-table-column(label="操作" align="center" width="120")
                    template(slot-scope="scope")
                        .cotainer-operate
                            a(class="operate delete" @click="saveRow(scope.row,scope.$index)") 保存
                            a(class="operate delete" @click="deleteRow(scope.row,scope.$index)") 删除
                .footer(slot="append" v-show="!isEdit")
                    p(@click="addEnterOut()")
                        span(class="add-icon") +
                        span(class="add-word") 新增
</template>

<script>
import { treeFilter } from "script/utils/utils"
import Rule, { PageInfo, validateTextLength } from "entries/common"
import { responseMsg, confirmDelete } from 'script/utils/api-response'
import { commonApi, idsMachineUnitsApi, idsGateHolesApi } from 'script/api'
import { IdsMachineUnitsRules, IdsGateHolesRules } from "entries/rowIrrigation/rulesTable"
export default {
    name: "RowAddTable",
    props: {
        pageInfo: {
            type: Object,
            default: () => {
                return new PageInfo({ pageFlag: 2, query: {}, addPageFlag: 2 })
            }
        },
        id: {
            type: [String,Number],
            default: ''
        },
        tableData: {
            type: Array,
            default: () => {
                return []
            }
        },
        // 表头信息
        theadColumns: {
            type: Array,
            default: () => {
                return []
            }
        },
        // 是否允许编辑
        isEdit: {
            type: Boolean,
            default: () => {
                return false
            }
        },
        ruleType: {
            type: String,
            default: 'IdsMachineUnitsRules'
        }
    },
    data () {
        return {
            form: {
                enterOutData: [],
            },
            oldCode: '',
            saveType: '', // 保存类型（编辑还是保存）
            Rules: this.ruleType === 'IdsMachineUnitsRules' ?  IdsMachineUnitsRules : IdsGateHolesRules,  //校验规则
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
                            if (this.saveType == 'edit') {  // 编辑
                                if (this.oldCode == value) {
                                    callback()
                                    return false
                                }
                            }
                            this.$post(commonApi.uniqueApi, {
                                prefix: 'facilities',
                                component: this.ruleType === 'IdsMachineUnitsRules' ? 'IdsMachineUnit' : 'IdsGateHole',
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
        }
    },
    computed: {
        formData() {
            return () =>{
                let returnObj = {}
                this.theadColumns.forEach(item=>{
                    this.$set(returnObj,item.prop,'')
                })
                return returnObj
            }
        }
    },
    watch: {
        tableData: {
            deep: true,
            handler (val) {
                this.form.enterOutData = val
            },
            immediate: true
        },
    },
    mounted() {
        let dataObj = this.formData()
        this.form = {
            ...this.form,
            ...dataObj
        }
        console.log(this.formData())
    },
    methods: {
        /**
         * 获取定位位置
         * @param arr {Array} 定位数据
         * @param id {String} 定位字段
         */
        getLocationCoord (arr, $index, scope) {
            this.form.enterOutData[Number($index)].position = arr
        },

        //  对部分表单进行验证
        validateField(form,index){
            let result = true
            console.log(this.$refs[form])
            for (let item of this.$refs[form].fields) {
                if(item.prop.split(".")[1] == index){
                    this.$refs[form].validateField(item.prop,(error)=>{
                        if(error || error == 'undefined'){
                            result = false
                        }
                    })
                }
                if(!result) break
            }
            return result
        },
        /**
         * @name: blurInput
         * @test: test font
         * @msg: 失去焦点事件
         * @param {*}
         * @return {*}
         */
        blurInput(item) {
            this.saveType = (item && item.idsId) ? 'edit' : ''   // 区分编辑保存还是新增保存
            this.oldCode = (item && item.idsId) ? item.code : ''  // 编辑的code
        },
        /**
         * @name: saveRow
         * @test: test font
         * @msg: 保存
         * @param {*} row
         * @return {*}
         */
        async saveRow(item,index) {
            this.saveType = (item && item.idsId) ? 'edit' : ''   // 区分编辑保存还是新增保存
            this.oldCode = (item && item.idsId) ? item.code : ''  // 编辑的code
            if(!this.validateField('form',index)) return
            try {
                const url = this.ruleType == 'IdsMachineUnitsRules' ?  idsMachineUnitsApi.save : idsGateHolesApi.save  
                let params =  {}
                if(this.ruleType == 'IdsMachineUnitsRules') {  // 排站机组信息
                    params = {
                        idsId: (item && item.idsId) ? item.idsId : this.id,  // 排灌站id
                        name: item.name ? item.name : '', // 名称  == name不能为空
                        code: item.code ? item.code : '', // code不能为空
                        drainFlow: item.drainFlow ? item.drainFlow : '', // 排涝流量
                        power: item.power ? item.power : '',  //  装机功率（kW）
                        waterFlow: item.waterFlow ? item.waterFlow : '', // 配水流量
                        pumpNum: item.pumpNum ? item.pumpNum : '', // 水泵数量
                        designLift: item.designLift ? item.designLift : '', // 设计扬程
                        id: (item && item.id) ? item.id : '' // 编辑传ID
                    }
                }else {   // 闸孔
                    params = {
                        idsId: (item && item.idsId) ? item.idsId : this.id,  // 排灌站id
                        name: item.name ? item.name : '', // 名称  == name不能为空
                        code: item.code ? item.code : '', // code不能为空
                        flow: item.flow ? item.flow : '', // 过闸流量
                        width: item.width ? item.width : '', // 闸孔宽度（m）
                        diversionPower: item.diversionPower ? item.diversionPower : '',  //  水闸引水能力
                        holeNum: item.holeNum ? item.holeNum : '', // 闸孔数
                        designFloodStd: item.designFloodStd ? item.designFloodStd : '', // 设计洪水标准
                        infoDeadline: item.infoDeadline ? item.infoDeadline : '', // 资料截止日期
                        calibrationFloodStd: item.calibrationFloodStd ? item.calibrationFloodStd : '',  // 校核洪水标准（年）
                        description: item.description ? item.description : '',  // 描述
                        id: (item && item.id) ? item.id : '' // 编辑传ID
                    }
                }
                const res = await this.$post(url, params)
                responseMsg(
                    res.success,
                    '保存',
                    this.callbackDetail(),
                )
            }catch (e) {
                console.log(e)
            }
            // this.$emit('saveRow',row)
        },
        /**
         * @name: callbackDetail
         * @test: test font
         * @msg: 回调函数=重新获取详情数据
         * @param {*}
         * @return {*}
         */
        callbackDetail() {
            this.$emit('callbackDetail')
        },
        /**
         * 删除出入河流
         * @param row
         */
        async deleteRow (item,index) {
            try {
                const url = this.ruleType == 'IdsMachineUnitsRules' ?  idsMachineUnitsApi.delete : idsGateHolesApi.delete  
                let params = {
                    id: item.id
                }
                this.$confirm("此操作将永久删除该数据, 是否继续?", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning"
                }).then(async () => {
                    if(params.id) {  // 真删除
                        const res = await this.$delete(`${url}?id=${params.id}`)
                        responseMsg(
                            res.success,
                            '删除',
                            this.callbackDetail(),
                        )
                    } else {
                        this.form.enterOutData.splice(index, 1)
                    }

                }).catch(() => { })
            }catch (e) {
                console.log(e)
            }
            // this.$emit('delRow')
            // this.emitTableData()
        },
        /**
         * 添加表格行
         */
        addEnterOut () {
            this.form.enterOutData.push({
                name: ``,
                code: ``
            })
            // this.$emit('addRow')
        },
        /**
         * 同步数据
         */
        emitTableData (row) {
            if (row) {
                console.log(row)
            }
            this.$emit('asyncGetTableData', this.form.enterOutData)
        },
    }
}
</script>

<style scoped lang="stylus">
.container
    margin-top 16px
    .cotainer-positin
        width 86%
    .delete
        color #409eff
        cursor pointer
    .el-table
        .cotainer-operate
            a
                margin-right 10px
                &:last-child
                    margin-right 0px
        >>>.el-form-item__content
                padding-bottom 3px
                .el-form-item__error
                    top 78%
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
                    line-height 20px
                    display inline-block
                    text-align center
                .add-word
                    padding-left 8px
                    color #409EFF
    .el-dialog
    >>>.el-dialog__body
            padding-top 0
    .cotainer-positin
        >>>.select-location
                width 100%
                .select-longitude
                .select-latitude
                    width 110px !important
                    margin-bottom 0
                .select-latitude
                    margin-left 8px
</style>
