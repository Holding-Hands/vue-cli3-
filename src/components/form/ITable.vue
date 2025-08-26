<template lang="pug">
    el-table.i-table(ref="table" size="mini" :data="items" border @sort-change="onSort" :height="300" :max-height="300" :render-header='renderHeader' :row-class-name='tableRowClassName' @select="onSelect" @select-all="onSelectAll" @selection-change="selectionChange" v-bind='options' )
        template(v-for="col in cols")
            template(v-if="col.slot")
                slot(:name="col.prop")
            template(v-else-if="col.subColumns")
                el-table-column(v-bind="col" :key="col.prop" :align='align')
                    template(v-for="subCol in col.subColumns")
                        template(v-if="subCol.slot")
                            slot(:name="subCol.prop")
                        el-table-column(v-else v-bind="subCol" :align='align')
            el-table-column(v-else v-bind="col" :key="col.prop" :align='align')
</template>
<script>
const ITable = {
    name: 'i-table',

    props: {
        cols: Array,
        items: Array,
        onSort: Function,
        align: {
            type: String,
            default: ''
        },
        height: String,
        options: Object,
        renderHeader: Function,
        tableRowClassName: Function,
        selectionChange: {
            type: Function,
            default: () => {}
        },
        onSelectAll: {
            type: Function,
            default: () => {}
        },
        onSelect: {
            type: Function,
            default: () => {}
        }
    },

    methods: {
        // TODO: 查找剩余参数的语法解决方式
        trueRefEvent () {
            const [eventName, row, selected] = arguments
            this.$refs.table[eventName](row, selected)
        }
    }
}
export default ITable
</script>
