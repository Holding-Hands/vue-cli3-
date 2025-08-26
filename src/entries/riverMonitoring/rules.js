/*
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-15 14:33:36
 * @LastEditors: admin
 */
/**
 * 河道整治监测点表单校验
 * @type {{lakeAreaSum: Rule[], waterDeep: Rule[], watershedName: Rule[], region: Rule[], watershedCode: Rule[]}}
 */
import Rule, { validateNumber, validateTextLength } from "../common"
import { validateForwardRecitation } from "entries/common"

export const RiverMonitoringRules = {
    name: [
        new Rule({ message: '名称不能为空' }),
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    controlLevel: [
        new Rule({ message: '控制级别不能为空' })
    ],
    sectionType: [
        new Rule({ message: '水体类型不能为空' })
    ],
    stationType: [
        new Rule({ message: '站点类型不能为空' })
    ],
    position: [
        new Rule({ required: true, message: "经纬度不能为空！", trigger: "blur" }),
        // {
        //     validator: (rule, value, callback, source, options) => {
        //         if (value == '' || value == null) callback()
        //         if(value.length == 3) {
        //             if(Number(value[0]) == 0 && Number(value[1]) == 0){
        //                 callback(new Error('经纬度不能为空！'))
        //             }
        //             if(Number(value[0]) == 0) {
        //                 callback(new Error('纬度不能为空！'))
        //             }
        //             if(Number(value[1]) == 0) {
        //                 callback(new Error('经度不能为空！'))
        //             }
        //         }else {
        //             callback()
        //         }
        //     },
        //     trigger: "change"
        // }
    ],
    monitorUnit: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    positionDesc: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
    ],
    protectionPerson: [
        validateTextLength({ required: false, trigger: 'blur', message: '最大长度为50', maxLength: 50 })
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
    // latitude: [
    //     new Rule({ required: true, message: "纬度不能为空！", trigger: "blur" }),
    //     {
    //         validator: (rule, value, callback, source, options) => {
    //             if (value == '' || value == null) {
    //                 callback()
    //             }
    //             if (!/^\d+(\.\d+)?$/.test(value) || Number(value) > 90 || Number(value) < 0){
    //                 callback(new Error('请输入合法的维度值'))
    //             } else {
    //                 callback()
    //             }
    //         },
    //         trigger: "change"
    //     }
    // ],
}
