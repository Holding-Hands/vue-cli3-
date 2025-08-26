<style lang="stylus" scoped>
>>>.el-select
    .el-input
        width 310px
</style>
<template lang="pug">
.info
    .table
        el-table(:data="data" border @selection-change="handleSelectionChange" ref="table")
            .index(v-if="isIndex")
                el-table-column(type='index' label="序号" header-align='center' align='center' width="80")
            .select(v-if="isSelect")
                el-table-column(type="selection" header-align='center' align='center' width="80")
            el-table-column(v-for="clo in tabColumn"  :label='clo.label' :key="clo.prop" :prop="clo.prop" header-align='center' align='center' :width="clo.width")
            el-table-column(label="操作" header-align='center' align='center' width="120")
                template(slot-scope="scope")
                    el-button( type="text" size="small" @click="handleEdit(scope.$index, scope.row)") 编辑
                    el-button( type="text" size="small" @click="handleDelete(scope.$index, scope.row)") 删除
    .dialog
        el-dialog(:title="title" :visible.sync="dialogShow" ref="dialog" width="500px")
            div(style="height:400px;overflow:auto;")
                el-scrollbar.is-horizontal
                    el-form.form(:form="form" label-width="110px" ref="form" :model="dForm.form" :rules="dForm.rules")
                        el-form-item(v-for="(item, value) in dForm.commonDialog" :label="item.label" :required="item.required" :key="item.index")
                            el-select(v-show="item.type == 'select'" style="width:100%" v-model="form[item.fieldName]" :placeholder=" '请选择' + item.label")
                                el-option(label="选项" value="1" )
                        content
                            el-form-item(v-model="form.stdValue" v-for="stdv in stdValue" :label="stdv.label" :key="stdv.index")
                                el-input(v-model="form.stdValue[stdv.fieldName]" size="mini" )
                        content
                            el-form-item(v-model="form.stdRange" v-for="stdr in stdRange" :label="stdr.label" :key="stdr.index")
                                el-col(:span="10")
                                    el-input(v-model="form.stdRange[stdr.fieldNameLeft]" size="mini" )
                                el-col(:span="2" style="text-align:center;") -
                                el-col(:span="10")
                                    el-input(v-model="form.stdRange[stdr.fieldNameRight]" size="mini" )
            div(slot="footer")
                el-button(@click="cancel" size="small") 取消
                el-button(type="primary" @click="onSave" size="small") 确定
</template>
<script>
import { DC } from "config"
export default {
    name: "Info",
    props: {
        // 表格数据
        data: {
            type: Array
        },
        // 表头
        tabColumn: {
            type: Array
        },
        // 第一列是序号还是选择框
        isIndex: {
            type: Boolean,
            default: true
        },
        isSelect: {
            type: Boolean,
            default: false
        },
        // 弹窗表单
        form: {
            type: Object,
            default: () => {
                return {
                    type: "",
                    monit: "",
                    unit: "",
                    indicator: "",
                    stdValue: {},
                    stdRange: {}
                }
            }
        },
        stdValue: {
            type: Object
        },
        stdRange: {
            type: Object
        }
    },
    data () {
        return {
            dForm: {
                // 从DC里获得弹窗表单元素
                commonDialog: DC.COMMONDIALOG,
                form: {},
                rules: {}
            },

            // 是否显示弹窗
            dialogShow: false,
            // 存放多选的数据
            selectedRow: "",
            title: "编辑标准"
        }
    },
    watch: {},
    created () {},
    mounted () {
        this.getRules()
    },
    methods: {
        //  封装成标准的form验证规则的格式
        getRules () {
            const rule = {}
            for (const item in DC.COMMONDIALOG) {
                rule[item] = [{
                    message: "请选择" + DC.COMMONDIALOG[item].label,
                    trigger: "change"
                }]
            }
            this.dForm.rules = rule
        },
        handleEdit (index, row) {
            this.dialogShow = !this.dialogShow
            if (row) {
                this.title = "编辑标准"
                // 传id过去获取表单信息
                // this.$get(this.path + row.id).then(resp => {
                //     console.log(resp)
                // })
            } else {
                this.title = "新增标准"
                // 因为共用一个，每次置空之前的表单
                for (const i in this.form) {
                    this.form[i] = ""
                }
            }
        },
        handleDelete (index, row) {
            let ids = ""
            if (row != null) {
                ids = row.id
            } else {
                ids = this.selectedRow
            }
            if (ids === "") {
                this.$message({
                    message: "请先选择要删除的数据！",
                    type: "warning"
                })
            } else {
                this.$confirm("此操作将永久删除该数据, 是否继续?", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning"
                })
                    .then(() => {
                        this.$delete(this.path + ids).then(resp => {
                            if (resp) {
                                console.log(resp)
                            }
                        })
                        this.$message({
                            type: "success",
                            message: "已成功删除"
                        })
                    })
                    .catch(() => {
                        this.$message({
                            type: "info",
                            message: "已取消删除"
                        })
                    })
            }
        },
        // 多选框删除
        handleSelectionChange (val) {
            const selectedIds = []
            for (let i = 0; i < val.length; i++) {
                selectedIds.push(val[i].id)
            }

            this.selectedRow = selectedIds.join(",")
        },
        // 取消
        cancel () {
            this.dialogShow = false
            this.$message("取消" + this.title)
        },
        // 确定保存
        onSave () {
            this.$refs.form.validate(valid => {
                // 提交表单id,并判断是否提交成功
                if (valid) {
                    // this.$post(this.$route.path).then(resp => {
                    //     if (resp.success) {
                    //         this.$message({
                    //             message: this.title + "成功！",
                    //             type: "success"
                    //         })
                    //     } else {
                    //         this.$message({
                    //             message: this.title + "错误！",
                    //             type: "error"
                    //         })
                    //     }
                    // })
                } else {
                    this.$message({
                        message: "表单验证失败!",
                        type: "error"
                    })
                }
            })
            this.dialogShow = false
            this.$message({
                message: this.title + "成功！",
                type: "success"
            })
        }
    }
}
</script>
