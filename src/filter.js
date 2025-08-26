/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
import config from 'config'
import _ from "lodash"

export const dc = (key, DCObjectOrName) => {
    return _.get(_.isObject(DCObjectOrName) ? DCObjectOrName : config.DC[DCObjectOrName], key, key)
}

export const df = (msecs, fmt = 'YYYY-MM-DD HH:mm:ss') => {
    return moment(+msecs).format(fmt)
}

export const df2 = (msecs, fmt = 'YYYY/MM/DD HH:mm') => {
    return moment(+msecs).format(fmt)
}

export const dfs = (msecs, timeFilter) => {
    let fmt = ['YYYY/MM/DD HH:00', 'YYYY/MM/DD', 'YYYY/MM'][timeFilter]
    return moment(+msecs).format(fmt)
}

// factor code value
export const fcvToPercent = (value, factorCode, timeFilter) => {
    // 如果是小时数据
    if(timeFilter === 0 && config.DC.FACTORLEVEL[factorCode + 'ph']){
        factorCode += 'ph'
    }
    let max = _.last(config.DC.FACTORLEVEL[factorCode])[1]
    let per = value / max
    if(per > 1){
        return '100%'
    } else {
        return parseInt(value / max * 100) + '%'
    }
}

export const fcvToColor = (value, factorCode, timeFilter) => {
    let color = ''
    // 如果是小时数据
    if(timeFilter === 0 && config.DC.FACTORLEVEL[factorCode + 'ph']){
        factorCode += 'ph'
    }
    config.DC.FACTORLEVEL[factorCode].map((arr, index) => {
        if (_.inRange(value, ...arr)) {
            color = config.DC.LEVELCOLOR[index]
        }
    })
    // 到这里 color 没填值说明超出字典预设，取最大颜色等级
    if (!color) {
        let len = config.DC.FACTORLEVEL[factorCode].length
        color = config.DC.LEVELCOLOR[ len - 1]
    }
    return color
}

export const contrastColor = (() => { // 仅支持#开头的颜色格式
    const palette = {}
    return color => {
        if(!palette[color]) {
            const hex = color.replace(/#/, '')
            const [ r, g, b ] = [ parseInt(hex.substr(0, 2), 16), parseInt(hex.substr(2, 2), 16), parseInt(hex.substr(4, 2), 16) ]
            const contrast = 0.5 <= [ 0.299 * r, 0.587 * g, 0.114 * b ].reduce((a, b) => a + b) / 255 ? 'black' : 'white'
            palette[color] = contrast
        }
        return palette[color]
    }
})()

export const percentColor = (percent) => {
    let length = config.DC.LEVELCOLOR.length - 1
    let index = Math.ceil(percent / (100 / length)) - 1
    return config.DC.LEVELCOLOR[index]
}

/**
 * 
 * @param {Array} arr: 树形数组
 * @param {String} child: 树形子节点的 key 值
 * @param {String} key: 树形级别的默认 key 值
 */

export const transFromTree = (arr, child, key = 'level') => {
    let ret = []
    let count = 0
    function recursion(arr, child, key) {
        arr.forEach((item, index) => {
            ret.push({
                ...item,
                [key]: count
            })
            if (item[child] && item[child].length > 0) {
                count++
                recursion(item[child], child, key)
            } else {
                if(index + 1 === arr.length){
                    count--
                }
            }
        })
    }
    recursion(arr, child, key)
    
    return ret
}