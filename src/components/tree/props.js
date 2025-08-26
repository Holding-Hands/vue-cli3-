export const props = {
    rightClick: {
        type: Boolean,
        default: true
    },// 是否可右键编辑
    searchShow: {
        type: Boolean,
        default: false
    }, // 是否显示搜索框
    placeholder: {
        type: String,
        default: '输入关键字进行过滤'
    }, // 搜索框提示文字
    searchText: {
        type: String,
        default: ''
    }, // 搜索框搜索值
    data: Array, // 展示数据
    emptyText: String, // 内容为空的时候展示的文本
    nodeKey: String, // 每个树节点用来作为唯一标识的属性，整棵树应该是唯一的
    props: Object, // 配置选项
    renderAfterExpand: {
        type: Boolean,
        default: true
    }, // 是否在第一次展开某个树节点后才渲染其子节点
    load: Function, // 加载子树数据的方法，仅当 lazy 属性为true 时生效 , function(node, resolve)
    renderContent: {
        type: Function,
        default: (h, { node, data, store }) => {
            if (data.children) {
                return h('span', {
                    class: 'custom-tree-node'
                }, [
                    h('span', [
                        h('span', {
                            class: 'treeNodeImg'
                        }),
                        node.label
                    ])
                ])
            } else {
                return h('span', {
                    class: 'custom-tree-node'
                }, [
                    h('span', [
                        h('i', {
                            class: 'treeChildImg'
                        }),
                        node.label
                    ])
                ])
            }
        }
    }, // 树节点的内容区的渲染 Function	Function(h, { node, data, store }
    highlightCurrent: {
        type: Boolean,
        default: true
    }, //是否高亮当前选中节点，默认值是 false
    defaultExpandAll: {
        type: Boolean,
        default: true
    }, // 是否默认展开所有节点
    expandOnClickNode: {
        type: Boolean,
        default: false
    }, // 是否在点击节点的时候展开或者收缩节点， 默认值为 true，如果为 false，则只有点箭头图标的时候才会展开或者收缩节点
    autoExpandParent: {
        type: Boolean,
        default: true
    }, // 展开子节点的时候是否自动展开父节点
    defaultExpandedKeys: Array, // 默认展开的节点的 key 的数组
    showCheckbox: {
        type: Boolean,
        default: false
    }, // 节点是否可被选择
    checkStrictly: {
        type: Boolean,
        default: false
    }, // 在显示复选框的情况下，是否严格的遵循父子不互相关联的做法，默认为 false
    defaultCheckedKeys: Array, // 默认勾选的节点的 key 的数组
    filterNodeMethod: Function, // 对树节点进行筛选时执行的方法，返回 true 表示这个节点可以显示，返回 false 则表示这个节点会被隐藏
    accordion: {
        type: Boolean,
        default: false
    }, // 是否每次只打开一个同级树节点展开
    indent: {
        type: Number,
        default: 16
    }, // 相邻级节点间的水平缩进，单位为像素
    lazy: {
        type: Boolean,
        default: false
    }, // 是否懒加载子节点，需与 load 方法结合使用
    buttonItems: {
        type: Array,
        default: function() {
            return []
        }
    },
    // 是否删除
    isRemove: {
        type: Boolean,
        default: () => {
            return true
        }
    },
    isDelete: {
        type: Boolean,
        default: () => {
            return true
        }
    }
}