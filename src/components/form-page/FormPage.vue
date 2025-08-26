
<template lang="pug">
    el-scrollbar( style="height:100%;" class="fpi-scroll mg0")
        .container
            el-row
                el-col(:span="12")
                    .form-left
                        slot(name="form-left")
                el-col(:span="12")
                    .form-right
                        slot(name="form-right")
            el-row
                el-col(:span="24" class="footer center" )
                    el-button(@click="cancelFun" size="mini") 取消
                    el-button(type="primary" @click="okFun" size="mini") 确定
</template>

<script type="text/ecmascript-6">
export default {
    name: "FormPage",
    props: {
        pageTitle: {
            type: String,
            default: () => {
                return '添加'
            }
        },
        position: {
            type: String,
            default: () => {
                return 'center'
            }
        }  
    },
    methods: {
        /**
             * 退回
             */
        goBack() {
            this.$emit('goBack')
        },
        /**
             * 取消编辑
             */
        cancelFun() {
            this.$emit('cancelFun')
        },
        /**
             * 完成编辑
             */
        okFun() {
            this.$emit('okFun')
        },
        dealClassName() {
            switch (this.position) {
            case 'center' :
                return 'center'
            }
        }
    }
}
</script>

<style lang="stylus" scoped>

.container
    height 100%
    .header
        margin 0 16px 0 16px
        .back-button
            margin-left 32px
            color #303133
            &:hover
                color #303133
   
    .footer
        height 64px
        display flex
        align-items: center
        padding-left 17%
        .center
            justify-content center /* 水平居中 */
        .el-button
            width: 60px;
            height: 28px;
    .form-left
        heigth 100%
    .form-right 
        height 100%
    .el-scrollbar__view
        height 100%
</style>