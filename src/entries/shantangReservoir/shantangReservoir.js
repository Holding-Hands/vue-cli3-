
export class ShantangReservoir {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [],gateFlow: '', sluiceType: '', remarks: '', waterFactor: '', totalCapacity: '', floodRegulation: '', catchmentArea: '', designFlood: '', checkFlood: '', normalPool: '', xingliku: '',deadWater: '', deadStorage: '', minimumFlow: '', reservoirStatus: '', adjustWay: '', waterType: '' }) {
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
        this.totalCapacity = options.totalCapacity   // 总容量
        this.floodRegulation = options.floodRegulation  //调洪库容
        this.catchmentArea = options.catchmentArea  // 集水面积
        this.designFlood = options.designFlood  // 设计洪水
        this.checkFlood = options.checkFlood // 校验洪水位
        this.normalPool = options.normalPool  // 正常蓄水位
        this.xingliku = options.xingliku  // 兴利库容
        this.deadWater = options.deadWater // 死水位
        this.deadStorage = options.deadStorage  //  死库容
        this.minimumFlow = options.minimumFlow // 最小下泄流量：
        this.reservoirStatus = options.reservoirStatus   // 水库现状
        this.adjustWay = options.adjustWay  // 水库调节方式：
        this.waterType = options.waterType  // 水体类型
    }
}
