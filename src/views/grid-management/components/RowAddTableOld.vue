<template lang="pug">
    .container
        el-form(:rules="Rules" ref="form" :model="form")
            el-table(:data="form.enterOutData" border style="width: 100%" size="mini")
                el-table-column(label="序号" align="center" type="index")
                el-table-column(prop="name" label="'机组名称'" align="center")
                    template(slot-scope="scope")
                        el-form-item(prop="name" :rules="Rules.name")
                            el-input(size="mini" placeholder="" v-model="scope.row.name")
                el-table-column(prop="name" label="'机组编码'" align="center")
                    template(slot-scope="scope")
                        el-form-item(prop="code" :rules="Rules.code")
                            el-input(size="mini" placeholder="" v-model="scope.row.code")
                //- el-table-column(:prop="item.prop" :label="item.label" align="center" v-for="(item,index) in theadColumns" :key="index")
                //-     template(slot-scope="scope")
                //-         el-form-item(:prop="item.prop" :rules="Rules[item.prop]")
                //-             el-input(size="mini" placeholder="" v-model="scope.row[item.prop]")
                el-table-column(label="操作" align="center" width="120")
                    template(slot-scope="scope")
                        .cotainer-operate
                            a(class="operate delete" @click="saveRow(scope.row,scope.$index)") 保存
                            a(class="operate delete" @click="deleteRow(scope)") 删除
                .footer(slot="append" v-show="!isEdit")
                    p(@click="addEnterOut()")
                        span(class="add-icon") +
                        span(class="add-word") 新增
</template>

<script>
import { PageInfo } from "entries/common"
import { treeFilter } from "script/utils/utils"
import { responseMsg } from 'script/utils/api-response'
import { idsMachineUnitsApi, idsGateHolesApi } from 'script/api'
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
            Rules: this.ruleType === 'IdsMachineUnitsRules' ?  IdsMachineUnitsRules : IdsGateHolesRules,  //校验规则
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
                        if(error != ""){
                            result = false
                        }
                    })
                }
                if(!result) break
            }
            return result
        },
        /**
         * @name: saveRow
         * @test: test font
         * @msg: 保存
         * @param {*} row
         * @return {*}
         */
        async saveRow(item,index) {
            console.log(item)
            if(!this.validateField('form',index)) return
            // if(this.id == '') {return}  // 没有排灌站ID
            try {
                const url = this.ruleType == 'IdsMachineUnitsRules' ?  idsMachineUnitsApi.save : idsGateHolesApi.save  
                let params = {
                    idsId: (item && item.idsId) ? item.idsId : this.id,  // 排灌站id
                    name: item.name, // 名称  == name不能为空
                    code: item.code, // code不能为空
                    drainFlow: item.drainFlow, // 排涝流量
                    power: item.power,  //  装机功率（kW）
                    waterFlow: item.waterFlow, // 配水流量
                    pumpNum: item.pumpNum, // 水泵数量
                    designLift: item.designLift, // 设计扬程
                }
                const res = await this.$post(url, params)
                responseMsg(
                    res.success,
                    '保存'
                )
            }catch (e) {
                console.log(e)
            }
            // this.$emit('saveRow',row)
        },
        /**
         * 删除出入河流
         * @param row
         */
        deleteRow (row) {
            if (row) {
                this.form.enterOutData.splice(row.$index, 1)
            }
            // this.$emit('delRow')
            this.emitTableData()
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
