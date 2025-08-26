/*
 * @Author: Yin Yuhui
 * @Date: 2018-09-21 18:18:52
 * @Last Modified by: Yin Yuhui
 * @Last Modified time: 2018-11-21 13:01:44
 */

<style lang="stylus">
.file-upload.disable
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
</style>

<template lang="pug">
.upload-elereset.file-upload
    el-upload(
            ref='fileUpload'
            :action="config.servers.agms + '/sys/upload'"
            :file-list='fileList'
            :on-success='onUpload'
            :on-remove='onRemove'
            :multiple='true'
            :headers='{token: session$.token}'
            :on-change='onChange'
            list-type="text"
            drag
        )
        i(class="el-icon-upload")
        .el-upload__text 将文件拖到此处，或<em>点击上传</em>
</template>

<script>
import emitter from 'element-ui/src/mixins/emitter.js'

export default {
    name: 'FileUpload',

    mixins: [emitter],

    props: {
        value: [String, Array],
        onChange: Function
    },
    data () {
        return {
            fileList: []
        }
    },

    watch: {
        value (val) {
            if (val === '') {
                this.fileList = []
            }
        }
    },
    mounted () {
        this.isString = true
    },

    methods: {
        onUpload (res, f, flist) {
            if (flist.length > 0 && this.multipleUploadSuccess(flist)) {
                this.fileList = flist
                this.sync()
            }
        },
        multipleUploadSuccess (flist) {
            flist = Array.isArray(flist) ? flist : []
            let flag = true
            flist.forEach(ele => {
                if (/^blob/.test(ele.url) && !ele.response) {
                    flag = false
                }
            })
            return flag
        },
        onRemove (f, flist) {
            this.fileList = flist

            this.sync()
        },
        sync () {
            const fileArr = this.fileList.map(file => {
                return {
                    id: file.response ? file.response.data.entries[0].ID : file.ID,
                    name: file.response ? file.response.data.entries[0].FILENAME : file.FILENAME,
                    length: file.response ? file.response.data.entries[0].LENGTH : file.LENGTH
                }
            })

            let idStr = ''
            let nameStr = ''
            let lengthStr = ''

            fileArr.map(item => {
                idStr = item.id + ',' + idStr
                nameStr = item.name + ',' + nameStr
                lengthStr = item.length + ',' + lengthStr
            })

            const data = idStr + '&' + nameStr + '&L' + lengthStr
            // 返回选取的字符串或者数组
            this.$emit('input', data)
            // 触发表单验证
            this.dispatch('ElFormItem', 'el.form.change', [data])
        }

    }
}
</script>
