/**
 * 排污口表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"
import { commonApi } from 'script/api'
import { $post } from 'src/api.js'

// 机组信息
export const IdsMachineUnitsRules = {
    name: [
        new Rule({ required: true, trigger: 'blur', message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    // code: [
    //     new Rule({ required: true, trigger: 'blur', message: '编码不能为空' }),
    // ],
    code: [
        new Rule({ required: true,trigger: 'blur', message: '编码不能为空' }),
        new Rule({ required: true, trigger: 'blur', message: '编码只能是数字、字母、下划线' }, (rule, value, callback) => {
            if (!(/^[A-Za-z0-9_]+$/.test(value))) {
                callback(new Error('代码只能是数字、字母、下划线'))
            } else {
                callback()
            }
        }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 }),
        {
            validator: (rule, value, callback, source, options) => {
                if (value != "" && value != null) {
                    $post(commonApi.uniqueApi, {
                        prefix: 'facilities',
                        // component: this.ruleType === 'IdsMachineUnitsRules' ? 'IdsMachineUnit' : 'IdsGateHole',
                        component: 'IdsMachineUnit',
                        params: { code: value }
                    }).then(response => {
                        if (!response) {
                            console.log(response)
                            return callback(new Error('该编码已经存在'))
                        } else {
                            callback()
                        }
                    })
                } else {
                    callback()
                }
            },
            trigger: "blur"
        },
    ],
    drainFlow: [   // 排涝流量
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    power: [   // 装机功率
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    waterFlow: [   // 配水流量
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    pumpNum: [   // 水泵数量（台）
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    designLift: [   // 设计扬程（m）
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
}
// 闸孔特征值
export const IdsGateHolesRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 })
    ],
    code: [
        new Rule({ required: true,trigger: 'blur', message: '编码不能为空' }),
        new Rule({ required: true, trigger: 'blur', message: '编码只能是数字、字母、下划线' }, (rule, value, callback) => {
            if (!(/^[A-Za-z0-9_]+$/.test(value))) {
                callback(new Error('代码只能是数字、字母、下划线'))
            } else {
                callback()
            }
        }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为20', maxLength: 20 }),
        {
            validator: (rule, value, callback, source, options) => {
                if (value != "" && value != null) {
                    $post(commonApi.uniqueApi, {
                        prefix: 'facilities',
                        component: 'IdsGateHole',
                        params: { code: value }
                    }).then(response => {
                        if (!response) {
                            console.log(response)
                            return callback(new Error('该编码已经存在'))
                        } else {
                            callback()
                        }
                    })
                } else {
                    callback()
                }
            },
            trigger: "blur"
        },
    ],
    width: [   // 闸孔宽度（m）
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    flow: [   // 过闸流量
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    holeNum: [   // 闸孔数
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    designFloodStd: [   // 设计洪水标准
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    // infoDeadline: [   // 资料截止日期
    //     new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
    //         if(value) {
    //             let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
    //             if (!(reg.test(value))) {
    //                 callback(new Error('请输入正确的数字'))
    //             } else {
    //                 callback()
    //             }
    //         }else {
    //             callback()
    //         }
    //     }),
    // ],
    calibrationFloodStd: [   // 校核洪水标准（年）
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
    diversionPower: [   // 水闸引水能力
        new Rule({ required: false, trigger: 'blur', message: '请输入正确的数字' }, (rule, value, callback) => {
            if(value) {
                let reg = /(^[0-9]{0,}$)|(^[0-9]{0,}[\.]{1}[0-9]{2}$)/
                if (!(reg.test(value))) {
                    callback(new Error('请输入正确的数字'))
                } else {
                    callback()
                }
            }else {
                callback()
            }
        }),
    ],
}
