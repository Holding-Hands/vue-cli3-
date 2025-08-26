
/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 *//**
 *  排污口
 */
export class DrainOutlet {
    constructor (options = { name: '', code: '', designEmissionVolume: '', emissionLaw: '', emissionMode: [], disposalDestination: '', sewageTreatmentPlant: '', description: '', deviceFlag: 1, pic: [], note: '', relevanceDevice: 1, designNumber: '', realityNumber: '', mnCode: [], emissionWay: '', scale: 1, waterFunctional: '', region: '', watershed: '', drainOutletType: '', positionDesc: '', position: [], acceptWatershed: '', enterWaterWay: '', dischargeCaliber: '', dischargeScale: '' }) {
        this.name = options.name // 排口名称
        this.code = options.code  // 排口code
        this.waterFunctional = options.waterFunctional // 水功能区
        this.designEmissionVolume = options.designEmissionVolume // 设计排水量
        this.description = options.description // 描述
        this.deviceFlag = options.deviceFlag // 是否关联设备
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.acceptWatershed = options.acceptWatershed // 接受水体
        this.drainOutletType = options.drainOutletType // 排水口类型
        this.enterWaterWay = options.enterWaterWay // 排水方式
        this.scale = options.scale   // 是否为排水口
        this.mnCode = options.mnCode  // mn号
        this.relevanceDevice = options.relevanceDevice //
        this.sewageType = options.sewageType // 污水类型
        this.disposalDestination = options.disposalDestination // 排放去向
        this.sewageTreatmentPlant = options.sewageTreatmentPlant // 污水厂
        this.emissionLaw = options.emissionLaw  // 排放规律
        this.intermittentEmissionPeriod = options.intermittentEmissionPeriod // 排放规律时段
        this.emissionMode = options.emissionMode // 排水方式
        this.note = options.note
        this.pic = options.pic
        this.dischargeCaliber = options.dischargeCaliber
        this.dischargeScale = options.dischargeScale
    }
}
