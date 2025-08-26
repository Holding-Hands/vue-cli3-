/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const RiverPublicityRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    riverLength: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    positionDesc: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
}
