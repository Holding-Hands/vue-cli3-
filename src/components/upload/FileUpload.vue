<template>
  <div
    class="upload-content clearfix"
    :style="{ height: contentHeight + 'px' }"
  >
    <el-upload
      ref="upload"
      class="upload  upload-content-item"
      :action="uploadUrl"
      :on-preview="handlePictureCardPreview"
      :on-remove="successRemove"
      :on-error="errorUpload"
      :multiple="multiple"
      :show-file-list="showFileList"
      :file-list="fileList"
      :accept="typeStr"
      :auto-upload="false"
      :on-change="onChange"
      :before-remove="removeList"
    >
      <el-input
        slot="trigger"
        size="mini"
        style="width: 217px"
        class="upload-item"
        placeholder="请选择文件"
      />
      <el-button
        slot="trigger"
        size="mini"
        class="upload-item select-file"
      >
        选择文件
      </el-button>
    </el-upload>
    <el-button
      size="mini"
      class=" ok-button"
      type="primary"
      style="width: 63px; height: 27px"
      @click="submitUpload"
    >
      开始上传
    </el-button>
  </div>
</template>

<script>
import emitter from 'element-ui/src/mixins/emitter.js'
import config from 'config'
export default {
    name: 'FileUpload',
    mixins: [emitter],
    props: {
        uploadUrl: {
            type: String,
            required: true
        },
        file: {
            type: Array,
            default: function () {
                return []
            }
        },
        multiple: {
            type: Boolean,
            default: false
        },
        value: [String, Array],
        disable: { // 是否隐藏点击上传组件，只显示图片墙
            type: Boolean,
            default: false
        },
        isRemove: { // 是否移除删除按钮
            type: Boolean,
            default: false
        },
        limitNum: { // 限值上传数量
            type: Number,
            default: 9,
            validator: function (val) {
                return val > 0 && val < 10
            }
        },
        typeArr: {
            type: Array,
            default: function () {
                return ['.PDF', '.doc', '.docx']
            }
        },
        fileObj: {
            type: Array,
            default: function () {
                return {
                    name: '',
                    id: ''
                }
            }
        }
    },
    data () {
        return {
            no9image: true,

            dialogVisible: false,
            // 自定义组件begin
            form: {
                name: ''
            },
            fileList: [],
            placeholder: '',
            triggerName: 'trigger',
            dialogImageUrl: '' // 文件地址

        }
    },
    computed: {
        typeStr: {
            get: function () {
                return this.typeArr.join(',')
            },
            set: function (v) {
                this.typeArr = v.split(',')
            }
        },
        contentHeight: function () {
            return this.fileList.length * 28 + 40
        }
    },
    watch: {
        fileObj: {
            handler (val) {
                this.form = val
                this.fileList = val
            },
            deep: true,
            immediate: true
        }
    },
    created () {
        this.initComponent()
    },
    methods: {
        /**
             * 文件选择 // 文件上传成功 // 文件上传失败
             * @param file {object}
             * @param fileList {Array}  选择的文件数组
             * @returns {boolean}
             */
        onChange (file, fileList) {
            if (file.status == "ready") {
                this.fileList = []
                this.fileList = fileList
                if (!this.multiple) {
                    this.form.name = file.name
                }
                this.$emit('successSelect', this.fileList, this.multiple)
            } else if (file.status == 'success') {
                if (!this.multiple) {
                    const { response, uid } = file
                    this.$emit('successUpload', response, uid)
                } else {
                    // 多个文件上传有待确定
                    const { response, uid } = file
                    this.$emit('successUpload', response, uid)
                }
                this.$message({
                    message: "文件上传成功",
                    type: "success",
                    center: true
                })
            }
        },
        /**
             * 移除文件
             */
        removeList (file, fileList) {
            this.$emit('successSelect', fileList, this.multiple)
        },
        /**
             * 点击上传
             */
        submitUpload () {
            if (this.fileList.length <= 0) {
                this.$message({
                    type: 'error',
                    message: '请先选择文件'
                })
                return false
            }
            this.$refs.upload.submit()
        },
        /**
         * 移除文件
         * @param file
         * @param fileList
         * @returns {boolean}
         */
        successRemove (file, fileList) {
            this.$emit('successRemove', file)
            return false
        },
        /**
         * @param file
         * @param err
         * @param fileList
         */
        errorUpload (err, file, fileList) {
            this.$message({
                message: "文件上传失败",
                type: "error",
                center: true
            })
        },
        /**
         * 点击文件列表
         * @param file
         */
        handlePictureCardPreview (file) {
            this.dialogImageUrl = file.url
            this.dialogVisible = true
        },
        /**
             * 判断文件格式是否正确
             * @param file
             * @returns {boolean}
             */
        beforeUpload (file) {
            const type = this.typeArr
            // const fileShortName = /\.[^\.]+$/.exec(file.name)
            const res = type.includes(file.name.replace(/.+\./, ""))
            if (!res) {
                this.$message({
                    message: "请选择正确的文件格式",
                    type: "warning",
                    center: true
                })
                return false
            }
            return true
        },
        /**
         * 初始化组件
         */
        initComponent () {
            this.showFileList = !!this.multiple
            this.file.forEach((item, index) => {
                this.fileList.push({
                    uid: item.uid,
                    response: {
                        url: item.url,
                        name: item.name,
                        uid: item.uid
                    },
                    name: item.name
                })
            })
            if (!this.multiple) {
                this.form.name = this.fileList[0] ? this.fileList[0].name : ''
            }
        }

    }
}
</script>
<style lang="stylus">
    .upload.disable
        .el-upload
            display none
</style>

<style lang="stylus">
    .upload-elereset.remove
        .el-upload-list__item-delete
            display none !important
    .upload-elereset.remove.noCheck
        .el-upload-list__item-status-label
            display none !important
    .upload-content
        .upload-content-item
            height 40px !important
            float left
            width 320px
            position relative
    .upload
        .el-upload-list
        .el-upload-list--text
            width 280px !important
        .el-upload-list__item-name
            margin-right 40px !important

        .upload-item
            float left

        .el-input--mini
            .el-input__inner
                width 260px
                border-radius: 4px 0 0 4px;
        .select-file
            width 63px !important
            margin-left -1px !important
            margin-top 6px;
            margin-right 0px
            position absolute
            right 0
    .ok-button
        height 28px
        width 63px !important
        margin-left 8px !important
        margin-top 6px;

</style>
