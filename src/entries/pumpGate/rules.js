
/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const PumpGateRules = {
    name: [
        new Rule({ message: '泵闸名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    // region: [
    //     new Rule({ message: '所属区划不能为空' })
    // ],
    // watershed: [
    //     new Rule({ message: '所属水系不能为空' })
    // ],
}
