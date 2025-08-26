
<style lang="stylus" rel="stylesheet/stylus">
.treeEditMenu
    position absolute
    z-index 999
    background #FFFFFF
    border 1px solid #BDBDBD
    box-sizing border-box
    width 94px
    height 100px
    border-radius 3px
    padding 1px

    span
        font-family PingFangSC-Regular
        font-size 12px
        color #000015
        line-height 24px
        width 90px
        float left
        padding-left 8px
        cursor pointer
        font-style initial !important
        &:hover
            color #fff
            background #409EFF

        &.disable
            color #c0c4cc
            cursor not-allowed
            &:hover
                background #FFFFFF

.treeNodeImg
    width 16px
    height 16px
    display inline-block
    vertical-align sub
    background-image url('./collapse.svg')

.el-tree-node
    // position relative
    > .el-tree-node__children
        overflow visible

.el-tree-node__content
    position relative

.is-expanded > .el-tree-node__content .treeNodeImg
    background-image url('./expand.svg') !important

.treeChildImg
    width 16px
    height 16px
    display inline-block
    vertical-align sub
    background-image url('./site.svg')

.el-tree--highlight-current .el-tree-node.is-current > .el-tree-node__content
    background-color #409EFF !important
    color #fff !important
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
</style>
<template>
  <div class="fpi-tree">
    <div
      v-if="buttonItems && buttonItems.length > 1"
      class="tree-button-con"
    >
      <span
        v-for="(item, index) in buttonItems"
        :key="index"
        :class="currentIndex === index ? 'current-type' : ''"
        @click="clickType(item, index)"
      >{{ item.label }}</span>
    </div>
    <el-input
      v-if="searchShow"
      v-model="filterText"
      :placeholder="placeholder"
      size="mini"
    />
    <el-tree
      ref="editTree"
      class="editable-tree"
      :data="data"
      :empty-text="emptyText"
      :node-key="nodeKey"
      :props="props"
      :render-after-expand="renderAfterExpand"
      :load="load"
      :render-content="renderContent"
      :highlight-current="highlightCurrent"
      :default-expand-all="defaultExpandAll"
      :expand-on-click-node="expandOnClickNode"
      :auto-expand-parent="autoExpandParent"
      :default-expanded-keys="defaultExpandedKeys"
      :show-checkbox="showCheckbox"
      :check-strictly="checkStrictly"
      :default-checked-keys="defaultCheckedKeys"
      :filter-node-method="filterNodeMethod"
      :accordion="accordion"
      :indent="indent"
      :lazy="lazy"
      @node-contextmenu="nodeEdit"
      @node-contextmenu.prevent="stopRightClick"
      @node-click="nodeClick"
      @check-change="checkChange"
      @check="check"
      @current-change="currentChange"
      @node-expand="nodeExpand"
      @node-collapse="nodeCollapse"
    >
      <!--<slot name="append"></slot>-->
    </el-tree>
    <div
      v-show="treeEditDiv"
      ref="treeMenu"
      class="treeEditMenu"
      :style="treeEditDivStyle"
    >
      <span @click="treeNodeEdit">编辑</span>
      <span @click="treeNodeDelete">删除</span>
      <span @click="treeNodeAdd2">新增同级节点</span>
      <span @click="treeNodeAdd">新增子节点</span>
      <span
        :class="{disable: !canUpMove}"
        @click="treeNodeUpMove"
      >上移</span>
      <span
        :class="{disable: !canDownMove}"
        @click="treeNodeDownMove"
      >下移</span>
      <span @click="treeNodeMove">移动到...</span>
    </div>
    <el-dialog
      title="移动"
      :visible.sync="dialogVisible"
      width="15%"
    >
      <div>
        <el-tree
          :data="moveData"
          :props="props"
          :expand-on-click-node="false"
          :default-expand-all="true"
          @node-click="moveSelect"
        />
      </div>
    </el-dialog>
    <el-dialog
      :title="editTitle"
      :visible="editDialog"
      width="25%"
    >
      节点名称：
      <el-input
        v-model="editText"
        size="mini"
      />
      <span slot="footer">
        <el-button
          size="mini"
          @click="editCancle"
        >取 消</el-button>
        <el-button
          type="primary"
          size="mini"
          @click="editOk"
        >确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script type="text/ecmascript-6">
