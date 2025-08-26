
export class OverflowPort {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [], riverLength: '', deviceFlag: 1, CODconcentration: '', sewageFactory: '', aboutVideos: '' }) {
        this.name = options.name // 名称
        this.code = options.code  // code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.riverLength = options.riverLength    // 河长
        this.deviceFlag = options.deviceFlag   // 是否关联设备
        this.CODconcentration = options.CODconcentration, // 出水COD浓度
        this.overflowPeak = options.overflowPeak, // 触发溢流峰值
        this.protectionPerson = options.protectionPerson, // 环保负责人
        this.protectionIphone = options.protectionIphone, // 环保负责人电话
        this.protectionFax = options.protectionFax   // 传真
        this.sewageFactory = options.sewageFactory   //污水厂
        this.aboutVideos = options.aboutVideos  // 关联视频
    }
}
