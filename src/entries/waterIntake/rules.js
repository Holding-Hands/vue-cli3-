
/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const WaterIntakeRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    remarks: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    gateFlow: [
        new Rule({ required: false, trigger: 'blur', message: '过闸流量只能是数字' }, (rule, value, callback) => {
            if(value) {
                if (!(/^[0-9]+$/.test(value))) {
                    callback(new Error('过闸流量只能是数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ]
}
