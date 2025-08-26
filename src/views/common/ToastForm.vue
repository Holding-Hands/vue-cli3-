/**
弹出框表单
**/
<template lang="pug">
    el-dialog(:visible.sync="isShow" @close="dialogClose" width="450px")
        span(slot="title" class='title') {{toastTitle}}
        div(style="height: 330px;overflow: auto; padding: 0")
            el-scrollbar(style="height:100%;")
                el-form(:model="form" :rules = "rules" ref="form" :label-width = "labelWidth + 'px'" class="input-width form-con" )
                    el-form-item(v-for = "(item, index) in formFormat" :key="index" :label="item.type != 'slot' || item.type != 'specialSlot'? item.label: ''" :prop="item.filedName" :class="dealFormItemClass(item)")
                        el-input(v-if="item.type == 'input'" v-model="form[item.filedName]" size="mini" :placeholder="item.placeholder" class="input-class" :disabled="item.disabled" )
                        template(v-else-if = "item.type == 'select'")
                            el-select(class="input-class" v-model="form[item.filedName]" :filterable="item.options.isSearch"  :disabled="item.disabled" @change="((val)=>{getSelectData(val, item.filedName)})")
                                el-option(v-for="(item, index) in item.options" :value="item.value", :label="item.label" :key="index")
                        template(v-else-if = "item.type == 'space'")
                            div(style = "visibility: hidden;")
                        template(v-else-if="item.type == 'color'")
                            el-color-picker(v-model="form.color" @change="changeColor")
                        template(v-else-if = "item.type == 'slot'")
                            slot(:name = "item.slot" :data="item")
                        template(v-else-if = "item.type == 'specialSlot'")
                            slot(:name = "item.slot" :data="item")
                        el-input(v-else-if = "item.type == 'special'" :rows="item.row? item.row: 3" type='textarea' v-model="form[item.filedName]")
        div(slot="footer")
            el-button(type="primary" @click="okFun" size="mini") 确定
            el-button(@click="dialogClose" size="mini") 取消
</template>

<script type="text/ecmascript-6">
import { responseMsg } from 'script/utils/api-response'

export default {
    name: "ToastForm",
    components: {
        FpiSelect: () => import(`comp/select/FpiSelect`),
    },
    props: {
        dialogVisible: {
            type: Boolean,
            default: () => {
                return false
            }
        },
        formFormat: {
            type: Array,
            default: () => {
                return []
            }
        },
        labelWidth: {
            type: Number,
            default: () => {
                return 100
            }
        },
        form: {
            type: Object,
            default: () => {
                return {}
            }
        },
        toastTitle: {
            type: String,
            default: () => {
                return '编辑'
            }
        },

    },
    data() {
        return {
            isShow: false,
            pageFlag: 1,
            rules: null
        }
    },
    watch: {
        dialogVisible: {
            handler(val) {
                this.isShow = val
            }
        },
        form: {
            handler(val) {
                Object.assign(this.form, val)
            },
            deep: true
        },
        formFormat: {
            handler(val) {
                this.rules = {}
                this.init(val)
            },
            deep: true
        }
    },
    created() {
        this.init(this.formFormat)
    },
    methods: {
        /**
             * 组件的数据的初始化
             * @returns {boolean}
             */
        init(data) {
            const list = data
            let rules = {}
            this.pageFlag = this.toastTitle.indexOf('新增') == -1 ? 2 : 1
            list.forEach((item, index) => {
                rules[item.filedName] = item.rules
            })
            this.rules = rules
            delete this.form['undefined'] || delete this.form['']
            return false
        },
        /**
             * 关闭弹窗
             */
        dialogClose() {
            this.$nextTick(() => {
                this.$refs["form"].resetFields()
                this.$emit('cancel')
            })


        },
        /**
             * 获取选择的数据
             * @param data
             * @param flag  字段名称
             */
        getSelectData(data, flag) {
            this.form[flag] = data
            this.$emit('getSelectData', data, flag)
        },
        okFun() {
            this.$refs["form"].validate(async valid => {
                if (!valid) {
                    return false
                }
                await this.$emit('okFun', this.form)
            })
            return false
        },
        /**
             * 颜色改变
             */
        changeColor(val) {
            this.$emit('changeColor', val,)
        },
        /**
             * 处理表单的宽度
             * @param item
             * @returns {string}
             */
        dealFormItemClass(item) {
            switch (item.type) {
            case 'special':
                return 'special-width'
            case 'slot':
                return 'slot-width'
            case 'specialSlot':
                return 'special-width'
            default:
                return ''
            }
        }
    }
}
</script>

<style lang="stylus" scoped>
    .el-dialog
        .title
            font-size 18px
        >>> .el-dialog__body
            padding 0 15px !important

            .input-class
                width 280px
        >>> .el-form-item
            margin: 2px 5px !important
</style>