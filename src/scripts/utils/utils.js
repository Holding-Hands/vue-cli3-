/**
 * @Description: 工具类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
import Vue from 'vue'
import { $get } from "../../api"
import { getMenuConfig } from '../../session'
/**
 * 获取所有的因子列表
 */
export const getAllFactors = () => {
    const url = "/factor/factorGroup/queryFactorIndex"
    const resp = $get(url, {}, "wbw")
    if (resp) {
        window.localStorage.setItem('allFactors', JSON.stringify(resp))
    }
    return resp
}
/**
 * 获取流域 区域 网格配置
 */
export const getStorageMenuConfig = async () => {
    const currMenu = JSON.parse(window.localStorage.getItem('menuConfig') || '')
    if (currMenu) return currMenu
    else {
        return await getMenuConfig(true)
    }
}
/**
 * @description: 删除对象中的无用属性
 * @param {type}
 * @return:
 */
export const cleanObj = (obj) => {
    const propNames = Object.getOwnPropertyNames(obj)
    for (let i = 0; i < propNames.length; i++) {
        const propName = propNames[i]
        if (obj[propName] === null || obj[propName] === undefined) {
            delete obj[propName]
        }
    }
}
/**
 * 获取offsetTop
 * @param {Element} elem
 */
export const offsetTop = function (elem) {
    var top = elem.offsetTop
    var parent = elem.offsetParent
    while (parent) {
        top += parent.offsetTop
        parent = parent.offsetParent
    }
    return top
}
/**
 * 获取offsetLeft
 * @param {Element} elem
 */
export const offsetLeft = function (elem) {
    var left = elem.offsetLeft
    var parent = elem.offsetParent
    while (parent) {
        left += parent.offsetLeft
        parent = parent.offsetParent
    }
    return left
}
/**
 * 树形结构线性化
 * @param {Object} tree
 */
export const vtreeToList = function (tree) {
    let queen = []
    const out = []
    queen = queen.concat(tree)
    while (queen.length) {
        const first = queen.shift()
        delete first.code
        delete first.parentId
        first.name = first.label
        delete first.label
        delete first.posCode
        if (first.children) {
            queen = queen.concat(first.children)
            delete first.children
        }

        out.push(first)
    }
    return out
}
/**
 * 查询公共代码
 * @param categoryStr {String} 代码分类
 */
export const queryCode = function (categoryStr) {
    console.log(Vue.prototype.$code)
    const tempCode = Vue.prototype.$code
    let code = ''
    let id = ''
    console.log(tempCode)
    tempCode.forEach((item, index) => {
        if (index.includes(categoryStr)) {
            code = item.code
            id = item.id
        }
    })
    return { code, id }
}
/**
 * 查询公共代码
 * @param code
 * @returns {Promise<Array>}
 */
export const queryCommonCode = async function (code, server = 'bims') {
    const codeData = {}
    const hasNoTempCode = []
    const result = []
    for (let i = 0; i < code.length; i++) {
        codeData[code[i]] = []
        const currentCodeData = window.localStorage.getItem(code[i])
        if (currentCodeData && currentCodeData !== "[]") {
            codeData[code[i]] = JSON.parse(currentCodeData)
        } else {
            hasNoTempCode.push(code[i])
        }
    }
    const codeStr = Array.isArray(code) && hasNoTempCode.length > 0 ? hasNoTempCode.join(',') : ''
    let promise = []
    if (codeStr) {
        promise = await Vue.prototype.$get(`/commonCode/queryCommonCode`, { categoryCodes: codeStr }, server)
        promise.forEach((item) => {
            window.localStorage.setItem(item.code, JSON.stringify(item.dates))
        })
    }
    for (let i = 0; i < code.length; i++) {
        const currentCodeData = window.localStorage.getItem(code[i])
        try {
            result[i] = { code: code[i] + '', dates: currentCodeData ? JSON.parse(currentCodeData) : [] }
        } catch (e) {
            result[i] = { code: code[i] + '', dates: [] }
        }
    }
    return result
}
/**
 * 处理公共代码数据格式
 * @param res
 * @returns {Array}
 */
