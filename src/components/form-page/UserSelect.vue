<style lang="stylus" scoped>
.user-select
    .container
        width 100%
        border 1px solid rgb(191, 203, 217)
        min-height 100px
        max-height 200px
        border-radius 4px
        overflow-y scroll
        flex-wrap wrap
        align-items flex-start
        justify-content flex-start
        .user
            height 24px
            border-radius 4px
            background-color rgba(32,160,255,0.10)
            border 1px solid rgba(32,160,255,0.20)
            color #20A0FF
            line-height 1
            vertical-align center
            margin 0 0 4px 4px
            font-size 14px
            i
                font-size 7px
                cursor pointer
    >>>.el-dialog__wrapper
            .el-dialog
                .el-dialog__body
                    padding 0 20px !important
.w-200
    width 200px!important
.txt-right
    line-height 100%
.sp
    padding-bottom 4px
</style>

<template lang="pug">
    div.user-select
        .container.flex.pd-4
            div.user.flex.pdh-8(v-for="v, index in uids" :key="v.uid")
                span.mgr-12 {{v.name || '--'}}
                i.el-icon-close(@click="() => deleteUser(v.uid, index)")
        el-button(type="primary" size="mini" @click="selectOpen = true") 选择人员
        el-dialog(:visible.sync="selectOpen" title="请选择" :before-close="beforeClose")
            .dialog-container
                .flex.sp
                    el-input.w-200(v-model="query.queryStr" suffix-icon="el-icon-search" size="mini" icon="search" @click="fetch" placeholder="请输入人员名称")
                    span 已选择{{uids.length || '--'}}人
                i-table(
                    ref="iTable"
                    :data="list.items"
                    :cols="list.cols"
                    :items="list.items"
                    :onSort='onSort'
                    align='center'
                    :needPagination="true"
                    :selectionChange="handleChange"
                    :onSelectAll="handleHeadClick"
                    :onSelect="handleRowClick"
                    :options="otherOptions"
                )
                    el-table-column(type="selection" width="70" slot="selection" align="center")
                el-pagination.txt-right(
                    mini
                    :current-page="currentPage"
                    :page-size="list.queries.limit"
                    :page-sizes="[10, 50, 100, 200]"
                    @current-change="onPaging"
                    @size-change="handleSizeChange"
                    layout="total, prev, pager, next"
                    :total="list.total"
                )
            div(slot="footer")
                el-button(@click="() => sync(false)" size="mini" ) 取消
                el-button(type="primary" @click="() => sync(true)" size="mini" ) 确定
</template>

<script>
import { getSystemUser } from 'script/api'
import emitter from 'element-ui/src/mixins/emitter.js'
import { list } from 'mixin'
import { Message } from 'element-ui'
export default {
    name: 'UserSelect',

    mixins: [emitter, list],

    props: {
        value: [Array, String],
        userChange: {
            type: Function,
            default: () => {}
        },
        single: {
            type: Boolean,
            default: false
        }
    },

    data () {
        return {
            selectOpen: false,
            uids: [],
            otherOptions: {
                'max-height': 300,
                height: 300
            }
        }
    },

    watch: {
        selectOpen (val) {
            if (val) {
                this.changeRowSelect(this.list.items)
            }
        },
        currentPage () {

        },
        'list.items' (data) {
            if (!this.$refs.iTable) return false
            this.changeRowSelect(data)
        },

        value () {
            this.dealWithValue()
        }
    },

    mounted () {
        this.dealWithValue()
    },

    methods: {
        beforeClose (done) {
            this.sync(false)
            done()
        },
        sync (bool) {
            const uids = this.uids.map(user => user.uid)

            if (bool) {
                if (this.originDataType === 'string') {
                    this.$emit('input', uids.join())
                } else if (this.originDataType === 'array') {
                    this.$emit('input', uids)
                }

                this.$emit('userChange', this.uids)

                this.originUids = this.uids.slice()
            } else {
                this.uids = this.originUids.slice()
            }
            this.selectOpen = false
            this.dispatch('ElFormItem', 'el.form.change', [uids])
        },
        deleteUser (uid, index) {
            this.uids.splice(index, 1)
            this.sync(true)
        },
        handleRowClick (selection, row) {
            const index = this.uids.findIndex(({ uid: val }) => val === row.uid)
            const isSelected = index !== -1
            if (isSelected) {
                this.uids.splice(index, 1)
            } else {
                // 只能单选的情况
                if (this.single) {
                    const lastChecked = this.uids.pop()
                    this.uids = [row]
                    this.$refs.iTable.trueRefEvent('clearSelection')
                } else {
                    this.uids = this.uids.concat([row])
                }
            }
            this.$refs.iTable.trueRefEvent('toggleRowSelection', row, !isSelected)
        },
        handleHeadClick (column) {
            if (column.length > 0) {
                if (this.single) {
                    Message.warning({ message: '抱歉，当前业务仅支持单选' })
                    this.$refs.iTable.trueRefEvent('clearSelection')
                    return false
                }
                column.forEach((row) => {
                    const user = this.uids.find(ele => row.uid === ele.uid)
                    if (!user) this.uids = [...this.uids, row]
                })
            } else {
                this.list.items.forEach(({ uid, name }) => {
                    const index = this.uids.findIndex(ele => uid === ele.uid)
                    if (index !== -1) this.uids.splice(index, 1)
                })
            }
        },
        handleChange (rows) {

        },

        changeRowSelect (data) {
            this.$nextTick(() => {
                data.forEach(row => {
                    const isSelected = this.uids.findIndex(ele => ele.uid === row.uid) !== -1
                    this.$refs.iTable.trueRefEvent('toggleRowSelection', row, isSelected)
                })
            })
        },

        dealWithValue () {
            this.originUids = []
            if (typeof this.value === 'string') {
                this.originDataType = 'string'
                this.uids = this.value.split(',').map(uid => { return { uid } }).filter(ele => ele.uid !== '')
                if (this.value.length === 0) return false
            } else if (Array.isArray(this.value)) {
                this.originDataType = 'array'
                this.uids = this.value.map(uid => { return { uid } }).filter(ele => ele.uid !== '')
                if (this.value.length === 0) return false
            } else if (!this.value) {
                this.originDataType = 'string'
                return false
            }
            const queryPromise = []
            this.uids.forEach(user => queryPromise.push(this.$get(`user/getUsersById?userId=${user.uid}`, {}, 'scus')))
            Promise.all(queryPromise).then(res => {
                this.uids = res.map(r => {
                    return {
                        ...r,
                        name: r.name || '--',
                        uid: r.userIdStr
                    }
                })
                this.originUids = this.uids.slice()
            })
        }
    },

    list: {
        api: 'user',
        columns: [{
            prop: 'selection',
            slot: true
        }, {
            prop: 'name',
            label: '联系人',
            filter: true
        }, {
            prop: 'orgName',
            label: '组织机构',
            filter: true
        }
        ]
    }

}
</script>
