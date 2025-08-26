
export class RiverGate {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [],manageUnit: '',  remarks: '' }) {
        this.name = options.name // 排口名称
        this.code = options.code  // 排口code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.manageUnit = options.manageUnit    //  管理单位
        this.remarks = options.remarks   // 备注
    }
}
