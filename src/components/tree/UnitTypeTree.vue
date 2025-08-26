<template>
  <div class="fpi-tree">
    <el-input
      v-if="searchShow"
      v-model="filterText"
      :placeholder="placeholder"
      size="mini"
    />
    <div
      v-show="rightClick"
      class="tree-tip"
    >
      注：此树可通过右键单击编辑
    </div>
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
      <span
        :class="{disable: !rootFlag}"
        @click="treeNodeAdd"
      >新增子节点</span>
      <span
        :class="{disable: !rootFlag}"
        @click="treeNodeEdit"
      >编辑</span>
      <span
        :class="{disable: !isDelete ? !isDelete: !rootDeleteFlag}"
        @click="treeNodeDelete"
      >删除</span>
      <span
        :class="{disable: !isRemove ? !isRemove : !rootFlag}"
        @click="treeNodeRemove"
      >移动到</span>
    </div>
    <el-dialog
      :title="editTitle"
      :visible="editDialog"
      width="25%"
    >
      <el-row :gutter="5">
        <el-col :span="6">
          分类代码：
        </el-col>
        <el-col :span="18">
          <el-input
            v-model="form.editCode"
            size="mini"
          />
        </el-col>
      </el-row>
      <el-row :gutter="5">
        <el-col :span="6">
          分类名称：
        </el-col>
        <el-col :span="18">
          <el-input
            v-model="form.editName"
            size="mini"
          />
        </el-col>
      </el-row>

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
    <!--<el-dialog :visible.sync="dialogVisibleCategory" @close="dialogClose" width="450px">-->
    <!---->
    <!--</el-dialog>  -->
  </div>
</template>

<script type="text/ecmascript-6">
import { props } from "./props"
import Vue from "vue"

export default {
    name: "UnitTypeTree",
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
            form: {
                code: null,
                name: null,
                allowDelete: false

            },
            editDialog: false,
            rootFlag: true,
            rootDeleteFlag: false,
            deleteDisabled: false,
            removeDisabled: false,
            editTitle: "编辑"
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
        disabled () {
            return false
        },
        editOk () {
            //   this.reductionData = JSON.parse(JSON.stringify(this.rightClickTreeData));
            if (this.rightClickTreeData.edit === "update") {
                // 编辑
                this.$emit("node-update", {
                    id: this.rightClickTreeData.id,
                    label: this.editText
                })
            } else if (this.rightClickTreeData.edit === "add") {
                // 新增子节点 需要返回它的父节点
                const newChild = {
                    id: "",
                    label: this.editText,
                    parent: this.rightClickTreeData
                }
                this.$emit("node-add", newChild)
            }
            Vue.delete(this.rightClickTreeData, "edit")
            this.editDialog = false
        },
        editCancle () {
            Vue.delete(this.rightClickTreeData, "edit")
            this.editDialog = false
        },
        treeNodeAdd () {
            this.treeEditDiv = false
            this.$set(this.rightClickTreeData, "edit", "add") // 新增子节点
            // this.editDialog = true;
            // this.editTitle = "新增单位类型";
            // this.editText = "";

            this.$emit('node-add', this.rightClickTreeData)
        },
        treeNodeEdit () {
            this.treeEditDiv = false
            this.$set(this.rightClickTreeData, "edit", "update")
            // 弹窗修改
            // this.editDialog = true;
            // this.editTitle = "编辑单位类型";
            // this.editText = this.rightClickTreeData.label;
            this.$emit('node-update', this.rightClickTreeData)
        },
        treeNodeDelete () {
            this.reductionData = JSON.parse(JSON.stringify(this.data))
            this.treeEditDiv = false
            if (this.reductionData.children && this.reductionData.children.length > 0) {
                this.deleteDisabled = true
            } else {
                this.deleteDisabled = false
            }
            this.$emit("node-delete", this.rightClickTreeData)
        },
        treeNodeRemove () {
            this.$emit('node-remove', this.rightClickTreeData)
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
            if (
                !this.rightClick ||
        e.target.className.indexOf("el-tree-node__expand-icon") !== -1 ||
        e.target.className.indexOf("el-checkbox") !== -1
            ) {
                return
            }
            this.expandNodes = []
            if (node.childNodes && node.childNodes.length > 0) {
                this.deleteDisabled = true
            } else {
                this.deleteDisabled = false
            }
            console.log(node)
            // this.rootFlag = node.level == 1 ? true : false;
            this.rootDeleteFlag = node.data.allowDelete === 1
            // this.removeFlag = node.data.removeFlag === 0 ? false : node.data.level == 1 ? true : false
            // this.removeFlag = node.data.removeFlag === 0 ? false :
            this.rightClickTreeEvent = e
            this.rightClickTreeData = data
            this.rightClickTreeData.rootDeleteFlag = this.rootDeleteFlag
            this.rightClickTreeNode = node
            this.treeEditDiv = true

            const width = document.getElementsByClassName("fpi-tree")[0].clientWidth
            // debugger
            if (window.innerHeight - e.clientY <= 172) {
                if (width - e.layerX <= 94) {
                    this.treeEditDivStyle = `bottom: ${e.layerY}px;right:${width -
            e.layerX}px`
                } else {
                    this.treeEditDivStyle = `bottom: ${e.layerY}px;left:${e.layerX}px`
                }
            } else {
                if (width - e.layerX <= 94) {
                    this.treeEditDivStyle = `top: ${e.layerY}px;right:${width -
            e.layerX}px`
                } else {
                    this.treeEditDivStyle = `top: ${e.layerY}px;left:${e.layerX}px`
                }
            }

            e.target.appendChild(this.$refs.treeMenu)
        },
        stopRightClick (e) {},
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
        getCurrentNode () {
            return this.$refs.editTree.getCurrentNode()
        }
    }
}
</script>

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
.tree-tip
  padding-top 5px
  font-size 12px
  color gray
</style>
