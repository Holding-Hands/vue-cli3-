
export class RowIrrigation {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [],manageUnit: '', remarks: '',deviceFlag: 1, pic: [], inoutRiver: [] }) {
        this.name = options.name // 名称
        this.code = options.code  // code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.manageUnit = options.manageUnit    // 管理单位
        this.remarks = options.remarks   // 备注
        this.deviceFlag = options.deviceFlag   // 是否关联设备
        this.pic = options.pic
        this.inoutRiver = options.inoutRiver  // 
    }
}
