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

export const pumpingStationRules = {
    name: [
        new Rule({ message: '泵站名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    remarks: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ],
    projectScale: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    totalInstalledPower: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,15}$)|(^[0-9]{0,15}[\.]{1}[0-9]{0,2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入整数或带两位小数的数字'))
                } else {
                    callback()
                }
                // if (!(/^[0-9]+$/.test(value))) {
                //     callback(new Error('总装机功率只能是数字'))
                // } else {
                //     callback()
                // }
            }else {
                callback()
            }
        }),
    ],
    installedFlow: [
        new Rule({ required: false, trigger: 'blur', message: '请输入整数或带两位小数的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{0,2}$)/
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
