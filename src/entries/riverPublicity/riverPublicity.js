
export class RiverPublicity {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [], riverLength: '', deviceFlag: 1, pic: [] }) {
        this.name = options.name // 名称
        this.code = options.code  // code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.riverLength = options.riverLength    // 河长
        this.deviceFlag = options.deviceFlag   // 是否关联设备
        this.pic = options.pic  // 图片
    }
}
