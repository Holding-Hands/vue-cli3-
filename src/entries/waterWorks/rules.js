/*
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-09 16:52:45
 * @LastEditors: admin
 */
/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const WaterWorksRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    remarks: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    positionDesc: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    // 环保部门
    protectDeptment: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    // 处理工艺
    treatmentProcess: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    //  供水范围
    waterSupplyRange: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    //  环保负责人
    protectionPerson: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    // 法定代表
    legalRepresentative: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    // 统一信用代码
    creditCode: [
        {
            validator: (rule, value, callback, source, options) => {
                if (value == '' || value == null) callback()
                // 统一信用代码
                const regExp1 = /^[^_IOZSVa-z\W]{2}\d{6}[^_IOZSVa-z\W]{10}$/g
                if (!regExp1.test(value)) {
                    callback(new Error('请输入合法统一信用代码'))
                } else {
                    callback()
                }
            },
            trigger: "change"
        }
    ],
    designScale: [
        new Rule({ required: false, trigger: 'blur', message: '设计规模只能是数字' }, (rule, value, callback) => {
            if(value) {
                if (!(/^[0-9]+$/.test(value))) {
                    callback(new Error('设计规模只能是数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    throughput: [   // 生产处理能力
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                // let reg = /(^[0-9]{1,3}$)|(^[0-9]{1,3}[\.]{1}[0-9]{2}$)/  // 请输入3位整数，或者3位整数小数点2位
                let reg = /(^[0-9]{1,3}$)|(^[0-9]{1,3}[\.]{1}[0-9]{0,}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    protectionIphone: [{
        validator: (rule, value, callback, source, options) => {
            if (value == '' || value == null) callback()
            // 校验移动手机号
            const regExp1 = /^1(3|4|5|6|7|8|9)\d{9}$/
            if (!regExp1.test(Number(value)) && Number(value) != 0) {
                callback(new Error('请输入合法联系方式'))
            } else {
                callback()
            }
        },
        trigger: "change"
    }],
    protectionFax: [{   // 传真
        validator: (rule, value, callback, source, options) => {
            if (value == '' || value == null) callback()
            // 传真
            const regExp1 = /^(\d{3,4}-)?\d{7,8}$/
            if (!regExp1.test(Number(value)) && Number(value) != 0) {
                callback(new Error('请输入合法传真'))
            } else {
                callback()
            }
        },
        trigger: "change"
    }],
}
