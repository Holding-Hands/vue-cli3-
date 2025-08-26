
/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const SluiceRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    remarks: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    sluiceType: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    gateFlow: [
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