export const dealCommonCode = function (res) {
    const arr = []
    if (res[0].dates) {
        res[0].dates.forEach((item, index) => {
            arr.push({ value: item.code, label: item.name })
        })
    }
    return arr
}

/**
 * 数组去重
 * @param array
 * @returns {*}
 */
export const unique = (array) => {
    const obj = {}
    return array.filter((item, index, array) => {
        /* eslint-disable */
        return obj.hasOwnProperty(typeof item + item) ? false : (obj[typeof item + item] = true)
    })
}

/**
 * 对象数据去重
 * @param arr
 * @param prop
 * @return {*}
 */
export const filterRepeat = function (arr, prop) {
    return arr.filter(function (element, index, self) {
        return self.findIndex(el => el[prop] == element[prop]) === index
    })
}

/**
 * 对象数组的去重
 * @param array
 * @param label
 * @returns {Array}
 */
export const uniqueArrObj = (array, label) => {
    let result = {}
    const labelField = label
    let finalResult = []
    for (let i = 0; i < array.length; i++) {
        result[array[i].id] = array[i]
    }
    for (const item in result) {
        finalResult.push(result[item])
    }
    return finalResult
}
/**
 * 节流函数
 * @param fn
 * @param delay
 * @return {Function}
 */
export const throttle = function (fn, t) {
    let last
    let timer
    let interval = t || 500
    return function () {
        let args = arguments
        let now = +new Date()
        if (last && now - last < interval) {
            clearTimeout(timer)
            timer = setTimeout(() => {
                last = now
                fn.apply(this, args)
            }, interval)
        } else {
            last = now
            fn.apply(this, args)
        }
    }
}
/**
 * 函数防抖
 */
export const debounce = function (fn, t) {
    let timer = null
    return function () {
        let context = this,
            args = arguments
        timer && clearTimeout(timer)
        timer = setTimeout(function () {
            fn.apply(context, args)
        }, t)
    }
}

/**
 * 判断是否为json格式
 * @param str
 * @return {boolean}
 */
export const isJSON = function (data) {
    if (typeof data == 'string') {
        try {
            const obj = JSON.parse(data);
            if (typeof obj == 'object' && obj) {
                return true
            } else {
                return false
            }
        } catch (e) {
            return false
        }
    }

}
/**
 * 查询节点信息（包含当前节点和父级信息）
 * @param list <Array<any>> 集合
 * @param nodeValue  <string>
 * @param field  <string>
 * @param children <string>
 * @return {{node: null, parentNode: null}}
 */
export const findParentNode = (listValue = [], nodeValue = '', field = 'id', children = 'children') => {
    const list = _.cloneDeep(listValue);
    let parentNode = null;
    let node = null;
    let level = 1
    const getNode = (json, nodeValue, field) => {
        for (let i = 0; i < json.length; i++) {
            if (json[i][children] && Array.isArray(json[i][children]) && json[i][children].length) {
                parentNode = json[i];
            }
            if (node) {
                break;
            }
            let obj = json[i];
            /*if (!obj || !obj[field]) {
                continue;
            }*/
            if (obj[field] == nodeValue) {
                node = obj;
                break;
            }
            if (json[i][children] && Array.isArray(json[i][children]) && json[i][children].length) {
                parentNode = obj;
                level++
                getNode(obj[children], nodeValue, field);
            }
        }
        if (!node) parentNode = null;
    }
    getNode(list, nodeValue, field)
    return {
        parentNode: level !== 1 ? parentNode : { orgId: '-1', orgName: "无上级组织" },
        node
    }
}

/**
 * 树筛选
 * @param tree
 * @param func
 * @return {*}
 */
export const treeFilter = (tree, func) => {
    return tree.map(node => ({ ...node })).filter(node => {
        node.children = node.children && treeFilter(node.children, func)
        return func(node) || (node.children && node.children.length)
    })
}