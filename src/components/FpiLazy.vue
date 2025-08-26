/**
  * 延时加载组件
  * time ： [Strring | Number]
 */
<template lang="pug">
  div
    slot(v-if="initSuccess")
</template>

<script>
export default {
    name: "FpiLazy",
    props: {
        time: {
            required: false,
            default: 0
        }
    },
    data () {
        return {
            initSuccess: false
        }
    },
    created () {
        this.initSlot()
    },

    methods: {
        initSlot () {
            const vm = this
            setTimeout(function () {
                vm.initSuccess = true
            }, (Number(vm.time || 0)))
        }
    }
}
</script>
