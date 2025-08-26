/**
 * 校验方法
 */

import {$post} from "../../api";
import {commonApi} from "../api";

/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal (path) {
    return /^(https?:|mailto:|tel:)/.test(path)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUsername (str) {
    return str.length <= 4
}

/**
 * @param {string} url
 * @returns {Boolean}
 */
export function validURL (url) {
    const reg = new RegExp('/^(https?|ftp):' +
        '\\/\\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)' +
        '(\\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\\.)*[a-zA-Z0-9-]+\\' +
        '.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)' +
        '*(\\/($|[a-zA-Z0-9.,?\'\\\\+&%$#=~_-]+))*$/')
    return reg.test(url)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validLowerCase (str) {
    const reg = /^[a-z]+$/
    return reg.test(str)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUpperCase (str) {
    const reg = /^[A-Z]+$/
    return reg.test(str)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validAlphabets (str) {
    const reg = /^[A-Za-z]+$/
    return reg.test(str)
}

/**
 * @param {string} email
 * @returns {Boolean}
 */
export function validEmail (email) {
    const reg = new RegExp('^([A-Za-z0-9_\\-\\.])+\\@([A-Za-z0-9_\\-\\.])+\\.([A-Za-z]{2,4})$')
    return reg.test(email)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function isString (str) {
    if (typeof str === 'string' || str instanceof String) {
        return true
    }
    return false
}

/**
 * @param {Array} arg
 * @returns {Boolean}
 */
export function isArray (arg) {
    if (typeof Array.isArray === 'undefined') {
        return Object.prototype.toString.call(arg) === '[object Array]'
    }
    return Array.isArray(arg)
}

/**
 * 校验是否是数字类型（除空）
 * @param value {string | Number}
 * @return {boolean}
 */
export function isNumber (value) {
    if (value == '' || value == null) {
        return true
    }
    const regExp = /^[0-9]*$/
    const obj = Number(value)
    return typeof obj === 'number' && !isNaN(obj)
}

/**
 * 校验代码的唯一性校验
 * @param data
 * @return {Promise<void>}
 * @constructor
 */
export const UniqueCheck = async (data) => {
    const res = await $post(commonApi.uniqueApi, { ...data } )
    return res
}
