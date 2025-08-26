<template lang="pug">
    el-select(v-model="optionsValues"  ref="selectInput" @focus="selectFocus" size="mini" @visible-change="visibleChange" class="custom-select")
        el-option(
            v-for="(item, index) in options"
            :value="item.value"
            :label="item.label"
            :key="item.value"
            @click.native="nativeClick(item, index, $event)"
            )
            <div style="display: flex" class="mn-code-options">
                <el-row style="width: 100%">
                    <el-col :span="14" style="text-overflow: ellipsis;overflow: hidden;white-space: nowrap;">
                        <el-input v-model="currentMnCodeLabel" :ref="optionsInput+index"  v-show="item.edit"></el-input>
                        <p style="text-overflow: ellipsis;overflow: hidden;white-space: nowrap;" v-show="!item.edit">{{item.label}}</p>
                    </el-col>
                    <el-col :span="10" style="height:100%">
                        <div class="operation-container" v-if="!item.edit">
                            <i class="operation-options"></i>
                                <img :src="require(`image/system/edit.png`)" @click.stop="clickEdit(item, index)" style="width: 16px;vertical-align: middle;margin-top: -2px"/>
                            <i class="operation-options"></i>
                                <img :src="require(`image/system/delete.png`)" @click.stop="clickDelete(item, index)" style="width: 18px;vertical-align: middle;margin-top: -2px"/>
                        </div>
                        <div class="operation-container" v-if="item.edit">
                            <i class="el-icon-check operation-options" @click.stop="successEdit(item, index)"></i>
                        </div>
                    </el-col>
                </el-row>
            </div>
        div(slot="prefix" class="prefix-header")
            el-row(style="width: 120%")
                el-col(:span="18")
                    el-input(v-model="currentLabel" ref="inputInput" size="mini" class="prefix-header-content")
                el-col(:span="6" class="prefix-header-right" :style="selectFocusStatus ? inputFocusStyle: inputBlurStyle")
                    span(class="" style="font-size: 18px;cursor: pointer;" @click="addMnCodeSuccess()")
                        img(:src="require(`image/system/success.png`)" style="width: 18px;vertical-align: middle;margin-top: -2px")
                    span(class="options-length")
                        div() {{optionsLength}}
</template>

