/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const OverflowPortRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    overflowPeak: [
        new Rule({ required: false, trigger: 'blur', message: '只能是数字' }, (rule, value, callback) => {
            if(value) {
                if (!(/^[0-9]+$/.test(value))) {
                    callback(new Error('只能是数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    CODconcentration: [
        new Rule({ required: false, trigger: 'blur', message: '只能是数字' }, (rule, value, callback) => {
            if(value) {
                if (!(/^[0-9]+$/.test(value))) {
                    callback(new Error('只能是数字'))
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
    // 视频链接
    aboutVideos: [{
        validator: (rule, value, callback, source, options) => {
            if (value == '' || value == null) callback()
            // 传真
            const regExp1 = /^((http|https):\/\/)?(([A-Za-z0-9]+-[A-Za-z0-9]+|[A-Za-z0-9]+)\.)+([A-Za-z]+)[/\?\:]?.*$/
            if (!regExp1.test(value)) {
                callback(new Error('请输入合法链接'))
            } else {
                callback()
            }
        },
        trigger: "change"
    }],
    positionDesc: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为255', maxLength: 255 })
    ]
}
