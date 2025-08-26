/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
import 'api'
import Vue from 'vue'
import { global } from 'mixin'
import ElementUI from 'element-ui'
import App from 'view/App.vue'
import FpiLazy from "comp/FpiLazy"
import FpiTree from "comp/tree/FpiTree"
import SelectLocation from "comp/form-page/SelectLocation"
import ElTreeSelect from 'el-tree-select'
import SideLayout from "comp/layout/SideLayout"
import LeftPanel from "comp/common/LeftPanel"
import SelectTypeBtn from "comp/common/SelectTypeBtn"
import TableHeader from "comp/table-page/TableHeader"
import TableData from "comp/table-page/TableData"
import session, { checkSession$ } from 'session'
import VueJsonp from 'vue-jsonp'

Vue.use(ElementUI)
Vue.mixin(global)
Vue.mixin(session)
Vue.use(VueJsonp)
Vue.component('fpi-lazy', FpiLazy)
Vue.component('fpi-tree', FpiTree)
Vue.component('select-location', SelectLocation)
Vue.component('side-layout', SideLayout)
Vue.component('left-panel', LeftPanel)
Vue.component('select-type-btn', SelectTypeBtn)
Vue.component('table-header', TableHeader)
Vue.component('table-data', TableData)
Vue.use(ElTreeSelect)

checkSession$().then((router) => {
    new Vue({
        router,
        ...App
    }).$mount('#app')
})