<script>
import { commonApi } from "script/api"
import 'element-ui/src/mixins/emitter'
import { throttle } from "script/utils/utils"
export default {
    name: "MnCodeSelect",
    model: {
        prop: "value",
        event: "update"
    },
    props: {
        $formComponent: Object,
        value: [Array, String],
        defaultOptions: [Array, String],
        isUnique: {
            type: Boolean,
            default: true  
        },
        uniqueProps: {
            required: true,
            default: () => {
                return {
                    prefix: '',
                    component: ''
                }
            }
        }
        
    },
    data () {
        return {
            inputBlurStyle: {
                // borderTop: '1px solid #DCDFE6'
            },
            inputFocusStyle: {
                // borderTop: '1px solid #409EFF'
            },
            optionsInput: 'optionsInput',
            selectValue: [],
            optionsValues: '',
            // 下拉列表
            options: [],
            // 新增code输入框内容
            currentLabel: '',
            // 编辑输入内容
            currentMnCodeLabel: '',
            selectInputRef: null,
            oldMnCode: '',
            // 已经存在的列表
            yetList: []
        }
    },
    computed: {
        optionsLength () {
            return this.options.length > 1 ? `+${this.options.length}` : this.options.length == 1 ? 1 : 0
        },
        selectFocusStatus () {
            return this.selectInputRef && this.selectInputRef.visible
        }
    },
    watch: {
        selectFocusStatus: {
            deep: true,
            handler () {
                this.selectValueChange()
            }
        },
        defaultOptions: {
            immediate: true,
            deep: true,
            handler (v) {
                const val = Array.isArray(v) ? v : v.split(',')
                const vals = val.map((item) => { return { label: item, value: item } })
                this.yetList = JSON.parse(JSON.stringify(val))
                this.options = vals
                this.currentMnCodeLabel = ''
                this.currentLabel = ''
            }
        }
    },
    mounted () {
       
        this.$nextTick(() => {
            this.selectInputRef = this.$refs.selectInput
            // TODO  滚动事件无法关闭下拉
            /*window.addEventListener('scroll', this.handleScroll, true)  // 监听（绑定）滚轮滚动事件*/
        })
    },
    methods: {
        /**
         * mncode完成
         * @param val {Array} code数组
         */
        selectValueChange (val) {
            this.selectValue = val
            const valArr = this.options.map((item) => {
                return item.label
            })
            this.$emit('input', valArr)
            // 触发表单验证
            try {
                this.dispatch('ElFormItem', 'el.form.change', valArr)
            } catch (e) {
                console.warn(e)
            }
            this.$emit("update", valArr)
        },
        /**
         * 点击删除
         * @param row {Object}
         * @param index {Number} 序号
         */
        clickDelete (row, index) {
            this.options.splice(index, 1)
        },
        /**
         * 点击编辑
         * @param row {Object}
         */
        clickEdit (row, index) {
            this.oldMnCode = row.label
            for (let i = 0; i < this.options.length; i++) {
                this.$set(this.options[i], 'edit', false)
            }
            this.$set(this.options[index], 'edit', true)
            this.currentMnCodeLabel = row.label
        },
        /**
         * 行点击事件
         * @param item {Object}
         * @param index {Number} 列表序号
         * @param $event {Event}
         * @return {boolean}
         */
        nativeClick (item, index, $event) {
            const classNameList = $event.target.classList
            if (Array.from(classNameList).includes("el-input__inner")) {
                this.$refs.selectInput.visible = true
                // this.$set(this.options[index], 'edit', true)
                this.clickEdit(item, index)
                const currentInputRef = this.$refs[`optionsInput${index}`]
                if (currentInputRef[0]) {
                    this.$nextTick(() => {
                        currentInputRef[0].focus()
                    })
                }
                return false
            }
            this.$refs.selectInput.visible = true
            try {
                const currentInputRef = this.$refs[`optionsInput${index}`]
                if (currentInputRef[0]) {
                    this.$nextTick(() => {
                        currentInputRef[0].focus()
                    })
                }
            } catch (e) {
                console.warn(e)
            }
            return false
        },
        /**
         * 编辑保存
         * @param item {Object}
         * @param index {Number} 列表序号
         */
        successEdit (item, index) {
            if (!this.currentMnCodeLabel) {
                this.$message({ type: 'error', message: 'MN号不能为空' })
                this.currentMnCodeLabel = ''
                return false
            }
            if ((!this.checkedUniqueCode(this.currentMnCodeLabel)) && !this.oldMnCode) {
                this.$message({ type: 'error', message: '该MN号已经存在' })
                this.currentMnCodeLabel = ''
                return false
            }
            if (this.oldMnCode != this.currentMnCodeLabel) {
                const uniqueRes = this.checkedCode(this.currentMnCodeLabel)
                if (!uniqueRes) {
                    this.$message({ type: 'error', message: '该MN号已经存在' })
                    return false
                } else {
                    this.$set(this.options[index], 'label', this.currentMnCodeLabel)
                    this.$set(this.options[index], 'value', this.currentMnCodeLabel)
                    this.currentMnCodeLabel = ''
                    this.oldMnCode = ''
                    this.$nextTick(() => {
                        this.$set(this.options[index], 'edit', false)
                    })
                }
            } else {
                this.$set(this.options[index], 'edit', false)
                this.$set(this.options[index], 'label', this.currentMnCodeLabel)
                this.$set(this.options[index], 'value', this.currentMnCodeLabel)
                this.currentMnCodeLabel = ''
                this.oldMnCode = ''
            }
        },
        /**
         * 新增success
         */
        async addMnCodeSuccess () {
            if (!this.currentLabel) {
                this.$message({ type: 'error', message: 'MN号不能为空' })
                return false
            }
            if (!/\w+$/.test(this.currentLabel) && this.currentLabel) {
                this.$message({ type: 'error', message: '请输入合法的MN号' })
                this.currentLabel = ''
                return false
            }
            console.log(22223)
            if (!this.checkedUniqueCode(this.currentLabel) && this.options.length) {
                this.$message({ type: 'error', message: '该MN号已经存在' })
                this.currentLabel = ''
                return false
            }
            const res = await this.checkedCode(this.currentLabel)
            if (!res) {
                this.$message({ type: 'error', message: '该MN号已经存在' })
                this.currentLabel = ''
                return false
            }
            if (this.currentLabel) {
                this.options.push({ value: this.currentLabel, label: this.currentLabel })
                this.currentLabel = ''
                this.$nextTick(() => {
                    this.$refs.selectInput.blur()
                })
            }
        },
        /**
         * code唯一校验
         * @param val {String} code
         */
        checkedUniqueCode (val) {
            const currentCode = this.options.find((item, index) => {
                return item.label == val
            })
            return !currentCode
        },
        /**
         * 远程校验唯一性校验
         * @param val
         */
        async checkedCode (val) {
            if (!this.isUnique){ 
                return true
            }
            const flag = this.yetList.includes(val)
            if (flag) {
                return true
            }
            try {
                const res = await this.$post(commonApi.accessCodeApi, { prefix: 'drainage',
                    component: 'Drain',
                    params: { accessCode: val }  })
                return res
            } catch (e) {
                return false
            }
        },
        /**
         * 下拉框关闭
         */
        visibleChange (flag) {
            if (flag) { return }
            this.options.forEach((item) => {
                this.$set(item, 'edit', false)
            })
        },
        selectFocus() {
            if (this.$formComponent) {
                this.$formComponent.clearValidate('accessCode')
            }
            // 
            const pa = this.$refs.selectInput.$parent.$parent
            pa.clearValidate('accessCode')
        },
        handleScroll: throttle(() => {
            try {
                const ref = this.selectInputRef
                if (ref.visible) {
                    ref.data.visible = false
                }
            }catch (e) {
                console.warn(e)
            }
        }, 1000)
    }
}
</script>

<style scoped lang="stylus">
.custom-select
    .mn-code-options
        .el-row
            width 100%
.operation-options
    font-size 18px
.operation-container
    display flex
    justify-content space-evenly
    height 100%
    align-items center
.prefix-header
    .prefix-header-content
        width 100%
        >>>.el-input__inner
                border-left none
                border-right none
        >>>.el-input__prefix
                width 100%
.options-length
    display inline-block
    width 32px
    >div
        font-size 14px
.prefix-header-right
    display flex
    align-items center
    justify-content: space-around
    height 27px
    margin-top: 5.5px
</style>
