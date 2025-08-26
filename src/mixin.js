import config from 'config'
import * as filters from 'filter'
import ITable from 'comp/form/ITable'
import Breadcrumb from 'comp/form/Breadcrumb'
import Header from 'comp/common/Header'
import Info from 'comp/common/Info'

export const global = {
    filters: { ...filters },

    data() {
        return {
            globalConfig: config,
        }
    },

    methods: {
        $dialog(type, params = {}) {
            return new Promise((resolve, reject) => {
                this.$root.dialog = { type, params, promise: { resolve, reject } }
            })
        },
    },
}

export const list = {
    components: { ITable },

    data() {
        return {
            query: {},
            dynamicCols: [],
            list: {
                api: '',
                cols: [],
                slots: [],
                items: [],
                total: 0,
                filter: {},
                queries: { limit: 7, offset: 0 },
                currentPage: 1,
            },
        }
    },

    mounted() {
        if (!this.$options.list) {
            console.warn('要使用list mixin 完整功能，需要部署 $options.list')
        } else {
            this.init(this.$options.list.columns)
            this.$options.list.api && this.fetch()
        }

        this.firstLoad = true

        this.$nextTick(() => {
            document.querySelector('body').addEventListener('keyup', this.onKeyup)
        })
    },

    activated() {
        if (this.firstLoad) {
            this.firstLoad = false
            return false
        }
        if (this.$options.list) this.fetch()

        this.$nextTick(() => {
            document.querySelector('body').addEventListener('keyup', this.onKeyup)
        })
    },

    deactivated() {
        document.querySelector('body').removeEventListener('keyup', this.onKeyup)
    },

    computed: {
        filterables() {
            return this.list.cols
                .filter(col => col.filter)
                .map(col => {
                    col.onFilter = value => this.onFilter(value, col)
                    return col
                })
        },

        currentPage() {
            return Math.floor(this.list.queries.offset / this.list.queries.limit) + 1
        },
    },

    watch: {
        dynamicCols(newV) {
            this.init(newV)
        },
    },

    methods: {
        // 初始化方法
        /**
         *根据 $options.list.columns 或者是相同结构的动态列，构造出用与 itable 的
         * cols 和 slots 数组，在这个过程中进行一些格式化的操作
         * 2018.12.19更新：支持多级表头（目前实际上只需要二级, itable 也仅实现二级）
         *
         * @param {*} colsOptions
         */
        init(colsOptions) {
            const slots = []

            function recursive(columns) {
                columns.forEach(col => {
                    if (col.slot) {
                        slots.push(col)
                        // 直接将prop的值给slot方便后面直接用v-bind
                        col.slot = col.prop
                    } else {
                        if (col.dc) {
                            col.formatter = (row, column, cellValue) =>
                                filters.dc(cellValue, col.dc)
                        } else if (_.isUndefined(col.formatter)) {
                            // 默认增加时间格式化的参数和默认值
                            col.formatter = (row, column, cellValue) =>
                                /^1\d{12}$/.test(cellValue)
                                    ? filters.df(cellValue)
                                    : cellValue !== undefined
                                    ? cellValue
                                    : '--'
                        }
                    }
                    // 排序
                    col.sortable = col.sort

                    if (col.subColumns) {
                        recursive(col.subColumns)
                    }
                })
            }

            recursive(colsOptions)

            this.list.slots = slots
            this.list.cols = colsOptions
        },
        onFilter(/* value value or event , col */) {
            // value = _.isObject(value) ? this.list.filter[col.prop] : value
            // _.update(this.list.queries, col.prop, _.constant(value))

            // 合并查询参数
            // this.list.queries = _.merge(this.list.queries, this.query)

            this.fetch(true)
        },

        onKeyup({ keyCode, path }) {
            // 第二个判断是要解决仅仅从el-input 组件出来的 keyup事件 才会触发 onFilter
            // @see https://fpizentao.5upm.com/bug-view-4280.html
            if (keyCode === 13 && path[0].classList.contains('el-input__inner')) {
                this.onFilter()
            }
        },

        onSort({ prop, order }) {
            _.update(this.list.queries, 'orderby', () =>
                order ? (order === 'ascending' ? '-' : '') + prop : undefined
            )
            this.fetch(true)
        },

        onPaging(page) {
            _.update(this.list.queries, 'offset', () => (page - 1) * this.list.queries.limit)
            this.fetch()
        },

        // 分页大小改变
        handleSizeChange(val) {
            this.list.queries.limit = val
            this.onPaging(this.currentPage)
        },

        onAdd() {
            this.$router.push(this.$route.path.replace('.list', '.entry'))
        },

        onView(scope) {
            this.$router.push(
                this.$route.path.replace('.list', '.entry?id=') + scope.row.id + '&readonly=true'
            )
        },

        onEdit(scope) {
            this.$router.push(this.$route.path.replace('.list', '.entry?id=') + scope.row.id)
        },

        onDelete(scope) {
            // 友好的提示
            this.$confirm('确定删除吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    this.$delete(this.$options.list.api, {
                        id: [scope.row.id],
                    }).then(() => {
                        this.fetch()
                    })
                })
                .catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消删除',
                    })
                })
        },

        fetch(fresh = false) {
            function getData(fresh) {
                if (fresh) {
                    this.list.queries.offset = 0
                    this.list.currentPage = 1
                }
                this.list.queries = _.merge(this.list.queries, this.query)
                this.$get(this.$options.list.api, this.list.queries, 'scus').then(resp => {
                    resp.entries.forEach(item => {
                        item.uid = item.userIdStr
                    })
                    this.list.items = resp.entries
                    this.list.total = resp.total
                })
            }

            if (!this.fetchDebounce) {
                this.fetchDebounce = _.debounce(getData, 500)
            }

            this.fetchDebounce(fresh)
        },
    },
}

