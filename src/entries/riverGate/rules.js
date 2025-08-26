/*
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-03 15:32:16
 * @LastEditors: admin
 */

/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const RiverGateRules = {
    name: [
        new Rule({ message: '拦河闸名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    remarks: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    manageUnit: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    // region: [
    //     new Rule({ message: '所属区划不能为空' })
    // ],
    // watershed: [
    //     new Rule({ message: '所属水系不能为空' })
    // ],
}
