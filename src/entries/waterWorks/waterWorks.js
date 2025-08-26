
export class WaterWorks {
    constructor (options = { name: '', code: '', creditCode: '', region: '', watershed: '',positionDesc: '', position: [], riverLength: '', crossFlag: 1,  waterSupplyRange: '', designScale: '', throughput: '' ,legalRepresentative: '', treatmentProcess: '' ,protectDeptment: '', remarks: '', productDate: '' }) {
        this.name = options.name // 名称
        this.code = options.code  // code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.riverLength = options.riverLength    // 河长
        this.crossFlag = options.crossFlag   // 生产状态
        this.protectionPerson = options.protectionPerson // 环保负责人
        this.protectionIphone = options.protectionIphone // 环保负责人电话
        this.protectDeptment = options.protectDeptment   // 环保部门
        this.protectionFax = options.protectionFax   // 传真
        this.creditCode = options.creditCode  // 统一社会信用代码
        this.legalRepresentative = options.legalRepresentative   // 法人代表
        this.waterSupplyRange = options.waterSupplyRange // 供水范围
        this.designScale = options.designScale    // 设计规模
        this.throughput = options.throughput  // 生产处理能力：
        this.treatmentProcess = options.treatmentProcess  // 处理工艺
        this.remarks = options.remarks  // 备注
        this.productDate = options.productDate   // 生产时间
    }
}
