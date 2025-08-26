
/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const ShantangReservoirRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    region: [
        new Rule({ message: '区域不能为空' }),
    ],
    watershed: [
        new Rule({ message: '水系不能为空' }),
    ],
    positionDesc: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    reservoirStatus: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    totalCapacity: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    floodRegulation: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    catchmentArea: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    designFlood: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    checkFlood: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    normalPool: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    xingliku: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    deadWater: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    deadStorage: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    minimumFlow: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
}
