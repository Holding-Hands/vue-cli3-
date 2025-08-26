<style lang="stylus" scoped>
.menu-content
    height 100%
    .contentIframe
        display block
        height 100%
        iframe
            border 0px
            align-self stretch
            width 100%
    .under-construction
        text-align center
        font-size 2em
        color tomato
        padding-top 100px
.flex-v
    display flex
    flex-direction column
#contentIframe
    display block
    margin: 0!important
    width 100%
</style>
<template lang="pug">
.mg0.menu-content.flex-v(v-show="isShowIframe")
    div.iframeDiv(id="contentIframe" v-show="showPage")
    .under-construction(v-if="!showPage")
</template>
<script>
import { routeUrlList$ } from 'route'

export default {
    name: 'MenuContent',
    props: {
        url: String
    },
    data () {
        return {
            showPage: true,
            isShowIframe: false,
            routeUrlList: routeUrlList$,
            // iframe
            iframe: null
        }
    },
    computed: {
        detailUrl () {
            // 详情页面地址，外部传入的，必须encodeURIComponent
            return this.$route.query.detailUrl
        }
    },
    watch: {
        '$route' (to, from) {
            console.log(to)
            const routeUrl = _.find(this.routeUrlList, function (val) { return val.path == to.path })

            if (to.query.detailUrl && to.query.detailUrl.length > 0){
                this.setIframeUrl(to.query.detailUrl)
            } else {
                this.setIframeUrl(routeUrl.url)
            }
        }
    },
    mounted () {
        console.log('iframe的样式初始化')
        this.setIframeUrl(this.detailUrl && this.detailUrl.length > 0 ? decodeURIComponent(this.detailUrl) : this.url)
        // 接收子页面的参数
        window.getMessage = (data) => {
            console.log(data)
            this.changeMenu(data)
        }
    },
    methods: {
        setIframeUrl (url){
            const iframes = document.getElementsByTagName('iframe')
            if (iframes && iframes.length > 0){
                document.getElementById('contentIframe').removeChild(iframes[0])
            }
            const that = this
            this.showPage = !!(url && url != '')
            if (this.showPage){
                this.isShowIframe = false
                var iframe = document.createElement('iframe')
                iframe.src = url
                iframe.style.height = '100%'
                iframe.style.width = '100%'
                iframe.style.border = '0'
                iframe.id = "otherIframe"
                document.getElementById('contentIframe').appendChild(iframe)
                document.getElementById('contentIframe').style.height = '100%'
                if (iframe.attachEvent){
                    iframe.attachEvent("onload", function (){
                        console.log('页面加载玩成')
                        that.sendMessage({ height: 32 })
                        that.isShowIframe = true
                    })
                } else {
                    iframe.onload = function (){
                        console.log('页面加载玩成')
                        that.sendMessage({ height: 32 })
                        that.isShowIframe = true
                    }
                }
            }
            this.iframe = iframes
        },
        changeMenu (data) {
            if (data && data.path){
                console.log("menu is change by iframe sub page, menu path is :" + data.path)

                const routeUrl = _.find(this.routeUrlList, function (val) { return val.path == data.path })

                if (routeUrl){
                    const detailUrl = data.detailUrl

                    if (detailUrl && detailUrl.length > 0){
                        this.$router.push({
                            path: routeUrl.path,
                            query: {
                                detailUrl: detailUrl
                            }
                        })
                    } else {
                        this.$router.push(routeUrl.path)
                    }
                } else {
                    console.log('there is not a menu with key : ' + data)
                }
            }
        },
        /**
         * 向iframe发送数据
         */
        sendMessage (data) {
            const iframe = document.getElementById('otherIframe') ? document.getElementById('otherIframe') : null
            if (iframe) {
                // iframe.contentWindow.postMessage(data, "*")
            }
        }
    }
}
</script>
