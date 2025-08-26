/** 组件说明 ： 所属---公共组件 左侧树形结构数据（tabs切换） tabs 顶部tab **/
<template lang="pug">
    .container
        .tree-button-con( v-if="newTabs.length > 1&&isShowTab")
            span(v-for='(item, index) in newTabs' :key="index" :class="currentIndex === index ? 'current-type' : ''" @click.stop="clickTreeType(item, index)") {{item.value}}
        fpi-tree(
        :data="currentData"
        :search-show="true"
        :right-click="false"
        :filter-node-method="filterNode"
        :default-expand-all="false"
        node-key="id"
        ref="tree"
        :props="props"
        :default-expanded-keys="defaultExpandedKeys"
        @current-change="treeSelected"
        )
</template>

<script type="text/ecmascript-6">
import { getRegionData, getWateredData } from 'script/api'
import { findParentNode } from "script/utils/utils"
import { getStorageMenuConfig } from "../../scripts/utils/utils"

export default {
    name: "AdministrativeBasin",
    props: {
        // tabs: {
        //     type: Array,
        //     default: () => {
        //         return [
        //             {
        //                 label: 'area',
        //                 value: '区域',
        //                 show: true,
        //                 api: getRegionData
        //             },
        //             {
        //                 label: 'basin',
        //                 value: '流域',
        //                 show: true,
        //                 api: getWateredData
        //             },
        //         ]
        //     }
        // },
        isReGetData: {
            type: Boolean,
            default: false
        },
        // 树结构的默认的请求的微服务地址
        rootServer: {
            type: String,
            default: () => {
                return 'bims'
            }
        },
        props: {
            type: Object,
            default: () => {
                return {
                    label: 'label',
                    children: 'children'
                }
            }
        },
        // 是否显示根节点
        isShowRoot: {
            type: Boolean,
            default: true
        },
        // 是否显示tab切换
        isShowTab: {
            type: Boolean,
            default: true
        }
    },
    computed: {
        newTabs() {
            return this.tabs.filter((item) => item.show === true)
        }
    },
    data () {
        return {
            filterTreeText: '', // 树结构关键词
            defaultExpandedKeys: [], // 默认展开的节点
            currentData: [], // 当前树形数据
            treeData: {
                area: [],
                basin: []
            },
            tabs: [],
            current: null, // 当前的的数据类型
            currentNode: null, // 当前树形节点
            currentIndex: 0,
            flag: false
        }
    },
    watch: {
        isReGetData: {
            handler (val) {
                this.flag = val
                if (val) {
                    this.treeData = {}
                    this.init()
                }
            },
            deep: true
        }
    },
    created () {
        this.getStorageTabs()
    },
    methods: {
        /**
          * 获取选框
          */
        async getStorageTabs () {
            const currTab = await getStorageMenuConfig()
            this.tabs = currTab.filter(item => item.show)
            this.tabs.length && (this.current = this.tabs[0],  this.init())
        },
        /**
          * 筛选树树结构
          * @param value {any}
          * @param data {Array}
          * @returns {boolean}
          */
        filterNode (value, data) {
            if (!value) return true
            if (data.label) {
                return data.label.indexOf(value) !== -1
            } else {
                return data.label.indexOf(value) !== -1
            }
        },
        /**
          * 树结构选择（点击事件）
          */
        treeSelected (data) {
            this.currentNode = data
            this.$emit('clickType', this.current, this.currentNode)
            return false
        },
        /**
          * 点击tab
          */
        clickTreeType (item, index) {
            this.$refs.tree.clearInput()
            this.current = item
            this.currentIndex = index
            if (this.treeData[item.label].length === 0) {
                this.getTreeData(item)
            } else {
                this.currentData = this.treeData[item.label]
            }
            this.defaultExpandedKeys = []
            if (this.currentData.length) {
                this.treeSelected(this.currentData[0])
                this.defaultExpandedKeys.push(this.currentData[0].id)
            }
            this.$emit('clickTab', item.label)
        },
        /**
          * 加载树形数据
          * @param items
          * @returns {Promise<Array>}
          */
        async getTreeData (item = this.tabs[0]) {
            const promise = []
            for (let i = 0; i < this.tabs.length; i++) {
                const rootUrl = this.tabs[i].rootUrl ? this.tabs[i].rootUrl : this.rootServer
                let res = null
                let tempData = null
                let params = {}
                if (this.tabs[i].label == 'area') {
                    params = { code: this.globalConfig.ENV.sysConfig.regionCode }
                } else if (this.tabs[i].label == 'basin') {
                    params = { codes: this.globalConfig.ENV.sysConfig.basinCode }
                }
                try {
                    const currentData = window.localStorage.getItem(this.tabs[i].label)
                    if (currentData) {
                        tempData = JSON.parse(currentData)
                    }
                } catch (e) {
                    tempData = null
                }
                if (!tempData) {
                    res = await this.$get(this.tabs[i].api, params, rootUrl)
                    window.localStorage.setItem(this.tabs[i].label, JSON.stringify(res))
                } else {
                    res = tempData
                }
                promise.push(res)
            }
            return promise
        },
        /**
          * @description: 初始化对象的数据的格式
          * @param {type}
          * @return:
          */
        init () {
            const sysConfig = this.globalConfig.ENV.sysConfig
            if (!sysConfig.regionCode && !sysConfig.basinCode) {
                return false
            }
            const data = JSON.parse(JSON.stringify(this.tabs))
            const resData = {}
            const tempObj = {}
            data.forEach((item, index) => {
                tempObj[item.label] = []
            })
            this.treeData = tempObj
            this.getTreeData().then((res) => {
                const keys = Object.keys(this.treeData)
                keys.forEach((key, i) => {
                    if (Array.isArray(res[i])) {
                        if (key != 'organizations') {
                            if (key == 'area') {
                                resData[key] = this.dealAreaData(res[i])
                            } else if (key == 'basin') {
                                resData[key] = this.dealBasinData(res[i])
                            } else {
                                resData[key] = this.dealGridData(res[i])
                            }
                        } else {
                            resData[key] = this.dealOrgData(res[i])
                        }
                    } else {
                        resData[key] = res[i].entries
                    }
                })

                this.treeData = resData
                this.currentData = this.treeData[this.tabs[0].label]
                this.treeSelected(this.currentData[0])
                this.defaultExpandedKeys.push(this.currentData[0].id)
                this.$emit("emitTreeData", this.treeData)
            })
        },
        /**
          * 处理组织用户树的数据
          * @param arr
          */
        dealOrgData (arr) {
            const tempData = JSON.parse(JSON.stringify(arr))
            const result = []
            tempData.forEach((item, index) => {
                result.push({ name: item.name || item.orgName, ...item })
            })
            return result
        },
        /**
          * 处理区划的树（包装顶层结构（行政区划））
          * @param arr
          * @return {*}
          */
        dealAreaData (arr) {
            if (this.isShowRoot) {
                return [{
                    children: arr,
                    id: -1,
                    code: '',
                    label: '行政区划',
                    parentId: ''
                }]
            } else {
                return arr
            }
        },
        /**
          * 处理流域的数据（包装顶层的杭州市）
          * @param arr
          * @return {*}
          */
        dealBasinData (arr) {
            if (this.isShowRoot) {
                return [{
                    children: arr,
                    id: -1,
                    code: '',
                    label: '流域',
                    parentId: ''
                }]
            } else {
                return arr
            }
        },
        /**
          * 网格数据处理
          */
        dealGridData (arr) {
            if (this.isShowRoot) {
                return arr
            } else {
                return arr
            }
        },
        /**
          * 树节点高亮
          * @param key
          */
        setCurretTreeNode (key) {
            this.$refs.tree.setCurrentKey(key)
        },
        /**
         * 外部强制初始化树
         * @param treeKey
         * @param treeType
         */
        async initPropsData(treeKey, treeType) {
            const treeId = typeof treeKey === 'number' ? treeKey : Number(treeKey)
            this.$refs.tree.clearInput()
            const tabItem = this.tabs.find(item => treeType === item.label)
            const tabIndex = this.tabs.findIndex(item => treeType === item.label)
            this.current = tabItem
            this.currentIndex = tabIndex
            if (this.treeData[tabItem.label].length === 0) {
                this.getTreeData(tabItem)
            } else {
                this.currentData = this.treeData[tabItem.label]
            }
            this.defaultExpandedKeys = []
            let currentNode = null
            let parentNode = null
            try {
                const node = findParentNode(this.currentData, treeId, 'id')
                currentNode = node.node
                parentNode = node.parentNode
            }catch (e) {
                currentNode = this.currentData[0]
            }
            this.treeSelected(currentNode)
            this.$nextTick(() => {
                if (currentNode && currentNode.id) {
                    this.defaultExpandedKeys.push(currentNode.id)
                }
                this.setCurretTreeNode(treeId)
            })
        }
    }
}
</script>

<style lang="stylus" scoped>
    .tree-button-con
        display flex
        justify-content center
        padding-bottom 8px
        span
            display block
            width 48px
            height 24px
            line-height 24px
            text-align center
            cursor pointer

        .current-type
            color #ffffff
            background #409EFF
            border-radius 4px
>>>.el-input
    margin-bottom 16px
</style>
