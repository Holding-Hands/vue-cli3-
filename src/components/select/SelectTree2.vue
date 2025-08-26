<template>
  <div class="select-tree">
    <div
      v-show="isShowSelect"
      class="mask"
      @click="isShowSelect = !isShowSelect"
    />
    <el-form
      ref="selectTree"
      :model="form"
      label-width="0px"
    >
      <el-form-item
        label=""
        prop="selectId"
        :rules="rules"
        style="margin-right: 0px"
      >
        <el-popover
          v-model="isShowSelect"
          placement="bottom-start"
          :width="width"
          :height="height"
          trigger="manual"
          @hide="popoverHide"
        >
          <el-scrollbar
            class="dynamic-page fpi-scroll"
            style="height:100%;"
          >
            <el-input
              v-model="searchValue"
              placeholder="请输入关键词搜索"
            />
            <el-tree
              ref="tree"
              class="common-tree"
              :style="style"
              :data="data"
              :props="defaultProps"
              :show-checkbox="multiple"
              :node-key="nodeKey"
              :default-expanded-keys="defaultExpandedKeys"
              :current-node-key="checkedKeys[0]"
              :check-strictly="checkStrictly"
              :expand-on-click-node="false"
              :check-on-click-node="multiple"
              :filter-node-method="filterNode"
              @node-click="handleNodeClick"
              @check-change="handleCheckChange"
            />
          </el-scrollbar>
          <el-select
            slot="reference"
            ref="select"
            v-model="selectedData"
            :style="selectStyle"
            :size="size"
            :multiple="multiple"
            :clearable="clearable"
            :collapse-tags="collapseTags"
            class="tree-select"
            @click.native="isShowSelect = !isShowSelect"
            @remove-tag="removeSelectedNodes"
            @clear="remove"
            @change="changeSelectedNodes"
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-popover>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
export default {
    name: 'SelectTree2',
    props: {
        isRequired: {
            type: Boolean,
            default () {
                return false
            }
        },
        // 树结构数据
        data: {
            type: Array,
            default () {
                return []
            }
        },
        defaultProps: {
            type: Object,
            default () {
                return {}
            }
        },
        // 配置是否可多选
        multiple: {
            type: Boolean,
            default () {
                return false
            }
        },
        // 配置是否可清空选择
        clearable: {
            type: Boolean,
            default () {
                return true
            }
        },
        // 配置多选时是否将选中值按文字的形式展示
        collapseTags: {
            type: Boolean,
            default () {
                return false
            }
        },
        nodeKey: {
            type: String,
            default () {
                return 'id'
            }
        },
        // 显示复选框情况下，是否严格遵循父子不互相关联
        checkStrictly: {
            type: Boolean,
            default () {
                return false
            }
        },
        // 默认选中的节点key数组
        checkedKeys: {
            type: Array,
            default () {
                return []
            }
        },
        size: {
            type: String,
            default () {
                return ' mini'
            }
        },
        width: {
            type: Number,
            default () {
                return 250
            }
        },
        height: {
            type: Number,
            default () {
                return 320
            }
        },
        selectId: {
            type: String,
            default () {
                return ''
            }
        },
        // 是否默认展开
        isAllExpanded: {
            type: Boolean,
            default () {
                return false
            }
        }
    },
    data () {
        return {
            isShowSelect: false, // 是否显示树状选择器
            options: [],
            selectedData: [], // 选中的节点
            style: 'width:' + 320 + 'px;' + 'height:' + this.height + 'px;',
            selectStyle: 'width:' + (this.width) + 'px; height: 28px; font-size: 12px',
            checkedIds: [],
            checkedData: [],
            isFirst: false,
            // 树结构数据搜索关键词
            searchValue: '',
            defaultExpandedKeys: []
        }
    },
    computed: {
        rules: function () {
            const isRequired = this.isRequired
            if (isRequired) {
                return [
                    {
                        validator: (rule, value, callback, source, options) => {
                            console.log(value)
                            if (!value) {
                                callback(new Error('请选择上级网格'))
                            } else {
                                callback()
                            }
                        },
                        trigger: "blur"
                    }
                ]
            } else {
                return []
            }
        },
        form: function () {
            return {
                selectId: this.selectedData
            }
        }
    },
    watch: {
        searchValue (val) {
            this.$refs.tree.filter(val)
        },
        isShowSelect (val) {
            // 隐藏select自带的下拉框
            this.$refs.select.blur()
        },
        checkedKeys (val) {
            this.removeSelectedNode()
            if (!val || val == '' || val.length == 0) {
                this.selectedData = ''
                this.checkedIds = []
                this.checkedData = []
                this.options = []
            }
            const newVal = []
            val.forEach(element => {
                newVal.push(Number(element))
            })
            this.checkedIds = newVal
            this.initCheckedData()
        }
    },
    mounted () {
        this.initCheckedData()
    },
    methods: {
        /**
         * 树结构筛选
         */
        filterNode (value, data) {
            if (!value) return true
            return data.label.indexOf(value) !== -1
        },
        // 字符数组全部转为number
        dealStringToNumber (arr) {
            arr.map(Number)
            return arr
        },
        /**
         * 选中某一个节点
         * @param node
         * @returns {boolean}
         */
        setSelectOption (node) {
            const tmpMap = {}
            try {
                tmpMap.value = node.key
                tmpMap.label = node.label
                this.options = []
                this.options.push(tmpMap)
                this.selectedData = node.key
            } catch (e) {
                this.isFirst = true
                return true
            }
        },
        // 单选，选中传进来的节点
        checkSelectedNode (checkedKeys) {
            const item = checkedKeys[0]
            const res = this.$refs.tree.getCurrentNode()
            // this.$refs.tree.setCurrentKey(item)
            const node = this.$refs.tree.getNode(item)
            this.setSelectOption(node)
        },
        // 多选，勾选上传进来的节点
        checkSelectedNodes (checkedKeys) {
            this.$refs.tree.setCheckedKeys(checkedKeys)
        },
        // 单选，清空选中
        clearSelectedNode () {
            this.selectedData = ''
            this.$refs.tree.setCurrentKey(null)
            this.defaultExpandedKeys = []
            this.defaultExpandedKeys = this.data.length > 0 ? [this.data[0].id] : []
        },
        // 多选，清空所有勾选
        clearSelectedNodes () {
            const checkedKeys = this.$refs.tree.getCheckedKeys() // 所有被选中的节点的 key 所组成的数组数据
            for (let i = 0; i < checkedKeys.length; i++) {
                this.$refs.tree.setChecked(checkedKeys[i], false)
            }
        },
        initCheckedData () {
            if (this.multiple) {
                // 多选
                if (this.checkedKeys.length > 0) {
                    this.checkSelectedNodes(this.checkedKeys)
                } else {
                    this.clearSelectedNodes()
                }
            } else {
                // 单选
                if (this.checkedKeys.length > 0) {
                    this.checkSelectedNode(this.checkedKeys)
                    this.selectedData = this.checkedKeys[0]
                    this.defaultExpandedKeys = this.checkedKeys
                }
                // else {
                //     this.clearSelectedNode()
                // }
            }
        },
        popoverHide () {
            try {
                const ids = this.$refs.tree.getCurrentKey()
                const checkData = this.$refs.tree.getCurrentNode()
                if (this.multiple) {
                    this.checkedIds = this.$refs.tree.getCheckedKeys() // 所有被选中的节点的 key 所组成的数组数据
                    this.checkedData = this.$refs.tree.getCheckedNodes() // 所有被选中的节点所组成的数组数据
                } else {
                    this.checkedIds = ids == null ? this.checkedIds.length > 0 ? this.checkedIds : '' : ids
                    this.checkedData = checkData == null ? this.checkedData : checkData
                }
                const emitIds = (Array.isArray(this.checkedIds) && this.checkedIds.length > 0) ? this.checkedIds[0] : this.checkedIds
                this.$emit('popoverHide', this.selectId, emitIds, this.checkedData)
            } catch (e) {
                return true
            }
        },
        // 单选，节点被点击时的回调,返回被点击的节点数据
        handleNodeClick (data, node) {
            if (!this.multiple) {
                this.setSelectOption(node)
                try {
                    this.isShowSelect = !this.isShowSelect
                    this.$emit('change', this.selectedData ? this.selectedData : [])
                } catch (e) {
                    return true
                }
            }
        },
        // 多选，节点勾选状态发生变化时的回调
        handleCheckChange () {
            var checkedKeys = this.$refs.tree.getCheckedKeys() // 所有被选中的节点的 key 所组成的数组数据
            this.options = checkedKeys.map((item) => {
                var node = this.$refs.tree.getNode(item) // 所有被选中的节点对应的node
                const tmpMap = {}
                tmpMap.value = node.key
                tmpMap.label = node.label
                return tmpMap
            })
            this.selectedData = this.options.map((item) => {
                return item.value
            })
            this.$emit('change', this.selectedData)
        },
        // 多选,删除任一select选项的回调
        removeSelectedNodes (val) {
            this.$refs.tree.setChecked(val, false)
            var node = this.$refs.tree.getNode(val)
            if (!this.checkStrictly && node.childNodes.length > 0) {
                this.treeToList(node).map(item => {
                    if (item.childNodes.length <= 0) {
                        this.$refs.tree.setChecked(item, false)
                    }
                })
                this.handleCheckChange()
            }
            this.$emit('change', this.selectedData)
        },
        treeToList (tree) {
            var queen = []
            var out = []
            queen = queen.concat(tree)
            while (queen.length) {
                var first = queen.shift()
                if (first.childNodes) {
                    queen = queen.concat(first.childNodes)
                }
                out.push(first)
            }
            return out
        },
        // 单选,清空select输入框的回调
        removeSelectedNode () {
            this.clearSelectedNode()
            this.$emit('change', this.selectedData)
            // sthis.popoverHide()
        },
        remove () {
            this.checkedIds = []
            this.checkedData = ''
            this.$emit('popoverHide', this.selectId, '', this.checkedData)
            // this.popoverHide()
        },
        // 选中的select选项改变的回调
        changeSelectedNodes (selectedData) {
            // 多选,清空select输入框时，清除树勾选
            if (this.multiple && selectedData.length <= 0) {
                this.clearSelectedNodes()
            }
            this.$emit('change', this.selectedData)
        }
    }
}
</script>

<style scoped>
    .mask {
        width: 100%;
        height: 100%;
        position: fixed;
        top: 0;
        left: 0;
        opacity: 0;
        z-index: 11;
    }

    .common-tree {
        overflow: auto;
    }

    .select-tree {
        z-index: 111;
        font-size: 12px !important;
        margin-top: -10px;
        margin-left: -4px;
    }
    .select-tree >>>.el-form >>>.el-form-item {
        margin: 0 !important
    }
    .select-tree >>>.el-input >>>.el-input__inner {
         font-size: 12px !important
    }
    .select-tree > .el-tree >>>.el-tree-node__label {
        font-size: 14px !important;
    }
    .dynamic-page >>>.el-scrollbar__bar.is-horizontal {
        width: 0 !important;
    }

</style>
