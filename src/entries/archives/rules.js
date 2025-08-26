/**
 * @Description: 表单校验规则
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
import Rule from "../common"
import { validateForwardRecitation, validateNumber, validateNumberLength, validateTextLength } from "entries/common"

/**
 * 河流表单校验
 * @type {Array}
 */
export const riverBaseArchivesRules = {
    watershedName: [
        new Rule({ message: '流域名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    region: [
        new Rule({ message: '所属区划不能为空' })
    ],
    length: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '长度必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    runoff: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '平均径流量必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    drySeasonNum: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '枯水期流量必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    leftNumber: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '左岸支流数量必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    rightNumber: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '右岸支流数量必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    avgWidth: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '河面平均宽度必须为大于0的数字' }),
    ],
    areaNum: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '流域(汇水)面积必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    parentWatershed: [
        new Rule({ message: '上级流域不能为空' })
    ],
}
/**
 * 湖泊表单校验
 * @type {Array}
 */
export const lakeBaseArchivesRules = {
    watershedName: [
        new Rule({ message: '流域名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    parentWatershed: [
        new Rule({ message: '上级流域不能为空' })
    ],
    region: [
        new Rule({ message: '所属区划不能为空' })
    ],
    lakeAreaSum: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '湖泊总面积必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    waterDeep: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '平均水深必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ]
}
/**
 * 水库表单校验
 * @type {Array}
 */
export const reservoirArchivesRules = {
    watershedName: [
        new Rule({ message: '流域名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    region: [
        new Rule({ message: '所属区划不能为空' })
    ],
    parentWatershed: [
        new Rule({ message: '上级流域不能为空' })
    ],
    pondingAreaNumber: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '集水面积必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    sumCapacity: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '总库容必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    dispatchCapacity: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '调洪库容必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    desginHeight: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '设计洪水位必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    verifyHeight: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '校验洪水位必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    normalHeight: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '正常蓄水位必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    buildCapacity: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '兴利库容必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    dieCapacity: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '死库容必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    dieHeight: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '死水位必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    littleFlow: [
        validateForwardRecitation({ required: false, trigger: 'blur', message: '最小下泄流量必须为大于0的数字' }),
        validateNumberLength({ required: false, trigger: 'blur', message: '最大长度为10' }),
    ],
    reservoirStatus: [
        validateTextLength({ required: false, trigger: 'blur', message: '文字最大长度为100', maxLength: 100 })
    ],
    address: [
        validateTextLength({ required: false, trigger: 'blur', message: '文字最大长度为50', maxLength: 50 })
    ]
}
