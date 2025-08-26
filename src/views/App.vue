<style lang="stylus">
@import '../theme/default/index.css'
@import '../theme/default/menu.css'
@import '~style/fpi.styl'
@import '~style/app.styl'
// @import '~style/perfect-scrollbar.css'
.el-icon-caret-bottom
    position absolute
    top 26%
    transition transform 0.25s linear 0s
.login
    position relative
    top 1px
    left 14px
//全局添加表格斑马纹
.el-table__body tbody .el-table__row:nth-child(even)
    background #fafafa
</style>

<style lang="stylus">
   #root-view
       // background url('~/images/theme/app_background.svg') no-repeat
       // background-size  cover
       .el-menu--horizontal
           .el-menu.el-menu--popup.el-menu--popup-bottom-start
               box-shadow 0 2px 4px 0 rgba(0, 0, 0, 0.12), 0 0 6px 0 rgba(0, 0, 0, 0.04)
               border 1px solid #D3DCE6
       .el-menu--horizontal .has-group.el-submenu.el-resetuiroot-submenu
           .el-menu
               display inline-block
               .el-reset-menu-inner
                   display flex
       #root-header
           .is-opened
               .el-icon-caret-bottom
                   transform rotate(180deg)
           header.flex
               align-items center
               box-shadow: inset 0px -1px 0px #FFFFFF33;
               .img_logo
                   width 22px
                   height 22px
               .img_sysname
                   height 15px
               .up-right
                   align-items center
                   .img_message
                       width 15px
                       height 15px
                       margin-right 5px
               .el-menu-item
                   height 28px
                   line-height 28px
                   font-size 14px
                   color #fff!important
                   &.is-active
                       color #303133!important
                       background #FFFFFF
                       border-radius 3px
               .el-submenu
                   .el-submenu__title
                       color #fff!important
                       opacity 1
                       i
                           color #fff
                   &.is-active
                       color #303133!important
                       background #FFFFFF
                       border-radius 3px
                       .el-submenu__title
                           border-bottom 0px
                           color #303133!important
                           i
                               color #303133


       #root-main
           height calc(100% - 40px)
           box-sizing border-box
           padding 0 16px
           background #ebeef5
           // background url('~/images/newSystem/bg.svg') no-repeat
           background-size  cover
           background-image url('../images/newSystem/bg.svg')
           background-repeat no-repeat
           background-position 0px -208px
           // background-size 100% 480px

#select-tree
   .tree
   .el-tree-node__expand-icon
       &.expanded
           transform rotate(0deg)
           &.el-icon-caret-right
               &:before
                   content " "
                   font-size 18px
   .el-icon-caret-right
       &:before
           content " "
           font-size 18px
</style>

<template lang="pug">
    #root-view
        #root-header(v-if="!session$.hideMenus" :class="{absolute: /^\\/map/.test($route.path)}")
            header.flex.fz-18
                router-link.logo.flex(to="/")
                    img.img_logo.mgr-8(:src="require(`image/newSystem/logo_new.svg`)")
                    img.img_sysname.mgr-8(:src="require(`image/newSystem/name.svg`)")
                    <!--img.mgr-8(:src="require(`image/logoText.png`)")-->
                i-menu(:route="$route" :menus="menus" :menuHeight="28")
                .up-right
                    img.img_message(:src="require(`image/newSystem/message.svg`)")
                    el-dropdown.login(@command='userAction')
                        img.avatar(src="~image/avatar.png")
                        el-dropdown-menu(slot='dropdown')
                            el-dropdown-item(command='logout') 登出
        router-view#root-main
</template>
<script>
import IMenu from 'comp/IMenu'
import Content from './Content'
import Vue from 'vue'
import fackClickOutSide from 'script/utils/fackClickOutSide'
import { $get } from '../api'

export default {
    name: 'Root',

    components: { IMenu, Content },
    mixins: [fackClickOutSide],

    computed: {
        menus() {
            return this.session$.menus
        },
    },
    mounted() {
        const containerHeight = document.documentElement.clientHeight - 118
        console.log(containerHeight)
        Vue.prototype._formContainerHeight = containerHeight
        if (window.self != window.top) {
            this.session$.hideMenus = true
        }
    },
    methods: {
        switchApp(path) {
            this.$router.push(path)
        },
        userAction(key) {
            switch (key) {
                case 'logout':
                    this.$get('/user/logout', {}, 'scus').then(resp => {
                        localStorage.removeItem('token')
                        // location.href = this.globalConfig.bspURL
                        location.href = this.globalConfig.logoutURL
                        // location.href = this.globalConfig.domain + '/cas/logout?service=/' + this.globalConfig.projectName
                    })
                    break
                default:
                    break
            }
        },
    },
    // 组件销毁清除缓存
    beforeDestroy() {
        console.log(555555)
        window.localStorage.removeItem('basin')
        window.localStorage.removeItem('area')
    },
}
</script>
