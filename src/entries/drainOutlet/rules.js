/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const drainOutletRules = {
    name: [
        new Rule({ message: '排污口名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    drainOutletType: [
        new Rule({ trigger: 'change', message: '排水口类型不能为空' })
    ],
    emissionLaw: [
        new Rule({ trigger: 'change', message: '排放规律不能为空' })
    ],
    positionDesc: [
        validateTextLength({ required: false, trigger: 'blur', message: '文字最大长度为255', maxLength: 255 })
    ],
    designNumber: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '设计入河排污水量必须为大于0数字' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为10', maxLength: 10 }),
    ],
    realityNumber: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '实际入河排污水量必须为大于0数字' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为10', maxLength: 10 }),
    ],
    designEmissionVolume: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '设计排水量必须为大于0数字' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为10', maxLength: 10 }),
    ],
    note: [
        validateTextLength({ required: false, trigger: 'blur', message: '文字最大长度为255', maxLength: 255 })
    ],
    mnCode: [
        { required: true, message: "接入码(MN号)不能为空！", trigger: "blur" },
    ],
    dischargeScale: {
        max: 8, message: '长度最大为8', trigger: 'blur'
    },
    dischargeCaliber: {
        max: 30, message: '长度最大为30', trigger: 'blur'
    }
}
