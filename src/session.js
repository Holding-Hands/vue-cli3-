import { $get, $post } from 'api'
import { getRouter, menus as allMenus } from 'route'
import config from 'config'
import QS from 'query-string'
import _ from 'lodash'
import { getRegionData, getWateredData } from "script/api" // 水系和区域请求地址

export const session$ = {
    token: '',
    menus: [],
    hideMenus: false
}
export const checkSession$ = () => {
    window.localStorage.removeItem('basin')
    window.localStorage.removeItem('area')
    initConfig()
    getMenuConfig() // 获取流域 区域 网格配置
    return new Promise(resolve => {
        const uriSplit = decodeURI(location.href).split('?token=')
        const route = getRouter(allMenus)
        const [href, search] = location.href.split('?')
        const { hideMenus } = QS.parse(search)
        Object.assign(session$, { hideMenus: hideMenus === 'true' })
        // 存在token
        if (uriSplit[1]) {
            const token = uriSplit[1]
            Object.assign(session$, { token })
            localStorage.setItem('token', token)
            location.href = uriSplit[0]
        }
        $get('/v1/cs/configs?dataId=app&group=basic-information-manager-server', {}, 'config').then(res => {
            if (Object.keys(res).length > 0) {
                window.ENV.sysConfig.regionCode = res.region ? res.region : ''
                window.ENV.sysConfig.basinCode = res.watershed ? res.watershed : ''
            }
            const token = uriSplit[1] ? uriSplit[1] : (localStorage.getItem('token') && localStorage.getItem('token') != 'null') ? localStorage.getItem('token') : '123456'
            if (config.innerNet) {
                Object.assign(session$, { token })
                localStorage.setItem('token', token)
                Object.assign(session$, { menus: allMenus }, { hideMenus: hideMenus === 'true' })
                resolve(route)
            } else {
                const [href, search] = location.href.split('?')
                const { hideMenus } = QS.parse(search)
                Object.assign(session$, { hideMenus: hideMenus === 'true' })
                if (token) {
                    Object.assign(session$, { token })
                    localStorage.setItem('token', token)
                    $post(`${config.permissionBaseURL}/api/v1.0/permissions/systemMenus`, { systemCode: 'wgmsBaseWeb' }, 'bsps').then(resp => {
                        const menus = resp.data.entries
                        if (menus && menus.length > 0) {
                            Object.assign(session$, { menus: allMenus })
                            resolve(getRouter(allMenus))
                        } else {
                            Object.assign(session$, { menus: allMenus })
                            resolve(getRouter(allMenus))
                        }
                    })
                } else {
                    $post(`${config.permissionBaseURL}/api/v1.0/permissions/systemMenus`, { systemCode: 'wgmsBaseWeb' }, 'bsps').catch(({ code }) => {
                        // 没有权限但是不做权限
                        if (code === 201) {
                            Object.assign(session$, { menus: allMenus })
                            resolve(getRouter(allMenus))
                        }
                    })
                }
            }
        })
    })
}

function dealMenus (menus, fullMenu = allMenus, first = true) {
    menus.forEach((item, index) => {
        const fullItem = _.find(fullMenu, ['key', item.key])
        // if (first) {
        //     item.icon = _.find(allMenus, ['key', item.key]).icon
        // }
        if (fullItem === undefined) {
            console.warn('找不到这个菜单：', item.key)
            return false
        }
        if (fullItem.meta) {
            item.meta = fullItem.meta
        }
        if (item.subs && item.subs.length === 0) { // 删除subs字段
            menus[index] = _.omit(item, ['subs'])
        } else if (item.subs) {
            const childMenu = item.subs[0]
            first && childMenu.subs && childMenu.subs.length > 0 && (item.hasGroup = true)
            dealMenus(item.subs, fullItem.subs, false)
        }
    })
}

/**
 * 初始化配置
 */
export const initConfig = async () => {
    const res = await $get('/config/systemConfig/list', {}, 'wbw') || {}
    const obj = res.find(item => item.code === "006")
    window.MAP_CENTER = JSON.parse(obj.data).centerConfig.center.map(item => Number(item)) || [30, 120]
    window.MAP_CRS = JSON.parse(obj.data).centerConfig.crs
}
/**
 * 获取流域 区域 网格配置
 */
export const getMenuConfig = async (isReturn) => {
    const res = await $get('/config/menuConfig/user', {
        offset: 0,
        limit: 10
    }, 'wbw') || {}
    if (!res.menuConfigDetailList) return
    const currentList = res.menuConfigDetailList.filter(item => item.code === '008')
    if (currentList.length) {
        const currData = JSON.parse(currentList[0].data)
        const staticMenu = [
            { label: 'area', value: "区域", key: 1, show: false, api: getRegionData },
            { label: 'basin', value: '流域', key: 0, show: false, api: getWateredData },
            // { label: '网格', value: 2, show: false },
            // {
            //     label: '站点',
            //     value: 3,
            //     show: false
            // }
        ]
        staticMenu.forEach((item => {
            item.show = !!currData[item.key]
        }))
        window.localStorage.setItem('menuConfig', JSON.stringify(staticMenu))
        if (isReturn) return staticMenu
    }
}

export default {
    data () {
        return {
            session$
        }
    }
}