// mixin for entry page
export const entry = {
    components: { Breadcrumb, Header },

    data() {
        return {
            mode: '',
        }
    },

    mounted() {
        this.mode = this.$route.query.id ? (this.$route.query.readonly ? 'view' : 'edit') : 'add'
    },

    computed: {
        modeText() {
            return this.mode === 'view' ? '查看' : this.mode === 'edit' ? '编辑' : '新增'
        },
    },

    methods: {
        goback() {
            this.$router.back()
        },
    },
}
export const info = {
    components: { Breadcrumb, Header, Info },
    created: function () {
        this.hello()
    },
    methods: {
        hello: function () {},
    },
}
// 列表跳转添加页面混入（导航退回时先关闭表单添加页面）
export const addFormPage = {
    data() {
        return {
            isFormPage: false, // 是否添加页面
        }
    },
    /**
     * 返回时判断是否为表单组件
     * @param to
     * @param from
     * @param next
     */

    methods: {
        /**
         * 表单页面退回
         * @returns {boolean}
         */
        cancelFun() {
            this.isFormPage = false
            return false
        },
    },
}

export const treeMixin = {
    data() {
        return {
            // 当前树形数据
            currentDataType: {
                type: '',
                node: '',
            },
            allTreeData: null,
            // 左侧树结构数据
            region: null,
            watershed: null,
        }
    },
    methods: {
        /**
         * 获取树结构当前数据
         * @param currentType {Object}
         * @param currentNode {Object}
         * @returns {boolean}
         */
        clickType(currentType, currentNode) {
            this.currentDataType.type = currentType.label
            this.currentDataType.node = currentNode
            return false
        },
        /**
         *
         * @param data{Object}
         */
        emitTreeData(data, metaData = this.stationFormat) {
            this.allTreeData = data
            this.region = data.area
            this.watershed = data.basin
            this.stationFormat = this.init(metaData, [
                { data: this.region, filedName: 'regionId' },
                { data: this.watershed, filedName: 'watershedId' },
            ])
        },
        /**
         * 初始化数据（表单配置）
         * @param data {Array}  表单原配置
         */
        init(data, filedObj) {
            const metaData = data
            metaData.forEach(item => {
                filedObj.forEach(item1 => {
                    if (item.filedName == item1.filedName) {
                        item.options = item1.data
                    }
                })
            })
            return metaData
        },
    },
}
