import Vue from 'vue'
import Router from 'vue-router'
import { domain } from 'config'
import Abstract from 'view/Abstract'
import { Message } from 'element-ui'
import Proxy from 'view/Proxy'
import Content from 'view/Content'
console.log(domain)
Vue.use(Router)
const routes = [{
    path: '/proxy',
    alias: '代理页面',
    component: Proxy
}]
export const menus = [
    {
        key: 'Archives',
        label: '河湖档案'
    },
    // {
    //     key: 'ecological-protection',
    //     label: '水资源',
    //     subs: [
    //         {
    //             key: 'ecological',
    //             label: '菜单一'
    //         }
    //     ]
    // },
    // {
    //     key: 'waterquality-section',
    //     label: '水域岸线',
    //     subs: []
    // },
    {
        key: 'water-pollution',
        label: '水污染',
        subs: [
            {
                key: 'DrainOutlet',
                label: '排水口'
            },
            {
                key: 'DrainOutletStandard',
                label: '排水口标准限值'
            },
            {
                key: 'Device',
                label: '设备列表',
                hidden: true
            }
        ]
    },
    // {
    //     key: 'factor-norm',
    //     label: '治理工程',
    //     subs: []
    // },
    {
        key: 'grid-management',
        label: '河湖设施',
        subs: [
            {
                key: 'RiverPublicity',
                label: '河道公示牌',
            },
            {
                key: 'RiverMonitoring',
                label: '河道监测点',
            },
            {
                key: 'OverflowPort',
                label: '溢流口',
            },
            {
                key: 'Sluice',
                label: '水闸',
            },
            {
                key: 'PortTerminal',
                label: '港口码头',
            },
            {
                key: 'PumpingStation',
                label: '泵站',
            },
            
            {
                key: 'RowIrrigation',
                label: '排灌站',
            },
            {
                key: 'RiverGate',
                label: '拦河闸',
            },
           
            {
                key: 'ShantangReservoir',
                label: '山塘水库',
            },
        ]
    },
    {
        key: 'comm-management',
        label: '公共设施',
        subs: [
            {
                key: 'WaterWorks',
                label: '水厂',
            },
            {
                key: 'WaterIntake',
                label: '取水口',
            }
        ]
    }
]

// 路由、菜单真实访问地址 map
export const routeUrlList$ = []
var defaultRoute = false

const menu2route = (menu, parent = {
    path: ''
}, systemCode) => {
    if (menu.openMode && menu.openMode == '1'){
        return
    }

    const route = {
        path: parent.path + '/' + menu.key,
        meta: _.pick(menu, ['icon', 'label'])
    }

    if (menu.alias) {
        route.alias = menu.alias
    }
    if (menu.subs) {
        _.each(menu.subs, sub => menu2route(sub, route, systemCode))
    }

    if (defaultRoute == false && !menu.subs) {
        defaultRoute = true
        // 默认打开第一个菜单
        routes.push({
            path: '/',
            redirect: parent.path + '/' + menu.key
        })
        routes.push({
            path: '/' + systemCode,
            redirect: parent.path + '/' + menu.key
        })
    }
    if (menu.subs) {
        route.component = Abstract
    } else {
        // 根据判断是否存在iframe的url加载组件
        const url = !menu.url ? "" : menu.url
        if (url) {
            // 存在iframe地址，进行iframe的代理
            route.component = Content
        } else {
            // 不存在iframe的地址 ，动态导入component
            const vueFilePath = parent.path + '/' + (menu.vue || menu.key || 'index')// + _.replace(menu.vue || menu.key || 'index', /(^\w|-\w)/g, _.upperCase)
            const component = (resolve) => {
                import(`./views${vueFilePath}.vue`).then((module) => {
                    if (route.meta.keepAlive) {
                        module.default.name = module.default.name ? module.default.name + 'keepAlive' : 'keepAlive'
                    }
                    resolve(module)
                })
            }
            route.component = component
        }

        route.props = { url: url }

        routeUrlList$.push({
            path: route.path,
            url: url,
            key: menu.key
        })
    }
    routes.push(route)
}

function beforeEach (to, from, next) {
    if (to.matched.length > 0) {
        next()
    } else {
        Message.error('没有相应的权限，请联系管理员！')
    }
}

export const getRouter = (menus, systemCode) => {
    defaultRoute = false

    _.each(menus, menu => menu2route(menu, {
        path: ''
    }, systemCode))

    const router = new Router({ routes })
    router.beforeEach(beforeEach)

    return router
}

export default {
    data () {
        return {
            routeUrlList$
        }
    }
}
