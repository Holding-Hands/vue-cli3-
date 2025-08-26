<template lang="pug">
    .menu-content-proxy
        div(style='display:none') 代理页面,用于iframe子页面向页面通信
</template>

<script>
    import QS from 'query-string'

    //向父级页面传参数
    function sendMessage(data) {
        if(top && top.getMessage && data){
            console.log(data)
            top.getMessage(data)
        }
    }
    var hrefSplit = window.location.href.split('?')

    if(hrefSplit.length > 1){
        let {  path,detailUrl } = QS.parse(hrefSplit[1])

        if(path && path.length>0){
            sendMessage({
                path : path,
                detailUrl : detailUrl
            })
        }
    }

    export default {
        name: 'menu-content-proxy',
        props: {
        },
        data() {
            return {
            }
        },
        watch : {
        },
        methods:{

        },
        created(){

        }
    }
</script>
