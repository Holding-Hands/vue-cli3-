<template>
  <div
    style="text-align: center"
    class="transfer"
  >
    <Transfer
      :data="metaData"
      ref="tranContainer"
      :props="{
        key: 'id',
        label: 'name'
      }"
      :format="{
        noChecked: '${total}',
        hasChecked: '${checked}/${total}'
      }"
      filter-placeholder="请输入名称"
      :left-default-checked="[]"
      v-model="value4"
      :right-default-checked="[]"
      :titles="titles"
      :render-content="renderFunc"
      filterable
      style="text-align: left; display: inline-block"
      @change="handleChange"
    >
      <!--<span slot-scope="{ option }">{{ option.key }} - {{ option.label }}</span>-->
      <!--<div-->
        <!--slot="left-footer"-->
        <!--class="transfer-footer"-->
        <!--size="small"-->
      <!--/>-->
      <!--<div-->
        <!--slot="right-footer"-->
        <!--class="transfer-footer"-->
        <!--size="small"-->
      <!--&gt;-->
        <!--<span>操作</span>-->
      <!--</div>-->
    </Transfer>
  </div>
</template>
<script type="text/ecmascript-6">
import Transfer from "comp/transfer"

export default {
    name: "TransferCon",
    components: {
        Transfer
    },
    props: {
        metaData: {
            type: Array,
            default: () => {
                return []
            }
        },
        selectData: {
            type: Array,
            default: () => {
                return []
            }
        },
        props: {
            type: Object,
            default: () => {
                return {
                    key: 'id',
                    label: 'name'
                }
            }

        },
        titles: {
            type: Array,
            default: () => {
                return ['所有', '已绑定']
            }
        }
    },
    data () {
        return {
            value4: [],
            renderFunc (h, option) {
                const name = option.name
                if (name.length > 7) {
                    return (
                        <el-tooltip class="item" effect="dark" content={name} placement="top">
                            <span>{ option.name }</span>
                        </el-tooltip>
                    )
                } else {
                    return (
                        <span>{ option.name }</span>
                    )
                }
            }
        }
    },
    watch: {
        selectData: {
            handler (val) {
                this.$refs.tranContainer.clearQuery('left')
                this.$refs.tranContainer.clearQuery('right')
                this.value4 = val
            },
            deep: true
        }
    },
    mounted () {
        this.value4 = this.selectData
    },
    methods: {
        handleChange (value, direction, movedKeys) {
            this.value4 = []
            this.$emit('transferChange', value, direction, movedKeys)
        }
    }
}
</script>

<style lang="stylus" scoped>
    .transfer {
        background: #ffffff;
    }
</style>
<style lang="stylus" scoped></style>
