
export class WaterIntake {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [],gateFlow: '', sluiceType: '', remarks: '', waterFactor: '' }) {
        this.name = options.name // 排口名称
        this.code = options.code  // 排口code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.sluiceType = options.sluiceType    // 水闸类型
        this.gateFlow = options.gateFlow    //  过闸流量
        this.remarks = options.remarks   // 备注
        this.waterFactor = options.waterFactor //所属水厂
    }
}
