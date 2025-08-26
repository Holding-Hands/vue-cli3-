<template>
  <el-select
    v-model="selectedItems"
    :multiple="true"
    value-key="label"
    class="dropdown-list"
    placeholder="请选择断面属性"
  >
    <el-checkbox-group v-model="selectedItems">
      <el-option
        v-for="(item, index) in options"
        :key="index"
        :label="item.label"
        :value="item.value"
      >
        <el-checkbox
          :checked="isActive(item)"
          :label="item.label"
          @change="valueChange(item)"
        />
        <div @click="selectItem(item)">
          {{ item.label }}
        </div>
      </el-option>
    </el-checkbox-group>
  </el-select>
</template>

<script type="text/ecmascript-6">
export default {
    name: "SelectCheckbox",
    props: {
        options: Array,
        selected: {
            type: [Array, String],
            default: () => {
                return []
            }
        }
    },
    data(){
        return {
            selectedItems: [],
            selectedValue: []
        }
    },
    watch: {
        selected: {
            handler(val) {
                let temp = Array.isArray(val) && val && val != null ? val : val.split(',')
                this.selectedItems  = temp[0] ? temp : []
            },
            deep: true,
        },
    },
    methods: {
        /**
             * 选择
             */ 
        selectItem(item) {
            let newArr = JSON.parse(JSON.stringify(this.selectedItems))
            let newItem = JSON.parse(JSON.stringify(item))
            newItem.label = item.label
            newItem.value = item.value
            this.$emit("valueChange", JSON.parse(JSON.stringify(newItem)), newArr)
        },

        /**
             * 复选框改变
             */ 
        valueChange(item) {
            this.$emit('del', item, this.selectedValue)
        },
        /**
             * 判断当前选项是否被选中
             * @param data
             * @returns {boolean}
             */
        isActive(data) {
            return this.selectedValue.includes(data.value)
        },
    }
}
</script>

<style lang="stylus" scoped>
    .dropdown-list >>>.el-input__inner
         height 28px !important
    >>> .el-select-dropdown__item
            width 100% !important
        >>>.el-checkbox
                width:100%
</style>