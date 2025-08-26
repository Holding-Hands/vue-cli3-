/*
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-15 14:33:36
 * @LastEditors: admin
 */

/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const PortTerminalRules = {
    name: [
        new Rule({ message: '港口码头名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    remarks: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    lakeLen: [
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
    ]
}
