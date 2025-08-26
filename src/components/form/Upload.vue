<style lang="stylus">
.upload.disable
    .el-upload
        display none
// .dialog
//     width 600px
//     height 800px
//     // margin 0 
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
//- :action='config.baseURL+"/sys/upload"'
.upload-elereset.upload(:class='{disable: isDisable, remove: isRemove , noCheck: !value}')
    el-upload(
            ref='imagesUpload'
            :action="config.servers.agms + '/sys/upload'"
            list-type='picture-card'
            :file-list='imageList'
            :on-success='onUpload'
            :on-preview="handlePictureCardPreview"
            :on-remove='onRemove'
            :multiple='true'
            accept='image/*'
            :headers='{token: session$.token}'
            :on-change='onChange'
            :before-upload='beforeUpload'
        )
        i(class='el-icon-plus')
    el-dialog.dialog(:visible.sync="dialogVisible" ref="isDialog" width="30%")
        img(width="100%" :src="dialogImageUrl" alt="")
</template>

<script>
    import emitter from 'element-ui/src/mixins/emitter.js'
    import config from 'config'

    export default {
        name: 'upload',

        mixins: [emitter],

        props: {
            value: [String, Array],
            disable: {  //是否隐藏点击上传组件，只显示图片墙
                type: Boolean,
                default: false
            },
            isRemove: { //是否移除删除按钮
                type: Boolean,
                default: false
            },
            limitNum: { //限值上传数量
                type: Number,
                default: 9,
                validator: function(val) {
                    return val > 0 && val < 10
                }
            },
            onChange: Function
            // ,onUpload: Function
        },
        data() {
            return {
                imageList: [],
                no9image: true,
                dialogImageUrl: '',
                dialogVisible: false
            }
        },
        computed: {
            isDisable() {
               return  !this.no9image || this.disable
            }
        },
        watch: {
            value(newV) {
                this.initList(newV)
            }
        },
        methods: {
            handlePictureCardPreview(file){
                this.dialogImageUrl = file.url
                this.dialogVisible = true
            },
            onUpload(res, f, flist) {
                //确认上传完毕
                if(flist.length > 0 && this.multipleUploadSuccess(flist)) {
                    this.imageList = flist
                    this.sync()
                }
                if (flist.length > this.limitNum - 1) {
                    this.no9image = false
                }
            },
            multipleUploadSuccess(flist) {
                flist = Array.isArray(flist) ? flist : []
                let flag = true
                flist.forEach(ele => {
                    if(/^blob/.test(ele.url) && !ele.response) {
                        flag = false
                    }
                })
                return flag
            },
            onRemove(f, flist) {
                this.imageList = flist
                if (flist.length < this.limitNum) {
                    this.no9image = true
                }
                this.sync()
            },
            sync() {
                let imageArr = this.imageList.map(image => {
                    return image.response ? image.response.data.entries[0].ID : image.ID
                })
                let data = this.isString ? imageArr.join(',') : imageArr
                //返回选取的字符串或者数组
                this.$emit('input', data)
                //触发表单验证
                this.dispatch('ElFormItem', 'el.form.change', [data])
            },
            //初始化上传组件的文件列表
            initList(value) {
                if (value) {
                    this.isString = false
                    if (value && value.length > 0) {
                        let arr = value
                        if (_.isString(value)) {
                            this.isString = true
                            arr = this.value.split(',')
                        }
                        this.imageList = arr.map(id => {
                            return {
                                url: `${config.servers.agms}/sys/download/${id}`,
                                // url: `${this.config.baseURL}/sys/download/${id}`,
                                ID: id
                            }
                        })
                        //超过9张-关闭上传
                        if(arr.length > this.limitNum - 1) {
                            this.no9image = false
                        }
                    }
                }else if(!value && this.isRemove) {
                    this.imageList = [{ url: require('image/default_picture.png'), ID: 'default_picture' }]
                }
            },

            // 上传前 用于判断类型
            beforeUpload(file) {
                const isImage = /^image\//.test(file.type)

                if (!isImage) {
                    this.$message.error('只能上传图片!')
                }

                return isImage
            }
        },
        mounted() {
            this.isString = true
            this.initList(this.value)
        }
    }
</script>
