/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
/**
 * 页面类型参数约束
 * @constructor()
 * @param pageFlag {Number} 1: table 2: form
 * @param addPageFlag {Number} 1: add 2: edit
 * @param query {Object} 页面附件参数
 */
import { isNumber } from "script/utils/validate"

export class PageInfo {
    constructor (options = { pageFlag: 1, addPageFlag: 1, query: {} }) {
        this.pageFlag = options.pageFlag
        this.query = options.query
        this.addPageFlag = options.addPageFlag
    }
}

/**
 * 表单校验类
 * @param required {Boolean} 是否必填
 * @param trigger {String} 触发方式
 * @param message {String} 提示语
 * @param validator {void} 回调函数
 */
export default class Rule {
    constructor ({ required = true, trigger = 'blur', message = '' }, validator) {
        this.required = required
        this.trigger = trigger
        this.message = message
        if (validator) {
            this.validator = validator
        }
    }
}
/**
 * 数字类型规则
 * @param props
 * @return {Rule}
 */
export function validateNumber (props = { required: true, trigger: 'blur', message: '请输入合法的数字' }) {
    return new Rule({ required: props.required, trigger: props.trigger, message: props.message }, (rule, value, callback) => {
        if (!isNumber(value)) {
            callback(new Error(props.message))
        } else {
            callback()
        }
    })
}

/**
 * 数字类型规则
 * @param props
 * @return {Rule}
 */
export function validateForwardRecitation (props = { required: true, trigger: 'blur', message: '请输入合法的数字' }) {
    return new Rule({ required: props.required, trigger: props.trigger, message: props.message }, (rule, value, callback) => {
        if (!isNumber(value)) {
            callback(new Error(props.message))
        }else if (Number(value) < 0) {
            callback(new Error('请输入大于0的数字'))
        } else {
            callback()
        }
    })
}

/**
 * 文本长度规则
 * @param props
 * @return {Rule}
 */
export function validateTextLength (props = { required: true, trigger: 'blur', message: '文字最大长度为255', maxLength: 255 }) {
    return new Rule({ required: props.required, trigger: props.trigger, message: props.message }, (rule, value, callback) => {
        if (value) {
            if (value.length > props.maxLength) {
                callback(new Error(props.message))
            } else {
                callback()
            }
        }else {
            callback()
        }
    })
}

/**
 * 数字长度规则
 * @param props
 * @return {Rule}
 */
export function validateNumberLength (props = { required: true, trigger: 'blur', message: '文字最大长度为10' }) {
    return new Rule({ required: props.required, trigger: props.trigger, message: props.message }, (rule, value, callback) => {
        if (value) {
            if (value.length > 10) {
                callback(new Error(props.message))
            } else {
                callback()
            }
        }else {
            callback()
        }
    })
}