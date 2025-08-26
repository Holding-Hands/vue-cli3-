/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
import Vue from 'vue'
import { Message } from 'element-ui'
import Qs from 'qs'
import config from 'config'

import UAParser from 'ua-parser-js'
const axios = require('axios')
axios.defaults.withCredentials = false
axios.defaults.baseURL = config.baseURL
Vue.prototype.rootUrl = config.baseURL
const CACHE = new Map()
const HEADER = { CACHE: 'X-Cache', QUIET: 'X-Quiet' }

let redirected = false

const { name: browserName } = new UAParser().getBrowser()
axios.interceptors.request.use(config => {
    if (!/(arcgis|7xp3u9)/.test(config.url)) { // arcgis相关请求，不加token
        config.headers.token = localStorage.getItem('token') || ''
    }
    config.headers.token = localStorage.getItem('token') ? localStorage.getItem('token') : '123456'
    return config
})

axios.interceptors.response.use(
    resp => {
        const { code, data, message } = resp.data
        const quiet = resp.config.headers[HEADER.QUIET]
        if (code === 200 || Number(code) > 600 || typeof code != 'number') {
            if (resp.config.method === 'get') {
                const cacheId = resp.config.headers[HEADER.CACHE]
                if (cacheId) {
                    CACHE.set(cacheId, data)
                }
            } else if (!quiet) {

                // Message.success({ message: '操作成功', duration: 2000 })
            }
            return data ? resp.data : resp.data
            // 特殊处理code字段
        } else if (code === 400) { // 需要登录
            if (!redirected) {
                location.href = config.bspURL
            }
            redirected = true
        } else if (code && code < 1000) {
            !quiet && Message.info({ message: message || '数据异常，请稍后再试' })
            return Promise.reject(resp.data)
        } else {
            return Promise.resolve(resp.data)
        }
    }, ({ response }) => {
        const { status, data } = response
        if (typeof eval('handle_' + status) === 'function') {
            eval('handle_' + status)(data)
        } else {
            Message.error({ message: '服务异常，请稍后再试' })
        }
    }
)

const parseReq = (path, method = 'get', params = {}) => {
    const headers = {}
    if (browserName === 'IE') { // ie浏览器强行去除缓存
        params.timeStamp = new Date().getTime()
    }
    if (/^!/.test(path)) {
        if (method === 'get') {
            headers[HEADER.CACHE] = path + Qs.stringify(params)
        }
        // 所有请求均添加静默请求
        headers[HEADER.QUIET] = true
    }
    return [path.replace(/^!/, ''), headers]
}

export const $get = (path, params = {}, server = 'archives') => {
    const [url, headers] = parseReq(path, 'get', params)
    const cacheId = headers[HEADER.CACHE]
    axios.defaults.baseURL = getBaseUrl(server)
    // 调用系统用后服务，忽略token
    if (server == 'scus') {
        axios.defaults.headers.get = { 'ignore-token': true }
    }
    if (cacheId && CACHE.has(cacheId)) {
        return Promise.resolve(CACHE.get(cacheId))
    } else {
        return axios({ url, params, headers })
    }
}

export const $post = (path, data = {}, server = 'archives') => {
    const [url, headers] = parseReq(path, 'post')
    // 调用系统用后服务，忽略token
    if (server == 'scus') {
        axios.defaults.headers.post = Object.assign(axios.defaults.headers.post, { 'ignore-token': true })
    }
    axios.defaults.baseURL = getBaseUrl(server)
    return axios({ url, data: data, method: 'post', headers })
}

export const $put = (path, data = {}, server = 'archives') => {
    const [url, headers] = parseReq(path, 'post')
    // 调用系统用后服务，忽略token
    if (server == 'scus') {
        axios.defaults.headers.post = Object.assign(axios.defaults.headers.post, { 'ignore-token': true })
    }
    axios.defaults.baseURL = getBaseUrl(server)
    return axios({ url, data: data, method: 'post', headers })
}

export const $delete = (path, data = {}, server = 'archives') => {
    const methods = server === 'bims' ? 'delete' : 'post'
    const [url, headers] = parseReq(path, methods)
    // 调用系统用后服务，忽略token
    if (methods === 'post' && server == 'scus') {
        axios.defaults.headers.post = Object.assign(axios.defaults.headers.post, { 'ignore-token': true })
    }
    axios.defaults.baseURL = getBaseUrl(server)
    return axios({ url, data: data, method: methods, headers })
}
function getBaseUrl (name) {
    switch (name) {
    case 'wbw':
        return config.baseURL
    case 'scus':
        return `${config.userBaseURL}/api/v1.0`
    case 'files':
        return config.fileBaseURL
    case 'esms':
        return config.esmsBaseUrl
    case 'bims':
        return config.bimsBaseUrl
    case 'bsps':
        return config.permissionBaseURL
    case 'config':
        return config.configDomain
    case 'archives' :
        return config.archivesUrl
    case 'pollution' :
        return config.pollutionUrl
    case 'pollutionNew':
        return config.pollutionUrlNew
    default:
        return config.baseURL
    }
}
Vue.use({
    install (Vue) {
        Vue.prototype.$get = $get

        Vue.prototype.$post = $post

        Vue.prototype.$put = $put

        Vue.prototype.$delete = $delete
    }
})
