<style lang="stylus" scoped>
    .i-menu
        &.height48 >>>
        .el-submenu__title
            height 48px
            line-height 48px
        &.height40 >>>
        .el-submenu__title
            height 40px
            line-height 40px
        &.height32 >>>
        .el-submenu__title
            height 32px
            line-height 32px
        & >>>
            .el-menu,.el-menu--horizontal
                background-color transparent
                .el-menu-item:not(.is-disabled):focus
                    background-color transparent
                & > .el-menu-item
                        height 32px
                        line-height 32px
                        color #ffffff
                        &.is-active
                            opacity 1
                            color #000000
                            background-color transparent
                        &:hover
                            opacity 1
                            color #000000
                            background-color transparent
                & > .el-submenu
                    .el-submenu__title
                        color #ffffff
                        font-size 14px
                        &:hover
                            color #ffffff
                            background-color transparent
                    &.is-active
                        & .el-submenu__title
                            color #fff
                            opacity 1
                    &:hover
                        .el-submenu__title
                            color #fff
                            opacity 1

</style>

<style lang="stylus">
    .i-menu-popup
        color red
        .el-menu
            display block
            padding 16px 12px
        .el-menu-item
            height 48px
            line-height 48px
            font-size 14px
            font-weight 300
            color #000015 !important
            &.is-active
                border-bottom none !important
                color #409EFF !important
                background-color #F2F6FC !important
            &:hover
                color #303133 !important
                background-color #F2F6FC !important

        .el-menu-item-group__title
                color #C0C4CC
                font-size 14px
            // padding-left 10px !important
            /*.el-menu-item-group*/
            /*    display inline-block*/
            /*    &:not(:last-child)*/
            /*        margin-right 24px*/
        .el-menu--horizontal
            border-bottom  none !important
            .el-menu-item
                height 28px
                line-height 28px
        .el-submenu__title
            height: 28px !important
            line-height 28px !important
            font-size 14px
</style>
<style>
    /*.el-menu--horizontal > .el-submenu.is-active .el-submenu__title {*/
    /*    border-bottom: 2px solid #ffffff !important;*/
    /*    color: #ffffff*/
    /*}*/
    /*!* 菜单箭头样式 *!*/
    /*.el-menu--horizontal > .el-submenu .el-submenu__icon-arrow {*/
    /*    position: static;*/
    /*    vertical-align: middle;*/
    /*    margin-left: 8px;*/
    /*    margin-top: -3px;*/
    /*    color: #fff !important;*/
    /*}*/
    /*!* 定义二级导航的背景色 *!*/
    /*#root-view .el-menu--horizontal .el-menu.el-menu--popup.el-menu--popup-bottom-start {*/
    /*    -webkit-box-shadow: 0 2px 4px 0 rgba(0,0,0,0.12), 0 0 6px 0 rgba(0,0,0,0.04);*/
    /*    box-shadow: 0 2px 4px 0 rgba(0,0,0,0.12), 0 0 6px 0 rgba(0,0,0,0.04);*/
    /*    border: none !important;*/
    /*    background-image: linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.05) 100%) !important*/
    /*}*/
    /*!* 修改一级标题显示的hover样式 *!*/
    /*.el-menu--horizontal > .el-submenu .el-submenu__title:hover {*/
    /*    background: transparent;*/
    /*}*/
    /*!* 二级菜单的item样式 *!*/
    /*.el-menu--horizontal .el-menu .el-menu-item, .el-menu--horizontal .el-menu .el-submenu__title {*/
    /*    !* background-image: linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.05) 100%) !important ; *!*/
    /*    !*background: transparent !important;*!*/
    /*    float: none;*/
    /*    color: #000 !important;*/
    /*    padding: 0 10px;*/
    /*    font-size: 14px;*/
    /*}*/
</style>
<template lang="pug">

    .i-menu(:class="`height${menuHeight}`")
        el-menu(:default-active="route.path" mode="horizontal" :router="true" id="el-demo-menu"
        text-color="#FFFFFF95"
        active-text-color="#FFFFFF")
            template(v-for="menu in menus" v-if="!menu.hidden")
                el-submenu(popper-class="i-menu-popup" v-if="menu.hideSubs!==true && menu.subs" :index="context + menu.key" :class="{'has-group': menu.hasGroup === true}" )
                    template(slot="title")
                        | {{menu.label}}
                    template(v-for="sub in menu.subs")
                        template(v-if="!sub.hidden")
                            el-menu-item-group(v-if="sub.subs")
                                template(slot="title" :style="{'color': currentRoute.label == sub.label ? 'red !important' : '#00000'}") {{sub.label}}
                                el-menu-item(v-for="s in sub.subs" :index="context + menu.key + '/' + sub.key + '/' + s.key" :key="menu.key + '-' + sub.key + '-' + s.key" v-if="s.hidden != true") {{s.label}}
                            el-menu-item(v-else :index="context + menu.key + '/' + sub.key") {{sub.label}}
                el-menu-item(v-else :index="context + menu.key")
                    template(slot="title")
                        | {{menu.label}}
</template>

<script>
export default {
    name: "IMenu",

    props: {
        route: Object,
        menus: Array,
        menuHeight: {
            default: 32,
            type: Number
        }
    },
    data () {
        return {
            currentRoute: {
                label: ''
            }
        }  
    },
    computed: {
        context () {
            return "/"
        }
    },

    watch: {
        $route: {
            handler: function(val, oldVal){
                this.currentRoute = {
                    label: val.meta.label
                }
            },
            // 深度观察监听
            deep: true
        }
    }
}
</script>