import { props } from "./props"
import Vue from "vue"

export default {
    name: "FpiTree",
    props: props,
    data () {
        return {
            filterText: this.searchText, // 搜索框值
            moveData: null,
            treeEditDiv: false, // 右键菜单是否显示
            treeEditDivStyle: null,
            rightClickTreeEvent: null,
            rightClickTreeData: null,
            rightClickTreeNode: null,
            dialogVisible: false,
            canUpMove: true,
            canDownMove: true,
            expandNodes: [],
            reductionData: null,
            editText: null,
            editDialog: false,
            editTitle: "编辑",
            currentIndex: 0

        }
    },
    watch: {
        filterText (val) {
            this.$refs.editTree.filter(val)
        }
    },
    mounted () {
        document.addEventListener("click", () => {
            this.treeEditDiv = false
        })
    },
    methods: {
        clearInput () {
            this.filterText = ''
        },
        editOk () {
            this.reductionData = JSON.parse(JSON.stringify(this.rightClickTreeData))
            if (this.rightClickTreeData.edit === "update") {
                // 编辑
                this.$emit("node-update", this.rightClickTreeData)
                this.rightClickTreeData.label = this.editText
            } else if (this.rightClickTreeData.edit === "add") {
                // 新增子节点
                // 新增需要返回它的父节点
                const newChild = { id: "", label: this.editText }
                if (!this.rightClickTreeData.children) {
                    this.$set(this.rightClickTreeData, "children", [])
                }
                this.rightClickTreeData.children.push(newChild)
                this.expandNodes = [this.rightClickTreeData]
                const addNode = {
                    node: newChild,
                    parent: this.rightClickTreeNode.data
                }
                this.$emit("node-add", addNode)
            } else if (this.rightClickTreeData.edit === "add2") {
                // 新增同级节点
                const newChild = { id: "", label: this.editText }
                const parent = this.rightClickTreeNode.parent
                this.$emit("node-add", newChild)
                if (!parent.data.id) {
                    // 上级不存在
                    parent.data.push(newChild)
                } else {
                    parent.data.children.push(newChild)
                }
            }
            Vue.delete(this.rightClickTreeData, "edit")
            this.editDialog = false
        },
        editCancle () {
            Vue.delete(this.rightClickTreeData, "edit")
            this.editDialog = false
        },
        treeNodeEdit () {
            this.treeEditDiv = false
            this.$set(this.rightClickTreeData, "edit", "update")
            // 弹窗修改
            this.editDialog = true
            this.editTitle = "编辑"
            this.editText = this.rightClickTreeData.label
        },
        treeNodeDelete () {
            this.reductionData = JSON.parse(JSON.stringify(this.data))
            this.treeEditDiv = false
            this.$confirm("是否删除该节点?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            })
                .then(() => {
                    this.$emit("node-delete", this.rightClickTreeData)
                    const parent = this.rightClickTreeNode.parent
                    const children = parent.data.children || parent.data
                    const index = children.findIndex(
                        d => d.id === this.rightClickTreeData.id
                    )
                    children.splice(index, 1)
                })
                .catch(() => {

                })
        },
        treeNodeAdd () {
            this.treeEditDiv = false
            this.$set(this.rightClickTreeData, "edit", "add") // 新增子节点
            this.editDialog = true
            this.editTitle = "新增子节点"
            this.editText = ""
        },
        treeNodeAdd2 () {
            this.treeEditDiv = false
            this.$set(this.rightClickTreeData, "edit", "add2") // 新增同级节点
            this.editDialog = true
            this.editTitle = "新增同级节点"
            this.editText = ""
        },
        treeNodeMove () {
            this.treeEditDiv = false
            this.dialogVisible = true
            const id = this.rightClickTreeData.id
            this.moveData = this.filterTreeNode(this.data, id)
        },
        nodeClick (data, node, target) {
            this.treeEditDiv = false
            if (!data.edit) {
                this.$emit("node-click", data, node, target)
            }
        },
        checkChange (data, checked, checkedArr) {
            this.treeEditDiv = false
            if (!data.edit) {
                this.$emit("check-change", data, checked, checkedArr)
            }
        },
        check (data, target) {
            this.treeEditDiv = false
            if (!data.edit) {
                this.$emit("check", data, target)
            }
        },
        currentChange (data, node) {
            this.treeEditDiv = false
            if (!data.edit) {
                this.$emit("current-change", data, node)
            }
        },
        nodeExpand (data, node, target) {
            this.treeEditDiv = false
            if (!data.edit) {
                this.$emit("node-expand", data, node, target)
            }
        },
        nodeCollapse (data, node, target) {
            this.treeEditDiv = false
            if (!data.edit) {
                this.$emit("node-collapse", data, node, target)
            }
        },
        reduction () {
            this.data = this.reductionData
        },
        nodeEdit (e, data, node) {
            if (!this.rightClick || e.target.className.indexOf('el-tree-node__expand-icon') !== -1 || e.target.className.indexOf('el-checkbox') !== -1) {
                return
            }
            this.expandNodes = []
            if (data.edit === "update" || data.edit === "add") {
                e.cancelBubble = true
                return
            }
            this.rightClickTreeEvent = e
            this.rightClickTreeData = data
            this.rightClickTreeNode = node
            this.treeEditDiv = true
            // this.treeEditDivStyle = 'top:' + e.clientY + 'px;left:' + e.clientX + 'px'
            // alert(this.$refs.treeMenu.offset().top)
            const width = document.getElementsByClassName('fpi-tree')[0].clientWidth
            // debugger
            if (window.innerHeight - e.clientY <= 172) {
                if (width - e.layerX <= 94) {
                    this.treeEditDivStyle = `bottom: ${e.layerY}px;right:${width - e.layerX}px`
                } else {
                    this.treeEditDivStyle = `bottom: ${e.layerY}px;left:${e.layerX}px`
                }
                // if (e.target.parentNode.className === 'custom-tree-node') {
                //     this.treeEditDivStyle = 'margin-top:-180px;left:' + (e.offsetX + 50) + 'px'
                // } else if (e.target.className === 'treeNodeImg' || e.target.className === 'treeChildImg') {
                //     this.treeEditDivStyle = 'margin-top:-165px;left:' + (e.offsetX + 50) + 'px'
                // } else {
                //     this.treeEditDivStyle = 'margin-top:-85px;left:' + (e.offsetX + 50) + 'px'
                // }
            } else {
                if (width - e.layerX <= 94) {
                    this.treeEditDivStyle = `top: ${e.layerY}px;right:${width - e.layerX}px`
                } else {
                    this.treeEditDivStyle = `top: ${e.layerY}px;left:${e.layerX}px`
                }
                // if (e.target.parentNode.className === 'custom-tree-node') {
                //     this.treeEditDivStyle = 'margin-top:-10px;left:' + (e.offsetX + 50) + 'px'
                // } else if (e.target.className === 'treeNodeImg' || e.target.className === 'treeChildImg') {
                //     this.treeEditDivStyle = 'margin-top:10px;left:' + (e.offsetX + 50) + 'px'
                // } else {
                //     this.treeEditDivStyle = 'margin-top:85px;left:' + (e.offsetX + 50) + 'px'
                // }
            }

            e.target.appendChild(this.$refs.treeMenu)
            // 判断是否能上移
            const parent = node.parent
            const children = parent.data.children || parent.data
            const index = children.findIndex(d => d.id === data.id)
            // canUpMove
            this.canUpMove = true
            this.canDownMove = true
            if (index === 0) {
                this.canUpMove = false
            }
            if (children.length - 1 === index) {
                this.canDownMove = false
            }
            e.cancelBubble = true
        },
        stopRightClick (e) {},
        moveSelect (data) {
            this.reductionData = JSON.parse(JSON.stringify(this.data))
            this.$confirm("是否移动到选中节点?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            })
                .then(() => {
                    const moveNode = {
                        moveNode: this.rightClickTreeData,
                        toMoveNode: data
                    }
                    this.$emit("node-move", moveNode)
                    this.dialogVisible = false
                    this.data = this.filterSelectNode(
                        this.data,
                        data,
                        this.rightClickTreeData
                    )
                })
                .catch(() => {

                })
        },
        treeNodeUpMove () {
            this.reductionData = JSON.parse(JSON.stringify(this.data))
            this.treeEditDiv = false
            // 上移
            const parent = this.rightClickTreeNode.parent
            const children = parent.data.children || parent.data
            const index = children.findIndex(
                d => d.id === this.rightClickTreeData.id
            )
            // 待移动节点
            const moveNode = JSON.parse(JSON.stringify(this.rightClickTreeData))
            if (index === 0) {
                return
            }
            // 被交换位置节点
            const toMoveNode = JSON.parse(JSON.stringify(children[index - 1]))
            const copyChildren = JSON.parse(JSON.stringify(children))
            const node = {
                moveNode: moveNode,
                toMoveNode: toMoveNode
            }
            this.$emit("node-upMove", node)
            copyChildren[index - 1] = moveNode
            copyChildren[index] = toMoveNode
            if (parent.data.children) {
                parent.data.children = copyChildren
            } else {
                this.data = copyChildren
            }
        },
        treeNodeDownMove () {
            this.reductionData = JSON.parse(JSON.stringify(this.data))
            this.treeEditDiv = false
            const parent = this.rightClickTreeNode.parent
            const children = parent.data.children || parent.data
            const index = children.findIndex(
                d => d.id === this.rightClickTreeData.id
            )
            // 待移动节点
            const moveNode = JSON.parse(JSON.stringify(this.rightClickTreeData))
            if (index === children.length - 1) {
                return
            }
            // 被交换位置节点
            const toMoveNode = JSON.parse(JSON.stringify(children[index + 1]))
            const copyChildren = JSON.parse(JSON.stringify(children))
            const node = {
                moveNode: moveNode,
                toMoveNode: toMoveNode
            }
            this.$emit("node-downMove", node)
            copyChildren[index + 1] = moveNode
            copyChildren[index] = toMoveNode
            if (parent.data.children) {
                parent.data.children = copyChildren
            } else {
                this.data = copyChildren
            }
        },
        filterTreeNode (data, id) {
            const newData = []
            for (let i = 0; i < data.length; i++) {
                if (data[i].id != id && data[i].edit != "add") {
                    if (!data[i].children) {
                        newData.push(data[i])
                    } else {
                        const children = this.filterTreeNode(data[i].children, id)
                        const newNode = JSON.parse(JSON.stringify(data[i]))
                        this.$set(newNode, "children", children)
                        newData.push(newNode)
                    }
                }
            }
            return newData
        },
        filterSelectNode (data, selectNode, moveNode) {
            const afterMoveData = []
            for (let i = 0; i < data.length; i++) {
                const newNode = JSON.parse(JSON.stringify(data[i]))
                if (newNode.id === selectNode.id) {
                    // 当前树节点==移动选择树中选中的节点，把需要移动的节点挂到当前节点下
                    if (!newNode.children) {
                        this.$set(newNode, "children", [moveNode])
                    } else {
                        newNode.children.push(moveNode)
                    }
                    afterMoveData.push(newNode)
                } else if (newNode.children) {
                    // 获取需要移动的节点
                    if (newNode.id != moveNode.id) {
                        const childrenNodes = this.filterSelectNode(
                            newNode.children,
                            selectNode,
                            moveNode
                        )
                        newNode.children = childrenNodes
                        afterMoveData.push(newNode)
                    }
                } else {
                    afterMoveData.push(newNode)
                }
            }
            return afterMoveData
        },
        getCurrentNode (){
            return this.$refs.editTree.getCurrentNode()
        },
        clickType (item, index) {
            this.$emit('clickType', item)
            this.currentIndex = index
        },
        // 高亮
        setCurrentKey (key){
            this.$refs.editTree.setCurrentKey(key)
        },
        // 设置空
        setCheckedKeys(keys) {
            this.$refs.editTree.setCheckedKeys(keys)
        }
    }
}
</script>
